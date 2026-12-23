/**
 * Tekto IO: Rhino's .3dm, through McNeel's own library `rhino3dm` (openNURBS as WASM).
 *
 * `rhino3dm` is an optional peer dependency, imported only when a function here runs:
 *
 *   npm install rhino3dm@8
 *
 * In Node it finds its wasm itself. In a browser the app serves `rhino3dm.wasm`: copy
 * node_modules/rhino3dm/rhino3dm.wasm to the app's public/ folder (`wasmPath`, default "/"),
 * or load the module yourself and pass it as `rhino3dm`.
 */
import { Vec3 } from "../kernel/math/vectors";
import { NurbsCurve } from "../kernel/geometry/curves";
import { NurbsSurface } from "../kernel/geometry/surfaces";
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { MeshCleanup } from "../kernel/geometry/mesh/MeshCleanup";
import { toParts, type MeshPart, type MeshPartInput } from "./MeshPart";
import { IN_NODE, metresOf, type LengthUnit } from "./units";

/** What every object of a Rhino file can have. A `layer` inside another is written `"Outer::Inner"`; without `color` the object shows its layer's. */
export interface RhinoLook { name?: string; layer?: string; color?: string }
/** A point object. */
export interface RhinoPoint extends RhinoLook { position: Vec3 }
/** A polyline or, with two points, a line; `closed` joins the last point to the first. */
export interface RhinoPolyline extends RhinoLook { points: Vec3[]; closed?: boolean }
/** A NURBS curve, exact (arcs and circles are rational ones). */
export interface RhinoCurve extends RhinoLook { curve: NurbsCurve }
/** An untrimmed NURBS surface, exact. */
export interface RhinoSurface extends RhinoLook { surface: NurbsSurface }
/** A layer with its colour. `name` is the full path, `"Outer::Inner"`. */
export interface RhinoLayer { name: string; color?: string; visible?: boolean }

/** What `RhinoFile.serialize` writes; every list may be left out. Layers that objects name are made for you, `layers` gives them a colour. */
export interface RhinoContent {
  meshes?: readonly (Mesh | MeshPart)[];
  points?: readonly RhinoPoint[];
  polylines?: readonly RhinoPolyline[];
  curves?: readonly RhinoCurve[];
  surfaces?: readonly RhinoSurface[];
  layers?: readonly RhinoLayer[];
}

/** What `RhinoFile.parse` gives: the lists of `RhinoContent`, plus what was left out. */
export interface RhinoModel {
  meshes: MeshPart[];
  points: RhinoPoint[];
  polylines: RhinoPolyline[];
  curves: RhinoCurve[];
  surfaces: RhinoSurface[];
  layers: RhinoLayer[];
  /** The file's own unit, as Rhino names it ("Millimeters"). The coordinates are converted already. */
  fileUnit: string;
  /** One line per kind of thing that was left out or simplified. */
  warnings: string[];
}

/** Options both directions share. */
export interface RhinoOptions {
  /** The unit of your numbers in tekto. Default `"m"`. */
  modelUnit?: LengthUnit;
  /** Your model's up axis. Rhino is Z-up: `"z"` (default) keeps the coordinates, `"y"` turns them. */
  up?: "y" | "z";
  /** The loaded module (`await rhino3dm()`), if the app loads it itself. */
  rhino3dm?: object;
  /** The folder rhino3dm.wasm is served from, with its slash. Default: `"/"` in a browser, the package's own folder in Node. */
  wasmPath?: string;
}

const DEFAULT_LAYER = "Default";
const UNIT_NAMES: Record<LengthUnit, string> = {
  mm: "Millimeters", cm: "Centimeters", dm: "Decimeters", m: "Meters", km: "Kilometers", in: "Inches", ft: "Feet",
};
/** Rhino's units in metres. `None`, `Unset` and `CustomUnits` are not among them. */
const RHINO_METRES: Record<string, number> = {
  Angstroms: 1e-10, Nanometers: 1e-9, Microns: 1e-6, Millimeters: 1e-3, Centimeters: 1e-2, Decimeters: 0.1, Meters: 1,
  Dekameters: 10, Hectometers: 100, Kilometers: 1e3, Megameters: 1e6, Gigameters: 1e9, Microinches: 2.54e-8, Mils: 2.54e-5,
  Inches: 0.0254, Feet: 0.3048, Yards: 0.9144, Miles: 1609.344, PrinterPoints: 0.0254 / 72, PrinterPicas: 0.0254 / 6, NauticalMiles: 1852,
};

