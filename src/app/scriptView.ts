/**
 * What a script outside the browser sends to a live view, and the sliders it gets back.
 *
 * A Python script (or a Rhino / Grasshopper component) joins the app's shared document through
 * the dev server and writes records: `objects` (meshes, polylines, points), `controls` (the
 * sliders it wants) and reads `values` (where a person put them). `bindScript` shows the first
 * two in an app and writes the third. The Python side is the `tekto` package in python/.
 *
 * These objects are the exception to "a document stores decisions, not meshes": the script holds
 * the decisions, and its result is what arrives. Coordinates and indices travel as base64 of
 * little-endian arrays, so a record is a few long strings and not a million numbers.
 */
import { bindScene, type Doc, type SceneBinding } from "../doc/Doc";
import type { ParamDef } from "../doc/Params";
import type { ControlItem } from "../ui/ControlPanel";
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../kernel/geometry/mesh/MeshFactory";
import { Vec3 } from "../kernel/math/vectors";
import type { VisualStyle } from "../scene/Scene";
import type { AppShellInstance } from "./AppShell";

/** One thing a script shows, by the name it gave it: a mesh, a polyline or a set of points. `positions` is base64 of Float64 x, y, z. */
export interface ScriptObject {
  type: "mesh" | "polyline" | "points";
  positions: string;
  /** Mesh: base64 of Uint32, the vertex indices of every face, one face after the other. */
  faces?: string;
  /** Mesh: how many corners each face has, when they all have the same (3, 4 …), or base64 of Uint32, one per face. */
  corners?: number | string;
  /** Mesh: base64 of Uint8 r, g, b, a per vertex. */
  colors?: string;
  /** Mesh: shade across the faces instead of face by face. */
  smooth?: boolean;
  /** Polyline: join the last point to the first. */
  closed?: boolean;
  /** Points: the radius they are drawn with; default 1/200 of their extent. */
  size?: number;
  color?: string;
  opacity?: number;
  layer?: string;
}

/** A control a script asks for: a tekto param definition and its place in the panel. */
export type ScriptControl = ParamDef & { order?: number; group?: string };

/** The collections `bindScript` reads and writes; a document can have others beside them. */
export interface ScriptRecords {
  objects: ScriptObject;
  controls: ScriptControl;
  values: { value: unknown };
  [collection: string]: object;
}

/** Options for `bindScript`. */
export interface BindScriptOptions {
  /** Frame everything when the first object arrives (default true). */
  fit?: boolean;
  /** Say in the app's status line who sends and how much (default true). */
  status?: boolean;
}

/** What `bindScript` returns: the objects by record, and a way out. */
export interface ScriptBinding {
  objects: SceneBinding;
  dispose(): void;
}

/** A dragged slider is written this often (ms); its last position always is. */
const VALUE_INTERVAL = 40;
const KEY = "script:";

/**
 * Show what a script sends to a shared document in an app, and send it the sliders. The Python
 * package `tekto` (in python/) is the other side; both name the same document and dev server,
 * whose Vite config needs `tektoCollab()`.
 *
 *   const doc = new Doc<ScriptRecords>({ name: "python", adapter: devServerAdapter() });
 *   const app = appShell({ container, title: "From Python", params: {} });
 *   bindScript(doc, app);
 */
