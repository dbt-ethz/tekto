"""The connection to a tekto dev server: records out, slider values in."""

import http.client
import json
import os
import socket
import threading
import time
import uuid
from numbers import Integral
from urllib.parse import quote, urlsplit

from . import _geometry as geo

DEFAULT_URL = "http://localhost:5173"
API = "/__tekto/collab"
MAX_BODY = 64 * 1024 * 1024  # what the dev server reads (tools/dev-guard.mjs)
GONE = (OSError, http.client.HTTPException)  # no connection, or it broke


class TektoError(RuntimeError):
    """The view could not be reached, or it refused what was sent."""


def connect(url=None, doc="python", name="Python"):
    """Join the document a tekto page shows.

    url   the dev server: this argument, else the TEKTO_URL variable, else http://localhost:5173
    doc   the document's name, the same as in the page
    name  who the page says is sending
    """
    return View(url or os.environ.get("TEKTO_URL") or DEFAULT_URL, doc, name)


class View:
    """A live tekto view. Make one with `tekto.connect()`."""

    def __init__(self, url, doc="python", name="Python"):
        parts = urlsplit(url if "://" in url else "http://" + url)
        if parts.scheme not in ("http", "https") or not parts.hostname:
            raise ValueError("not the address of a dev server: %r" % url)
        self.url = "%s://%s" % (parts.scheme, parts.netloc)
        self.doc = doc
        self.name = name
        self._parts = parts
        self._conn = None
        self._send_lock = threading.Lock()
        self._controls = {}  # name -> the definition last sent
        self._values = {}  # name -> what the page wrote
        self._changed = threading.Condition()
        self._version = 0
        self._session = "py-" + uuid.uuid4().hex[:12]
        self._thread = None
        self._stream = None
        self._live = threading.Event()  # the stream is up and the values are read
        self._error = None
        self._closed = False
        try:
            self._read_values()  # says at once when there is no server, or one without the plugin
        except BaseException:
            self.close()
            raise

    # -- geometry --

    def mesh(self, name, vertices, faces=None, color=None, colors=None, layer=None, opacity=None, smooth=False):
        """Show a mesh; the same name again replaces it.

        vertices, faces   points, and per face the indices of its corners (from 0; any number of
                          corners); lists or numpy arrays. Or one object: a COMPAS mesh, a trimesh,
                          a Rhino.Geometry.Mesh
        color             "#rrggbb" or (r, g, b); colors is one per vertex instead
        smooth            shade across the faces; False shows each face flat
        """
        record, n = geo.mesh_record(vertices, faces)
        if colors is not None:
            record["colors"] = geo.vertex_colours(colors, n)
            color = color or "#ffffff"  # the vertex colours as they are
        if smooth:
            record["smooth"] = True
        self._object(name, record, color, layer, opacity)

    def polyline(self, name, points, closed=False, color=None, layer=None, opacity=None):
        """Show a polyline through the points: a list, a numpy array, a COMPAS polyline or a Rhino curve."""
        positions, n = geo.coordinates(geo.polyline_points(points))
        if n < 2:
            raise ValueError("a polyline needs 2 points, got %d" % n)
        record = {"type": "polyline", "positions": positions}
        if closed:
            record["closed"] = True
        self._object(name, record, color, layer, opacity)

    def points(self, name, points, size=None, color=None, layer=None, opacity=None):
        """Show points as small balls of radius `size` (default: 1/200 of their extent)."""
        positions, _ = geo.coordinates(points)
        record = {"type": "points", "positions": positions}
        if size is not None:
            record["size"] = float(size)
        self._object(name, record, color, layer, opacity)

    def remove(self, name):
        """Take the object or the control of this name away."""
        name = _name(name)
        self._put("objects/" + name, None)
        if self._controls.pop(name, None):
            self._put("controls/" + name, None)

    def clear(self):
        """Take away everything scripts have put into this document, controls and their values too."""
        for r in self._records(""):
            if r["value"] is not None and r["key"].startswith(("objects/", "controls/", "values/")):
                self._put(r["key"], None)
        self._controls.clear()
        with self._changed:
            self._values.clear()

    def _object(self, name, record, color, layer, opacity):
        if color is not None:
            record["color"] = geo.css_colour(color)
        if layer is not None:
            record["layer"] = str(layer)
        if opacity is not None:
            record["opacity"] = float(opacity)
        self._put("objects/" + _name(name), record)

    # -- controls --

    def slider(self, name, minimum, maximum, default, step=None, group=None):
        """Put a slider into the page's panel; returns where it stands now.

        A whole `step` (step=1) makes it a slider of whole numbers. Where a person left it
        stays when the script runs again; `default` is for the first time.
        """
        if not minimum < maximum:
            raise ValueError("slider %r: the minimum %r is not below the maximum %r" % (name, minimum, maximum))
        whole = isinstance(step, Integral) and all(float(v).is_integer() for v in (minimum, maximum, default))
        number = int if whole else float
        d = {"type": "int" if whole else "float", "min": number(minimum), "max": number(maximum), "default": number(default)}
        if step is not None:
            d["step"] = number(step)
        return self._control(name, d, group)

    def toggle(self, name, default=False, group=None):
        """Put an on/off switch into the panel; returns True or False."""
        return self._control(name, {"type": "bool", "default": bool(default)}, group)

    def select(self, name, options, default=None, group=None):
        """Put a choice of texts into the panel; returns the chosen one."""
        options = [str(o) for o in options]
        default = options[0] if default is None else str(default)
        if default not in options:
            raise ValueError("select %r: %r is not one of %r" % (name, default, options))
        return self._control(name, {"type": "select", "options": options, "default": default}, group)

    @property
    def values(self):
        """The controls of this script by name, as they stand now."""
        if not self._live.is_set():
            self._read_values()
        with self._changed:
            return {name: self._value(name) for name in self._controls}

    def changes(self, timeout=None):
        """The values now, then again whenever a person moves a control, for a `for` loop.

        Positions passed while the loop's body was still computing are left out: it always gets
        the newest. Ends after `timeout` seconds without a change (None: never; stop with Ctrl-C).
        """
        self._listen()
        seen = None
        while not self._closed:
            until = None if timeout is None else time.monotonic() + timeout
            with self._changed:
                # short waits: on Windows an endless one would not let Ctrl-C through
                while self._version == seen and not self._error and not self._closed:
                    if until is not None and time.monotonic() >= until:
                        return
                    self._changed.wait(0.25 if until is None else max(0.0, min(0.25, until - time.monotonic())))
                if self._error:
                    raise self._error
                if self._closed:
                    return
                seen = self._version
            yield self.values

    def close(self):
        """Stop listening. What was sent stays in the page."""
        self._closed = True
        with self._changed:
            self._changed.notify_all()
        sock = self._stream.sock if self._stream is not None else None
        if sock is not None:
            try:
                sock.shutdown(socket.SHUT_RDWR)  # wakes the thread reading it, which then closes it
            except OSError:
                pass
        with self._send_lock:
            if self._conn is not None:
                self._conn.close()
                self._conn = None

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()

    def __repr__(self):
        return "<tekto view %s, document %r>" % (self.url, self.doc)

    def _control(self, name, definition, group):
        name = _name(name)
        if group is not None:
            definition["group"] = str(group)
        known = self._controls.get(name)
        definition["order"] = known["order"] if known else len(self._controls)
        if known != definition:
            self._put("controls/" + name, definition)
            self._controls[name] = definition
        if not self._live.is_set():
            self._read_values()
        with self._changed:
            return self._value(name)

    def _value(self, name):
        """What the page wrote, if the control as it is now could hold it; else the default."""
        d, v = self._controls[name], self._values.get(name)
        kind = d["type"]
        if kind == "bool":
            return v if isinstance(v, bool) else d["default"]
        if kind == "select":
            return v if v in d["options"] else d["default"]
        if isinstance(v, bool) or not isinstance(v, (int, float)):
            return d["default"]
        v = min(d["max"], max(d["min"], v))
        return int(round(v)) if kind == "int" else float(v)

    # -- the dev server --

    def _open(self, timeout):
        make = http.client.HTTPSConnection if self._parts.scheme == "https" else http.client.HTTPConnection
        return make(self._parts.hostname, self._parts.port, timeout=timeout)

    def _request(self, method, path, body=None):
        headers = {} if body is None else {"Content-Type": "application/json"}
        with self._send_lock:
            fresh = self._conn is None
            while True:
                if self._conn is None:
                    self._conn = self._open(60)
                try:
                    self._conn.request(method, API + path, body, headers)
                    r = self._conn.getresponse()
                    data = r.read()
                    break
                except GONE as e:
                    self._conn.close()
                    self._conn = None
                    if fresh:
                        raise TektoError(self._no_server(e)) from e
                    fresh = True  # an idle connection the server had closed: once more on a new one
        kind = r.getheader("Content-Type") or ""
        if r.status == 200 and "json" in kind:
            return data
        text = data.decode("utf-8", "replace")
        if r.status in (200, 404):
            raise TektoError(
                "The dev server at %s does not share documents. Add tektoCollab() from "
                '"tekto/collab-vite" to the plugins in its vite.config.mjs.' % self.url
            )
        raise TektoError("The dev server at %s answered %d: %s" % (self.url, r.status, text[:300]))

    def _no_server(self, e):
        return (
            "No tekto dev server at %s (%s). Start it (npx vite in the app, or npm run playground in "
            "a clone of tekto), or give its address: tekto.connect(\"http://localhost:5174\") or the "
            "TEKTO_URL variable." % (self.url, e)
        )

    def _post(self, path, message):
        body = json.dumps(message, allow_nan=False).encode("utf-8")
        if len(body) > MAX_BODY:
            raise TektoError(
                "%s is %.0f MB, the dev server takes 64 MB (about 2 million triangles): send it in parts, "
                "each under its own name." % (message.get("key", "the message"), len(body) / 1048576.0)
            )
        self._request("POST", path, body)

    def _put(self, key, value):
        self._post("/put", {"doc": self.doc, "key": key, "value": value, "by": self.name})

    def _records(self, prefix):
        return json.loads(self._request("GET", "/records?doc=%s&prefix=%s" % (quote(self.doc, ""), quote(prefix, ""))))

    def _read_values(self):
        for r in self._records("values/"):
            self._take(r)

    def _take(self, record):
        """A record of the page's: a control's value."""
        key = record.get("key", "")
        if not key.startswith("values/"):
            return
        value = record.get("value")
        value = value.get("value") if isinstance(value, dict) else None
        with self._changed:
            if self._values.get(key[7:]) != value:
                self._values[key[7:]] = value
                self._version += 1
                self._changed.notify_all()

    def _listen(self):
        if self._closed:
            raise TektoError("this view is closed: tekto.connect() again")
        if self._thread is None:
            self._thread = threading.Thread(target=self._follow, name="tekto", daemon=True)
            self._thread.start()
        while not self._live.wait(0.25) and not self._error:
            pass
        if self._error:
            raise self._error

    def _follow(self):
        """Read the document's events until the view is closed; join again when the server restarts."""
        lost = time.monotonic()
        while not self._closed:
            conn = self._open(60)  # the server says something every 20 s
            try:
                path = "/events?doc=%s&session=%s&prefix=values/" % (quote(self.doc, ""), self._session)
                conn.request("GET", API + path, headers={"Accept": "text/event-stream"})
                r = conn.getresponse()
                if r.status != 200:
                    raise http.client.HTTPException("status %d" % r.status)
                self._stream = conn
                event = None
                for line in iter(r.readline, b""):
                    line = line.decode("utf-8").rstrip("\r\n")
                    if line == ": connected":
                        self._read_values()  # after joining, so that nothing falls in between
                        user = {"id": "script-" + self.name, "name": self.name}
                        presence = {"session": self._session, "user": user, "color": "#4263eb", "state": {"script": True}}
                        self._post("/presence", {"doc": self.doc, "presence": presence})
                        self._live.set()
                    elif line.startswith("event:"):
                        event = line[6:].strip()
                    elif line.startswith("data:") and event == "record":
                        self._take(json.loads(line[5:]))
                    lost = time.monotonic()
            except GONE + (TektoError, ValueError) as e:
                if not self._closed and time.monotonic() - lost > 10:
                    with self._changed:
                        self._error = e if isinstance(e, TektoError) else TektoError(self._no_server(e))
                        self._changed.notify_all()
                    return
            finally:
                conn.close()
            if not self._closed:
                time.sleep(0.5)


def _name(name):
    name = str(name).strip()
    if not name:
        raise ValueError("a name is needed: it is what the page shows, and what sending again replaces")
    return name