/**
 * Rhino's .3dm to and from tekto: meshes, points, polylines, NURBS curves and surfaces with
 * their names, layers, colours and unit. Needs the optional `rhino3dm` package
 * (`npm install rhino3dm@8`; in a browser serve its rhino3dm.wasm, see `wasmPath`).
 *
 *   download(await RhinoFile.serialize({ meshes: scene.toMeshParts(), curves: [{ curve, layer: "axes" }] }), "model.3dm");
 *   const { meshes, curves, warnings } = await RhinoFile.parse(await file.arrayBuffer());
 */
export const RhinoFile = {
  /**
   * Write a .3dm: a `RhinoContent`, or just meshes (a `Mesh`, `MeshPart`s, `scene.toMeshParts()`).
   * Curves and surfaces stay exact. `unit` is the file's unit (default `"m"`; coordinates are
   * converted from `modelUnit`), `version` the oldest Rhino that should open it (6, 7 or 8,
   * default 7). A mesh with `flatShading` gets corners of its own per face, so Rhino shades it
   * in facets.
   */
  async serialize(
    content: RhinoContent | MeshPartInput,
    options: RhinoOptions & { unit?: LengthUnit; version?: 6 | 7 | 8 } = {},
  ): Promise<Uint8Array<ArrayBuffer>> {
    const caller = "RhinoFile.serialize";
    const c: RhinoContent = isContent(content) ? content : { meshes: toParts(content, caller) };
    const parts = c.meshes?.length ? toParts(c.meshes, caller) : [];
    if (parts.length + (c.points?.length ?? 0) + (c.polylines?.length ?? 0) + (c.curves?.length ?? 0) + (c.surfaces?.length ?? 0) === 0) {
      throw new Error(`${caller}: nothing to write`);
    }
    const unit = options.unit ?? "m";
    const k = metresOf(options.modelUnit ?? "m", caller) / metresOf(unit, caller);
    const yUp = options.up === "y";
    const out = (p: Vec3, what: string): number[] => {
      if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`${caller}: ${what} has a non-finite coordinate`);
      return yUp ? [p.x * k, -p.z * k, p.y * k] : [p.x * k, p.y * k, p.z * k];
    };
    const rh = await loadRhino(options, caller);

    const doc = new rh.File3dm();
    try {
      const settings = doc.settings();
      settings.modelUnitSystem = rh.UnitSystem[UNIT_NAMES[unit]];
      doc.applicationName = "tekto";
      const layers = new LayerWriter(rh, doc);
      for (const l of c.layers ?? []) layers.index(l.name, l.color, l.visible);
      const materials = new Map<string, number>();

      const attributes = (look: RhinoLook, opacity?: number) => {
        const a = new rh.ObjectAttributes();
        a.layerIndex = layers.index(look.layer || DEFAULT_LAYER);
        if (look.name) a.name = look.name;
        if (look.color) {
          a.colorSource = rh.ObjectColorSource.ColorFromObject;
          a.objectColor = rgba(look.color, caller);
        }
        // Rhino's rendered view looks at the material, not at the object's colour.
        if (opacity !== undefined) {
          const color = look.color ?? "#ffffff", key = `${color} ${opacity}`;
          let index = materials.get(key);
          if (index === undefined) {
            const m = new rh.Material();
            m.name = opacity < 1 ? `${color} ${Math.round(opacity * 100)}%` : color;
            m.diffuseColor = rgba(color, caller);
            m.transparency = 1 - opacity;
            index = doc.materials().add(m) as number;
            materials.set(key, index);
            m.delete();
          }
          a.materialSource = rh.ObjectMaterialSource.MaterialFromObject;
          a.materialIndex = index;
        }
        return a;
      };
      const add = (method: string, geometry: any, a: any, what: string) => {
        const [valid, why] = geometry.isValidWithLog as [boolean, string];
        if (!valid) throw new Error(`${caller}: Rhino calls ${what} invalid: ${String(why).trim() || "no reason given"}`);
        doc.objects()[method](geometry, a);
        geometry.delete(); a.delete();
      };
      const called = (kind: string, i: number, look: RhinoLook) => `${kind} ${i}${look.name ? ` ("${look.name}")` : ""}`;

      parts.forEach((p, i) => {
        const what = called("mesh", i, p);
        add("addMesh", rhinoMesh(rh, p, (v) => out(v, what)), attributes(p, p.color || (p.opacity ?? 1) < 1 ? p.opacity ?? 1 : undefined), what);
      });
      (c.points ?? []).forEach((p, i) => {
        const a = attributes(p);
        doc.objects().addPoint(out(p.position, called("point", i, p)), a);
        a.delete();
      });
      (c.polylines ?? []).forEach((p, i) => {
        const what = called("polyline", i, p);
        const pts = p.closed && p.points.length > 2 ? [...p.points, p.points[0]] : p.points;
        const line = new rh.Polyline(pts.length);
        for (const v of pts) { const [x, y, z] = out(v, what); line.add(x, y, z); }
        const curve = pts.length > 1 ? line.toPolylineCurve() : null;
        line.delete();
        if (!curve) throw new Error(`${caller}: ${what} needs two points or more`);
        add("addCurve", curve, attributes(p), what);
      });
      (c.curves ?? []).forEach((p, i) => {
        const what = called("curve", i, p), { controlPoints: cp, degree, knots, weights } = p.curve;
        checkKnots(knots, cp.length, degree, `${caller}: ${what}`);
        const curve = new rh.NurbsCurve(3, !!weights, degree + 1, cp.length);
        const points = curve.points();
        cp.forEach((v, n) => points.set(n, homogeneous(out(v, what), weights?.[n])));
        setKnots(curve.knots(), knots);
        points.delete();
        add("addCurve", curve, attributes(p), what);
      });
      (c.surfaces ?? []).forEach((p, i) => {
        const what = called("surface", i, p), s = p.surface, nu = s.controlPoints.length, nv = s.controlPoints[0].length;
        checkKnots(s.knotsU, nu, s.degreeU, `${caller}: ${what}, u`);
        checkKnots(s.knotsV, nv, s.degreeV, `${caller}: ${what}, v`);
        const surface = rh.NurbsSurface.create(3, !!s.weights, s.degreeU + 1, s.degreeV + 1, nu, nv);
        const points = surface.points();
        s.controlPoints.forEach((row, u) => row.forEach((v, w) => points.set(u, w, homogeneous(out(v, what), s.weights?.[u][w]))));
        setKnots(surface.knotsU(), s.knotsU);
        setKnots(surface.knotsV(), s.knotsV);
        points.delete();
        add("addSurface", surface, attributes(p, p.color ? 1 : undefined), what);
      });

      const write = new rh.File3dmWriteOptions();
      write.version = options.version ?? 7;
      const bytes = doc.toByteArrayOptions(write) as Uint8Array;
      write.delete();
      return new Uint8Array(bytes);
    } finally {
      doc.delete();
    }
  },

  /**
   * Read a .3dm. Blocks are placed, polysurfaces and extrusions come as the render meshes saved
   * in the file (a surface that is not trimmed comes as an exact `NurbsSurface`), and what cannot
   * be read is named in `warnings`. Hidden objects are read too; `layers` says which layers are
   * off. An object's `color` is its own or its layer's, and unset when that layer is black, Rhino's
   * default. Coordinates are converted from the file's unit to `modelUnit`.
   */
  async parse(data: ArrayBuffer | Uint8Array, options: RhinoOptions = {}): Promise<RhinoModel> {
    const caller = "RhinoFile.parse";
    const target = metresOf(options.modelUnit ?? "m", caller);
    const rh = await loadRhino(options, caller);
    const doc = rh.File3dm.fromByteArray(data instanceof Uint8Array ? data : new Uint8Array(data));
    if (!doc) throw new Error(`${caller}: not a .3dm file, or damaged`);
    try {
      return new Reader(rh, doc, target, options.up === "y").read();
    } finally {
      doc.delete();
    }
  },
};

