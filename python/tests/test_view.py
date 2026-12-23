"""The connection, against a stand-in for tools/collab-vite-plugin.mjs (records and events).
The real one, with a browser on the other side, is in tests/e2e/python.spec.ts."""

import json
import queue
import socket
import threading
import time
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

import tekto


class Server(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, port=0, plugin=True):
        super().__init__(("127.0.0.1", port), Handler)
        self.records, self.streams, self.presence, self.plugin = {}, [], [], plugin
        self.connections = []
        self.url = "http://127.0.0.1:%d" % self.server_port
        threading.Thread(target=self.serve_forever, kwargs={"poll_interval": 0.01}, daemon=True).start()

    def put(self, key, value):
        """As the page writes a record: stored, and told to everyone listening."""
        self.records[key] = value
        for q in self.streams:
            q.put({"key": key, "value": value})

    def stop(self):
        for q in self.streams:
            q.put(None)
        self.shutdown()
        self.server_close()
        for c in self.connections:  # as when the process ends
            try:
                c.shutdown(socket.SHUT_RDWR)
            except OSError:
                pass


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def setup(self):
        super().setup()
        self.server.connections.append(self.connection)

    def log_message(self, *args):
        pass

    def answer(self, data, kind="application/json"):
        body = data.encode()
        self.send_response(200)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlsplit(self.path)
        if not self.server.plugin:  # Vite answers what it does not know with the app's page
            return self.answer("<!DOCTYPE html>", "text/html")
        if url.path.endswith("/records"):
            prefix = parse_qs(url.query).get("prefix", [""])[0]
            return self.answer(json.dumps([{"key": k, "value": v} for k, v in self.server.records.items() if k.startswith(prefix)]))
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Transfer-Encoding", "chunked")
        self.end_headers()
        q = queue.Queue()
        self.server.streams.append(q)
        text = ": connected\n\n"
        try:
            while True:
                self.wfile.write(b"%x\r\n%s\r\n" % (len(text), text.encode()))
                record = q.get()
                if record is None:
                    break
                text = "event: record\ndata: %s\n\n" % json.dumps(record)
        except OSError:
            pass
        self.close_connection = True

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        if self.path.endswith("/put"):
            self.server.put(body["key"], body["value"])
        else:
            self.server.presence.append(body["presence"])
        self.answer("{}")


class ViewTest(unittest.TestCase):
    def setUp(self):
        self.server = Server()
        self.addCleanup(self.server.stop)
        self.view = tekto.connect(self.server.url)
        self.addCleanup(self.view.close)

    def test_objects(self):
        self.view.mesh("roof", [(0, 0, 0), (1, 0, 0), (0, 1, 0)], [(0, 1, 2)], color=(255, 0, 0), layer="roofs")
        r = self.server.records["objects/roof"]
        self.assertEqual((r["type"], r["color"], r["layer"]), ("mesh", "#ff0000", "roofs"))
        self.view.points("roof", [(0, 0, 0)])  # the same name, another kind: replaced
        self.assertEqual(self.server.records["objects/roof"]["type"], "points")
        self.view.polyline("edge", [(0, 0, 0), (1, 0, 0)], closed=True)
        self.assertTrue(self.server.records["objects/edge"]["closed"])
        with self.assertRaisesRegex(ValueError, "needs 2 points"):
            self.view.polyline("edge", [(0, 0, 0)])
        self.view.remove("edge")
        self.assertIsNone(self.server.records["objects/edge"])
        self.view.clear()
        self.assertEqual({v for v in self.server.records.values()}, {None})

    def test_controls_return_where_they_stand(self):
        v = self.view
        self.assertEqual(v.slider("Radius", 0, 5, 2), 2.0)
        self.assertIsInstance(v.slider("Radius", 0, 5, 2), float)
        self.server.put("values/Radius", {"value": 4})
        self.assertEqual(v.slider("Radius", 0, 5, 2), 4.0)
        self.assertEqual(v.slider("Radius", 0, 3, 2), 3.0)  # a new range: held inside it
        n = v.slider("Segments", 3, 64, 12, step=1)
        self.assertEqual((n, type(n)), (12, int))
        self.assertIs(v.toggle("Ribs", True), True)
        self.assertEqual(v.select("Bond", ["running", "stack"]), "running")
        self.server.put("values/Bond", {"value": "gone"})  # no longer among the options
        self.assertEqual(v.values, {"Radius": 3.0, "Segments": 12, "Ribs": True, "Bond": "running"})
        self.assertEqual([self.server.records["controls/" + k]["order"] for k in v.values], [0, 1, 2, 3])
        with self.assertRaisesRegex(ValueError, "not below the maximum"):
            v.slider("Radius", 5, 5, 5)

    def test_a_second_run_finds_the_slider_where_it_was_left(self):
        self.view.slider("Radius", 0, 5, 2)
        self.server.put("values/Radius", {"value": 4.5})
        with tekto.connect(self.server.url) as again:
            self.assertEqual(again.slider("Radius", 0, 5, 2), 4.5)

    def test_changes(self):
        self.view.slider("Radius", 0, 5, 2)
        seen = []
        for values in self.view.changes(timeout=0.4):
            seen.append(values["Radius"])
            if len(seen) == 1:
                for x in (2.5, 3, 3.5):  # moved on while this body computes: only the last is worth it
                    self.server.put("values/Radius", {"value": x})
                time.sleep(0.2)
        self.assertEqual(seen, [2.0, 3.5])
        self.assertEqual(self.server.presence[0]["state"], {"script": True})

    def test_the_dev_server_restarts(self):
        self.view.slider("Radius", 0, 5, 2)
        changes = self.view.changes(timeout=5)
        self.assertEqual(next(changes)["Radius"], 2.0)
        self.server.stop()
        again = Server(self.server.server_port)
        self.addCleanup(again.stop)
        again.records = {"values/Radius": {"value": 1.5}}
        self.assertEqual(next(changes)["Radius"], 1.5)

    def test_close_ends_the_loop(self):
        changes = self.view.changes()
        next(changes)
        threading.Timer(0.1, self.view.close).start()
        self.assertEqual(list(changes), [])


class NoServerTest(unittest.TestCase):
    def test_says_what_to_do(self):
        server = Server()
        server.stop()
        with self.assertRaisesRegex(tekto.TektoError, "No tekto dev server at .*npm run playground"):
            tekto.connect(server.url)

    def test_a_dev_server_without_the_plugin(self):
        server = Server(plugin=False)
        self.addCleanup(server.stop)
        with self.assertRaisesRegex(tekto.TektoError, r"tektoCollab\(\)"):
            tekto.connect(server.url)

    def test_too_large(self):
        server = Server()
        self.addCleanup(server.stop)
        with tekto.connect(server.url) as view:
            limit, tekto._view.MAX_BODY = tekto._view.MAX_BODY, 1000
            try:
                with self.assertRaisesRegex(tekto.TektoError, "send it in parts"):
                    view.points("cloud", [(0, 0, 0)] * 100)
            finally:
                tekto._view.MAX_BODY = limit