export function bindScript<S extends ScriptRecords>(doc: Doc<S>, app: AppShellInstance<any>, opts: BindScriptOptions = {}): ScriptBinding {
  // The three collections are the script's in any document that extends ScriptRecords.
  const d = doc as unknown as Doc<ScriptRecords>;
  const triangles = new Map<string, number>();
  let fitted = opts.fit === false;

  const objects = bindScene(d, "objects", app.scene, (o, id) => { triangles.set(id, draw(o, id)); });

  function draw(o: ScriptObject, id: string): number {
    const style: Partial<VisualStyle> = {
      label: id, layer: o.layer ?? "script",
      ...(o.color ? { color: o.color } : {}), ...(o.opacity !== undefined ? { opacity: o.opacity } : {}),
    };
    if (o.type === "mesh") {
      const mesh = scriptMesh(o);
      app.scene.addMesh(mesh, { color: "#c9b79c", flatShading: !o.smooth, ...style });
      return mesh.triangleCount;
    }
    const pts = points(o);
    if (o.type === "polyline") {
      if (o.closed && pts.length > 2) pts.push(pts[0]);
      app.scene.addPolyline(pts, style);
      return 0;
    }
    if (o.type !== "points") throw new Error(`unknown type "${String(o.type)}" (mesh, polyline or points)`);
    if (!pts.length) return 0;
    app.scene.addMesh(dots(pts, o.size), { color: "#ff6b6b", ...style });   // one object, however many points
    return 0;
  }

  // ── Controls ──
  const own: ControlItem[] = [...app.panel.controls];
  let syncing = false;                                    // a value on its way in, not a person's
  const control = (id: string, value: unknown) => {
    syncing = true;
    try { app.params.set(KEY + id, value); } finally { syncing = false; }
  };
  const showControls = () => {
    const wanted = d.all("controls").sort(([, a], [, b]) => (a.order ?? 0) - (b.order ?? 0));
    const keep = new Set(wanted.map(([id]) => KEY + id));
    for (const key of app.params.keys()) if (key.startsWith(KEY) && !keep.has(key)) app.params.remove(key);
    for (const [id, { order: _order, group: _group, ...def }] of wanted) {
      const key = KEY + id;
      if (app.params.has(key) && app.params.getDef(key)?.type !== def.type) app.params.remove(key);
      // `display`: a script's slider is the script's business, the app has nothing to rebuild for it
      app.params.define(key, { label: id, ...def, display: true } as ParamDef);
      control(id, d.get("values", id)?.value ?? (def as { default?: unknown }).default);
    }
    app.panel.render([...own, ...wanted.map(([id, c]) => ({ key: KEY + id, group: c.group }))]);
  };

  const waiting = new Map<string, unknown>();
  let timer: ReturnType<typeof setTimeout> | null = null;
  const send = () => {
    for (const [id, value] of waiting) {
      if (d.has("values", id)) d.update("values", id, { value }, { undoable: false });
      else d.add("values", { value }, { id, undoable: false });
    }
    timer = waiting.size ? setTimeout(send, VALUE_INTERVAL) : null;
    waiting.clear();
  };
  const offParams = app.params.onChange((key, value) => {
    if (syncing || !key.startsWith(KEY)) return;
    waiting.set(key.slice(KEY.length), value);
    if (!timer) send();
  });

  // ── Following the document ──
  const status = () => {
    if (opts.status === false) return;
    const ids = d.ids("objects");
    const running = d.store.others.find((p) => p.state.script === true);
    if (!ids.length && !running) { app.status(`Waiting for a script on document "${doc.name}"`); return; }
    const by = running?.user.name ?? d.store.meta(`objects/${ids[0]}`)?.by ?? "script";
    let tris = 0;
    for (const id of ids) tris += triangles.get(id) ?? 0;
    const n = `${ids.length} object${ids.length === 1 ? "" : "s"}`;
    app.status(`${by}${running ? " (running)" : ""}\n${n}${tris ? ` · ${tris.toLocaleString("en")} triangles` : ""}`);
  };
  const follow = () => {
    if (!fitted && app.scene.all().length) { fitted = true; app.renderer.fitAll(); }
    status();
  };
  const offDoc = doc.onChange((changes, source) => {
    if (changes.some((c) => c.collection === "controls")) showControls();
    else if (source !== "local") {
      for (const c of changes) {
        // While a slider is being dragged here its own older positions come back: leave it alone.
        if (c.collection === "values" && !waiting.has(c.id) && app.params.has(KEY + c.id)) {
          const v = (c.value as { value: unknown } | undefined)?.value;
          if (v !== undefined && v !== app.params.get(KEY + c.id)) control(c.id, v);
        }
      }
    }
    follow();
  });
  const offPresence = d.store.onPresence(status);
  if (d.count("controls")) showControls();
  follow();

  return {
    objects,
    dispose() {
      offDoc(); offPresence(); offParams();
      if (timer) { clearTimeout(timer); send(); if (timer) clearTimeout(timer); }
      objects.dispose();
    },
  };
}