// ─── The module ─────────────────────────────

const loading = new Map<string, Promise<any>>();

function loadRhino(options: RhinoOptions, caller: string): Promise<any> {
  if (options.rhino3dm) {
    if (!("File3dm" in options.rhino3dm)) throw new Error(`${caller}: \`rhino3dm\` must be the loaded module: await rhino3dm()`);
    return Promise.resolve(checked(options.rhino3dm, caller));
  }
  const path = options.wasmPath ?? (IN_NODE ? "" : "/");
  let module = loading.get(path);
  if (!module) {
    module = (async () => {
      let factory: any;
      try {
        // The package's ES module, not its main file: that one requires "ws", and a bundler that
        // follows it stops there. Node (20.19 and later) loads the ES module as well.
        // @ts-ignore - optional peer dependency, may be absent
        const m: any = await import("rhino3dm/rhino3dm.module.js");
        factory = m.default ?? m;
      } catch (e) {
        throw new Error(`${caller}: the rhino3dm package did not load (${(e as Error).message}); it is optional: npm install rhino3dm@8`);
      }
      let rh: any;
      try {
        rh = await factory(path ? { locateFile: (file: string) => path + file } : {});
      } catch (e) {
        throw new Error(`${caller}: rhino3dm did not start (${(e as Error).message ?? e}); it must be version 8, and a browser needs its rhino3dm.wasm served (\`wasmPath\`, now "${path}")`);
      }
      return checked(rh, caller);
    })();
    module.catch(() => loading.delete(path));
    loading.set(path, module);
  }
  return module;
}

/** Version 9 has another API, and releases before 8.32.2 lack double-precision mesh vertices. */
function checked(rh: any, caller: string): any {
  if (typeof rh.File3dm.prototype.settings !== "function" || typeof rh.MeshVertexList.prototype.addPoint3d !== "function") {
    throw new Error(`${caller}: this version of rhino3dm does not fit: npm install rhino3dm@8 (8.32.2 or later, not 9)`);
  }
  return rh;
}

// ─── Writing ────────────────────────────────

function isContent(c: RhinoContent | MeshPartInput): c is RhinoContent {
  return !Array.isArray(c) && !(c instanceof Mesh) && !("mesh" in c);
}

/** Layers by their full path. Rhino's layer names ignore case, and it wants the parents to exist. */
class LayerWriter {
  private known = new Map<string, number>();
  constructor(private rh: any, private doc: any) {}

  index(path: string, color?: string, visible = true): number {
    const names = path.split("::").map((s) => s.trim()).filter(Boolean);
    if (names.length === 0) names.push(DEFAULT_LAYER);
    let parent = -1, key = "";
    names.forEach((name, i) => {
      key += `::${name.toLowerCase()}`;
      const own = i === names.length - 1;
      let index = this.known.get(key);
      if (index === undefined) {
        const layer = new this.rh.Layer();
        layer.name = name;
        layer.color = rgba((own && color) || "#000000", "RhinoFile.serialize");
        if (own) layer.visible = visible;
        if (parent >= 0) layer.parentLayerId = this.doc.layers().get(parent).id;
        index = this.doc.layers().add(layer) as number;
        layer.delete();
        this.known.set(key, index);
      }
      parent = index;
    });
    return parent;
  }
}

function rhinoMesh(rh: any, part: MeshPart, out: (p: Vec3) => number[]): any {
  const { mesh } = part, m = new rh.Mesh();
  const vertices = m.vertices(), faces = m.faces(), rgb = mesh.colors ? m.vertexColors() : null;
  vertices.useDoublePrecisionVertices = true;
  const slot = new Map<number, number>();
  const corner = (node: number): number => {
    const known = part.flatShading ? undefined : slot.get(node);
    if (known !== undefined) return known;
    const [x, y, z] = out(mesh.getPosition(node));
    vertices.addPoint3d(x, y, z);
    if (rgb) rgb.add(...[0, 1, 2].map((i) => byte(mesh.colors![node * 4 + i])));
    const index = vertices.count - 1;
    slot.set(node, index);
    return index;
  };
  let tri = 0;   // where the face's triangles begin in mesh.indices
  for (const id of mesh.faceIds()) {
    const nodes = mesh.faceNodes(id);
    if (nodes.length === 3) { const [a, b, c] = nodes.map(corner); faces.addTriFace(a, b, c); }
    else if (nodes.length === 4) { const [a, b, c, d] = nodes.map(corner); faces.addQuadFace(a, b, c, d); }
    else {
      if (part.flatShading) slot.clear();
      const at = new Map(nodes.map((n) => [n, corner(n)]));
      for (let t = 0; t < nodes.length - 2; t++) {
        const o = (tri + t) * 3;
        faces.addTriFace(at.get(mesh.indices[o]), at.get(mesh.indices[o + 1]), at.get(mesh.indices[o + 2]));
      }
    }
    tri += nodes.length - 2;
  }
  m.normals().computeNormals();
  return m;
}