/** The `Mesh` of a script's mesh record; an error says what does not fit together. */
export function scriptMesh(o: ScriptObject): Mesh {
  const pos = new Float64Array(bytes(o.positions, 24, "positions"));
  const faces = new Uint32Array(bytes(o.faces ?? "", 4, "faces"));
  const n = pos.length / 3;
  for (const i of faces) if (i >= n) throw new Error(`a face names vertex ${i}, the mesh has ${n}`);
  const corners = o.corners ?? 3;
  let mesh: Mesh;
  if (corners === 3) {
    if (faces.length % 3) throw new Error(`${faces.length} indices are not whole triangles`);
    mesh = new Mesh(pos, faces);
  } else {
    mesh = new Mesh(pos, []);
    const sizes = typeof corners === "string" ? new Uint32Array(bytes(corners, 4, "corners")) : null;
    let at = 0;
    for (let f = 0; at < faces.length; f++) {
      const size = sizes ? sizes[f] : (corners as number);
      if (!(size >= 3) || at + size > faces.length) throw new Error(`face ${f} has ${size} corners, ${faces.length - at} indices are left`);
      mesh.addFace(faces.subarray(at, at + size));
      at += size;
    }
  }
  if (o.colors) {
    const rgba = new Uint8Array(bytes(o.colors, 4, "colors"));
    if (rgba.length !== n * 4) throw new Error(`${rgba.length / 4} colours for ${n} vertices`);
    mesh.setColors(Float32Array.from(rgba, (v) => v / 255));
  }
  return mesh;
}

function points(o: ScriptObject): Vec3[] {
  const pos = new Float64Array(bytes(o.positions, 24, "positions"));
  return Array.from({ length: pos.length / 3 }, (_, i) => new Vec3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
}

/** Points as one mesh of small balls, coarser the more there are. */
function dots(pts: Vec3[], size?: number): Mesh {
  let r = size;
  if (!r) {
    const at = (f: (v: Vec3) => number) => pts.reduce(([lo, hi], p) => [Math.min(lo, f(p)), Math.max(hi, f(p))], [Infinity, -Infinity]);
    const extent = [at((p) => p.x), at((p) => p.y), at((p) => p.z)].map(([lo, hi]) => hi - lo);
    r = Math.hypot(...extent) / 200 || 0.05;
  }
  const ball = pts.length > 2000 ? MeshFactory.sphere(r, 4, 2) : MeshFactory.sphere(r, 10, 6);
  const bp = ball.positions, bi = ball.indices, nv = bp.length / 3;
  const pos = new Float64Array(pts.length * bp.length), idx = new Uint32Array(pts.length * bi.length);
  pts.forEach((p, k) => {
    const c = [p.x, p.y, p.z];
    for (let i = 0; i < bp.length; i++) pos[k * bp.length + i] = bp[i] + c[i % 3];
    for (let i = 0; i < bi.length; i++) idx[k * bi.length + i] = bi[i] + k * nv;
  });
  return new Mesh(pos, idx);
}

/** base64 → its bytes, which must be whole elements of `unit` bytes. */
function bytes(base64: string, unit: number, what: string): ArrayBuffer {
  const s = atob(base64);
  if (s.length % unit) throw new Error(`${what}: ${s.length} bytes are not whole elements of ${unit}`);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out.buffer;
}