/** openNURBS keeps control points multiplied by their weight. */
const homogeneous = (p: number[], w?: number): number[] => (w === undefined ? [...p, 1] : [p[0] * w, p[1] * w, p[2] * w, w]);

/** openNURBS leaves out the first and the last knot, which no point of the curve depends on. */
function setKnots(list: any, knots: number[]): void {
  for (let i = 1; i < knots.length - 1; i++) list.set(i - 1, knots[i]);
  list.delete();
}

function checkKnots(knots: number[], count: number, degree: number, what: string): void {
  if (knots.length !== count + degree + 1) throw new Error(`${what}: ${knots.length} knots, but ${count} control points of degree ${degree} need ${count + degree + 1}`);
}

const byte = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));

function rgba(color: string, caller: string) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
  if (!m) throw new Error(`${caller}: a colour must be "#rrggbb", got "${color}"`);
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  const n = parseInt(h, 16);
  return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: 255 };
}

const hex = (c: { r: number; g: number; b: number }) => `#${[c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;

// ─── Reading ────────────────────────────────

/** A 4×4 matrix, row by row; the last row is taken as 0 0 0 1. */
type Matrix = number[];

const times = (a: Matrix, b: Matrix): Matrix => {
  const m: number[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) m.push(a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + a[r * 4 + 3] * b[12 + c]);
  return m;
};
const mirrors = (m: Matrix) =>
  m[0] * (m[5] * m[10] - m[6] * m[9]) - m[1] * (m[4] * m[10] - m[6] * m[8]) + m[2] * (m[4] * m[9] - m[5] * m[8]) < 0;

class Reader {
  private model: RhinoModel = { meshes: [], points: [], polylines: [], curves: [], surfaces: [], layers: [], fileUnit: "", warnings: [] };
  private left = new Map<string, number>();
  /** By the index objects name their layer with: not its place in the list, where layers were deleted. */
  private byIndex: { name: string; color: string }[] = [];
  private base: Matrix;

  constructor(private rh: any, private doc: any, targetMetres: number, yUp: boolean) {
    const unit = doc.settings().modelUnitSystem;
    const name = Object.keys(rh.UnitSystem).find((n) => rh.UnitSystem[n] === unit) ?? "None";
    this.model.fileUnit = name;
    let k = 1;
    if (RHINO_METRES[name]) k = RHINO_METRES[name] / targetMetres;
    else this.model.warnings.push(`the file's unit is "${name}": coordinates are taken as they are`);
    this.base = yUp ? [k, 0, 0, 0, 0, 0, k, 0, 0, -k, 0, 0, 0, 0, 0, 1] : [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1];
  }

  read(): RhinoModel {
    const layers = this.doc.layers();
    for (let i = 0; i < layers.count; i++) {
      const l = layers.get(i);
      const color = hex(l.color);
      const name = l.fullPath || l.name;
      this.byIndex[l.index >= 0 ? l.index : i] = { name, color };
      this.model.layers.push({ name, color, visible: l.visible });
    }
    const objects = this.doc.objects();
    for (let i = 0; i < objects.count; i++) {
      const o = objects.get(i), a = o.attributes();
      if (!a.isInstanceDefinitionObject) this.object(o.geometry(), a, this.base, {}, 0);
      a.delete(); o.delete();
    }
    for (const [what, n] of this.left) this.model.warnings.push(`${n} × ${what}`);
    return this.model;
  }

  private skip(what: string): void { this.left.set(what, (this.left.get(what) ?? 0) + 1); }

  private look(a: any, parent: RhinoLook): RhinoLook & { opacity?: number } {
    const { rh, doc } = this, layer = this.byIndex[a.layerIndex];
    const material = a.materialSource === rh.ObjectMaterialSource.MaterialFromObject && a.materialIndex >= 0 && a.materialIndex < doc.materials().count
      ? doc.materials().get(a.materialIndex) : null;
    let color: string | undefined = layer?.color;
    if (color === "#000000") color = undefined;   // a new layer's black says "none chosen"
    if (a.colorSource === rh.ObjectColorSource.ColorFromObject) color = hex(a.objectColor);
    else if (a.colorSource === rh.ObjectColorSource.ColorFromMaterial && material) color = hex(material.diffuseColor);
    else if (a.colorSource === rh.ObjectColorSource.ColorFromParent && parent.color) color = parent.color;
    const opacity = material ? Math.round((1 - material.transparency) * 1000) / 1000 : 1;
    material?.delete();
    const name = a.name || parent.name;
    return { ...(name ? { name } : {}), ...(layer ? { layer: layer.name } : {}), ...(color ? { color } : {}), ...(opacity < 1 ? { opacity } : {}) };
  }

  private object(g: any, a: any, m: Matrix, parent: RhinoLook, depth: number): void {
    if (!g) return this.skip("object without a geometry, left out");
    const { rh, model } = this, T = rh.ObjectType, type = g.objectType;
    const { opacity, ...look } = this.look(a, parent);
    if (type === T.InstanceReference) this.block(g, m, look, depth);
    else if (type === T.Point) model.points.push({ position: at(m, g.location), ...look });
    else if (type === T.PointSet) for (const p of g.getPoints() as number[][]) model.points.push({ position: at(m, p), ...look });
    else if (type === T.Curve) this.curve(g, m, look);
    else if (type === T.Mesh) this.mesh([g], m, { ...look, opacity });
    else if (type === T.Brep) this.brep(g, m, { ...look, opacity });
    else if (type === T.Extrusion) {
      const mesh = g.getMesh(rh.MeshType.Any);
      if (mesh) this.mesh([mesh], m, { ...look, opacity }); else this.skip(NO_MESH);
      mesh?.delete();
    } else if (type === T.Surface) model.surfaces.push({ surface: this.surface(g, m, false), ...look });
    else if (type === T.SubD) {
      const mesh = rh.Mesh.createFromSubDControlNet(g, false);
      if (mesh) { this.mesh([mesh], m, { ...look, opacity }); this.skip("SubD, read as its control net (not the smooth surface)"); }
      else this.skip("SubD, left out");
      mesh?.delete();
    } else {
      const kind = Object.keys(T).find((n) => T[n] === type) ?? "unknown object";
      this.skip(`${kind.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase()}, left out`);
    }
    g.delete();
  }

  private block(g: any, m: Matrix, look: RhinoLook, depth: number): void {
    if (depth > 32) return this.skip("block inside itself, left out");
    const definition = this.doc.instanceDefinitions().findId(g.parentIdefId);
    if (!definition) return this.skip("block without its definition (a linked file?), left out");
    const x = g.xform, own: Matrix = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) own.push(x[`m${r}${c}`]);
    const placed = times(m, own);
    for (const id of definition.getObjectIds() as string[]) {
      const o = this.doc.objects().findId(id);
      if (!o) continue;
      const a = o.attributes();
      this.object(o.geometry(), a, placed, look, depth + 1);
      a.delete(); o.delete();
    }
    x.delete(); definition.delete();
  }

  private curve(g: any, m: Matrix, look: RhinoLook): void {
    const line = g.tryGetPolyline();
    if (line) {
      const points: Vec3[] = [];
      for (let i = 0; i < line.count; i++) points.push(at(m, line.get(i)));
      line.delete();
      const closed = g.isClosed && points.length > 3;
      if (closed) points.pop();
      this.model.polylines.push({ points, ...(closed ? { closed } : {}), ...look });
      return;
    }
    const n = g.toNurbsCurve();
    if (!n) return this.skip("curve without a NURBS form, left out");
    const list = n.points(), rational = n.isRational, points: Vec3[] = [], weights: number[] = [];
    for (let i = 0; i < list.count; i++) {
      const [x, y, z, w] = list.get(i) as number[];
      points.push(at(m, rational ? [x / w, y / w, z / w] : [x, y, z]));
      weights.push(w);
    }
    this.model.curves.push({ curve: new NurbsCurve(points, n.degree, fullKnots(n.knots()), rational ? weights : undefined), ...look });
    list.delete(); n.delete();
  }

  private surface(g: any, m: Matrix, reversed: boolean): NurbsSurface {
    const s = g.toNurbsSurface(), list = s.points(), rational = s.isRational;
    let points: Vec3[][] = [], weights: number[][] = [];
    for (let u = 0; u < list.countU; u++) {
      points.push([]); weights.push([]);
      for (let v = 0; v < list.countV; v++) {
        const [x, y, z, w] = list.get(u, v) as number[];
        points[u].push(at(m, rational ? [x / w, y / w, z / w] : [x, y, z]));
        weights[u].push(w);
      }
    }
    let du = s.orderU - 1, dv = s.orderV - 1, ku = fullKnots(s.knotsU()), kv = fullKnots(s.knotsV());
    list.delete(); s.delete();
    if (reversed !== mirrors(m)) {   // u and v exchanged: the normal looks the other way
      const turn = <V>(grid: V[][]) => grid[0].map((_, v) => grid.map((row) => row[v]));
      points = turn(points); weights = turn(weights);
      [du, dv, ku, kv] = [dv, du, kv, ku];
    }
    return new NurbsSurface(points, du, dv, ku, kv, rational ? weights : undefined);
  }

  private brep(g: any, m: Matrix, look: RhinoLook & { opacity?: number }): void {
    const faces = g.faces(), count = faces.count as number;
    if (count === 1 && g.isSurface) {
      const { opacity: _, ...rest } = look, face = faces.get(0);
      this.model.surfaces.push({ surface: this.surface(face.underlyingSurface(), m, face.orientationIsReversed), ...rest });
      return;
    }
    const meshes: any[] = [];
    for (let i = 0; i < count; i++) {
      const mesh = faces.get(i).getMesh(this.rh.MeshType.Any);
      if (mesh) meshes.push(mesh);
    }
    if (meshes.length === 0) this.skip(NO_MESH);
    else {
      if (meshes.length < count) this.skip("polysurface with a render mesh for some of its faces only");
      this.mesh(meshes, m, look);
    }
    for (const mesh of meshes) mesh.delete();
  }

  /** One mesh of several pieces. Rhino keeps a node per shaded corner: nodes at one place are joined, unless they carry colours. */
  private mesh(pieces: any[], m: Matrix, { opacity, ...look }: RhinoLook & { opacity?: number }): void {
    const positions: Vec3[] = [], faces: number[][] = [], colors: number[] = [];
    let corners = 0;
    for (const g of pieces) {
      const start = positions.length, vertices = g.vertices(), list = g.faces(), rgb = g.vertexColors();
      for (const p of vertices.toPoint3dArray() as number[][]) positions.push(at(m, p));
      if (rgb.count === vertices.count) {
        for (let i = 0; i < rgb.count; i++) { const c = rgb.get(i); colors.push(c.r / 255, c.g / 255, c.b / 255, 1); }
      }
      for (let i = 0; i < list.count; i++) {
        const [a, b, c, d] = (list.get(i) as number[]).map((v) => v + start);
        const f = c === d ? [a, b, c] : [a, b, c, d];
        faces.push(mirrors(m) ? f.reverse() : f);
        corners += f.length;
      }
      vertices.delete(); list.delete(); rgb.delete();
    }
    const faceted = corners === positions.length && faces.length > 1;
    const mesh = Mesh.fromFaces(positions, faces);
    if (colors.length && colors.length === positions.length * 4) mesh.setColors(colors);
    else MeshCleanup.mergeIdenticalVertices(mesh);
    if (mesh.faceCount === 0) return this.skip("mesh without a face, left out");
    this.model.meshes.push({ mesh, ...look, ...(opacity !== undefined ? { opacity } : {}), ...(faceted ? { flatShading: true } : {}) });
  }
}

const NO_MESH = "polysurface or extrusion without a render mesh, left out (in Rhino: shade the view, then save with render meshes, not \"small\")";

const at = (m: Matrix, [x, y, z]: number[]): Vec3 =>
  new Vec3(m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]);

function fullKnots(list: any): number[] {
  const inner: number[] = [];
  for (let i = 0; i < list.count; i++) inner.push(list.get(i));
  list.delete();
  return [inner[0], ...inner, inner[inner.length - 1]];
}
