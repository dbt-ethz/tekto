/**
 * Tekto IO: STEP (ISO 10303-21), what mechanical CAD and fabricators ask for.
 *
 * Writing needs no package: each mesh becomes a B-rep with one planar face per mesh face.
 * Reading needs a CAD kernel: `occt-import-js` (OpenCascade as WASM), an optional peer
 * dependency, imported only when `StepFile.parse` runs:
 *
 *   npm install occt-import-js
 *
 * In Node it finds its wasm itself. In a browser the app serves `occt-import-js.wasm` (in the
 * package's dist/ folder): copy it to public/ (`wasmPath`, default "/"), or load the module
 * yourself and pass it as `occt`.
 */
import { Vec3 } from "../kernel/math/vectors";
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { MeshCleanup } from "../kernel/geometry/mesh/MeshCleanup";
import { toParts, type MeshPart, type MeshPartInput } from "./MeshPart";
import { IN_NODE, metresOf, type LengthUnit } from "./units";

/** Options of `StepFile.serialize`. */
export interface StepWriteOptions {
  /** The file's unit. Default `"mm"`, the custom in mechanical CAD. */
  unit?: "mm" | "cm" | "m" | "in" | "ft";
  /** The unit of your numbers in tekto. Default `"m"`. */
  modelUnit?: LengthUnit;
  /** Your model's up axis. CAD is Z-up: `"z"` (default) keeps the coordinates, `"y"` turns them. */
  up?: "y" | "z";
  /** What to do with a mesh that has open edges: write it as a surface (default), or throw, when the file must hold solids only. */
  open?: "surface" | "throw";
  /** The product name in the file's header. */
  name?: string;
}

/** Options of `StepFile.parse`. */
export interface StepReadOptions {
  /** The unit you want the numbers in. Default `"m"`. */
  modelUnit?: LengthUnit;
  /** Your model's up axis: `"y"` turns the Z-up file. Default `"z"`. */
  up?: "y" | "z";
  /** How far a triangle may lie off a curved face, in `modelUnit`. Default: 0.1 % of the model's size. */
  deflection?: number;
  /** The largest angle between neighbouring triangles on a curved face, in degrees. Default 20. */
  angle?: number;
  /** The loaded module (`await occtimportjs()`), if the app loads it itself. */
  occt?: object;
  /** The folder occt-import-js.wasm is served from, with its slash. Default: `"/"` in a browser, the package's own folder in Node. */
  wasmPath?: string;
}

/** Two points nearer than this are one point in the file, in metres (0.1 µm). */
const TOLERANCE = 1e-7;

/**
 * STEP to and from meshes. `serialize` needs no package: a closed mesh becomes a solid with a
 * planar face per mesh face, an open one a surface. `parse` reads STEP files as triangle meshes
 * and needs the optional `occt-import-js` package (`npm install occt-import-js`).
 *
 *   download(StepFile.serialize(scene.toMeshParts()), "node.step");
 *   const { parts } = await StepFile.parse(await file.arrayBuffer());
 */
export const StepFile = {
  /**
   * Meshes as a STEP file (AP214), one product per part with its name, colour and layer. Every
   * closed piece of a mesh is a solid: faces that look inwards are turned, a closed piece inside
   * another with its faces inwards is a void. Faces stay polygons where they are planar and are
   * written as triangles where they are not; there are no curved faces, so a sphere is as many
   * flat ones as its mesh has. Throws where no valid B-rep exists: an edge with three faces or
   * more, neighbours wound against each other.
   */
  serialize(input: MeshPartInput, options: StepWriteOptions = {}): string {
    const caller = "StepFile.serialize";
    const unit = options.unit ?? "mm";
    if (!(unit in UNITS)) throw new Error(`${caller}: unknown unit "${unit}" (${Object.keys(UNITS).join(", ")})`);
    const perUnit = metresOf(unit, caller);
    const k = metresOf(options.modelUnit ?? "m", caller) / perUnit;
    const parts = toParts(input, caller);
    const w = new Writer(TOLERANCE / perUnit, unit);
    parts.forEach((part, i) => {
      const name = part.name ?? `part ${i + 1}`, where = `${caller}: mesh ${i}${part.name ? ` ("${part.name}")` : ""}`;
      const pieces = piecesOf(part.mesh, k, options.up === "y", TOLERANCE / perUnit, where);
      const open = pieces.filter((p) => p.open).length;
      if (open && options.open === "throw") throw new Error(`${where} is not closed: ${open} of its ${pieces.length} piece(s) have open edges (mesh.boundaryEdges())`);
      w.part(name, part, pieces);
    });
    return w.file(options.name ?? parts[0].name ?? "model");
  },

  /**
   * A STEP file (AP203, AP214, AP242) as meshes, one per solid or surface, with name and colour.
   * Curved faces are cut into triangles, as finely as `deflection` and `angle` say; the exact
   * surfaces are not kept. `occt-import-js` does not tell layers.
   */
  async parse(data: ArrayBuffer | Uint8Array | string, options: StepReadOptions = {}): Promise<{ parts: MeshPart[]; warnings: string[] }> {
    const caller = "StepFile.parse";
    const k = 1 / metresOf(options.modelUnit ?? "m", caller);
    const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data instanceof Uint8Array ? data : new Uint8Array(data);
    if (!/ISO-10303-21/.test(new TextDecoder("latin1").decode(bytes.subarray(0, 512)))) throw new Error(`${caller}: not a STEP file (no ISO-10303-21 at its start)`);
    const occt = await loadOcct(options, caller);
    const result = occt.ReadStepFile(bytes, {
      linearUnit: "meter",
      ...(options.deflection ? { linearDeflectionType: "absolute_value", linearDeflection: options.deflection / k } : { linearDeflectionType: "bounding_box_ratio", linearDeflection: 0.001 }),
      angularDeflection: ((options.angle ?? 20) * Math.PI) / 180,
    });
    if (!result?.success) throw new Error(`${caller}: OpenCascade could not read the file`);
    const parts: MeshPart[] = [];
    let empty = 0;
    const visit = (node: any, parent: string) => {
      const name = node.name || parent;
      for (const i of node.meshes as number[]) {
        const part = readPart(result.meshes[i], name, k, options.up === "y");
        if (part) parts.push(part); else empty++;
      }
      for (const child of node.children) visit(child, name);
    };
    visit(result.root, "");
    const warnings = empty ? [`${empty} × shape without a face, left out`] : [];
    if (parts.length === 0) warnings.push("the file has no solid and no surface");
    return { parts, warnings };
  },
};

// ─── Reading ────────────────────────────────

const loading = new Map<string, Promise<any>>();

function loadOcct(options: StepReadOptions, caller: string): Promise<any> {
  if (options.occt) {
    if (!("ReadStepFile" in options.occt)) throw new Error(`${caller}: \`occt\` must be the loaded module: await occtimportjs()`);
    return Promise.resolve(options.occt);
  }
  const path = options.wasmPath ?? (IN_NODE ? "" : "/");
  let module = loading.get(path);
  if (!module) {
    module = (async () => {
      let factory: any;
      try {
        // @ts-ignore - optional peer dependency, may be absent
        const m: any = await import("occt-import-js");
        factory = m.default ?? m;
      } catch (e) {
        throw new Error(`${caller}: the occt-import-js package did not load (${(e as Error).message}); it is optional: npm install occt-import-js`);
      }
      try {
        return await factory(path ? { locateFile: (file: string) => path + file } : {});
      } catch (e) {
        throw new Error(`${caller}: occt-import-js did not start (${(e as Error).message ?? e}); a browser needs its occt-import-js.wasm served (\`wasmPath\`, now "${path}")`);
      }
    })();
    module.catch(() => loading.delete(path));
    loading.set(path, module);
  }
  return module;
}

function readPart(m: any, name: string, k: number, yUp: boolean): MeshPart | null {
  const xyz = m.attributes.position.array as number[], index = m.index.array as number[];
  if (index.length === 0) return null;
  const positions = new Float64Array(xyz.length);
  for (let i = 0; i < xyz.length; i += 3) {
    positions[i] = xyz[i] * k;
    positions[i + 1] = (yUp ? xyz[i + 2] : xyz[i + 1]) * k;
    positions[i + 2] = (yUp ? -xyz[i + 1] : xyz[i + 2]) * k;
  }
  // Each B-rep face has corners of its own: planar faces only → shade in facets.
  const normals = m.attributes.normal?.array as number[] | undefined;
  const planar = !!normals && (m.brep_faces as { first: number; last: number }[]).every(({ first, last }) => {
    const a = index[first * 3] * 3;
    for (let i = first * 3; i < (last + 1) * 3; i++) {
      const b = index[i] * 3;
      if (normals[a] * normals[b] + normals[a + 1] * normals[b + 1] + normals[a + 2] * normals[b + 2] < 0.99999) return false;
    }
    return true;
  });
  const mesh = new Mesh(positions, index);
  MeshCleanup.mergeIdenticalVertices(mesh);
  if (mesh.faceCount === 0) return null;
  // OpenCascade turns the file's sRGB into linear light: back again.
  const srgb = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
  const color = m.color ? `#${(m.color as number[]).map((c) => Math.round(srgb(c) * 255).toString(16).padStart(2, "0")).join("")}` : undefined;
  const own = m.name || name;
  return { mesh, ...(own ? { name: own } : {}), ...(color ? { color } : {}), ...(planar ? { flatShading: true } : {}) };
}

// ─── From a mesh to closed pieces ───────────

/** A connected part of a mesh, its faces as planar polygons over shared points. */
interface Piece { points: Vec3[]; faces: number[][]; open: boolean; voids: Piece[] }

const edgeKey = (a: number, b: number) => (a < b ? `${a} ${b}` : `${b} ${a}`);

function piecesOf(mesh: Mesh, k: number, yUp: boolean, tol: number, where: string): Piece[] {
  // Points: one per place, since a mesh may have a node per shaded corner.
  const points: Vec3[] = [], place = new Map<string, number>(), id = new Map<number, number>();
  for (const n of mesh.nodeIds()) {
    const p = mesh.getPosition(n), q = yUp ? new Vec3(p.x * k, -p.z * k, p.y * k) : p.mul(k);
    const key = `${Math.round(q.x / tol)} ${Math.round(q.y / tol)} ${Math.round(q.z / tol)}`;
    let i = place.get(key);
    if (i === undefined) { i = points.length; points.push(q); place.set(key, i); }
    id.set(n, i);
  }

  let faces: number[][] = [], tri = 0;
  const { indices } = mesh;
  for (const f of mesh.faceIds()) {
    const nodes = mesh.faceNodes(f);
    const loop = distinct(nodes.map((n) => id.get(n)!));
    if (loop.length >= 3 && (loop.length === 3 || planar(loop, points, tol))) faces.push(loop);
    else if (loop.length > 3) {
      for (let t = tri; t < tri + nodes.length - 2; t++) {
        const c = distinct([0, 1, 2].map((i) => id.get(indices[t * 3 + i])!));
        if (c.length === 3) faces.push(c);
      }
    }
    tri += nodes.length - 2;
  }
  faces = withoutSlivers(faces, points, tol, where);

  // Edges: who uses them, and in which direction.
  const uses = new Map<string, number[]>();
  faces.forEach((loop, f) => loop.forEach((a, i) => {
    const key = edgeKey(a, loop[(i + 1) % loop.length]), list = uses.get(key);
    if (list) list.push(f); else uses.set(key, [f]);
  }));
  const directed = new Set<string>();
  const place3 = (i: number) => `(${[points[i].x, points[i].y, points[i].z].map((v) => +(v / k).toPrecision(6)).join(", ")})`;
  for (const loop of faces) for (let i = 0; i < loop.length; i++) {
    const a = loop[i], b = loop[(i + 1) % loop.length], n = uses.get(edgeKey(a, b))!.length;
    if (n > 2) throw new Error(`${where}: ${n} faces meet at the edge ${place3(a)} – ${place3(b)}; a solid's edge has two (mesh.validate() lists them)`);
    if (directed.has(`${a} ${b}`)) throw new Error(`${where}: neighbouring faces are wound against each other at the edge ${place3(a)} – ${place3(b)}; turn one with mesh.reverseFace(id)`);
    directed.add(`${a} ${b}`);
  }

  // Connected pieces, across edges.
  const pieces: Piece[] = [], seen = new Uint8Array(faces.length);
  for (let start = 0; start < faces.length; start++) {
    if (seen[start]) continue;
    const own: number[][] = [], stack = [start];
    let open = false;
    seen[start] = 1;
    while (stack.length) {
      const loop = faces[stack.pop()!];
      own.push(loop);
      for (let i = 0; i < loop.length; i++) {
        const near = uses.get(edgeKey(loop[i], loop[(i + 1) % loop.length]))!;
        if (near.length < 2) open = true;
        for (const f of near) if (!seen[f]) { seen[f] = 1; stack.push(f); }
      }
    }
    pieces.push({ points, faces: own, open, voids: [] });
  }

  // Closed pieces look outwards; one that looks inwards is a void of the piece around it, or inside out.
  const closed = pieces.filter((p) => !p.open), size = new Map(closed.map((p) => [p, volume(p)]));
  const solids = closed.filter((p) => size.get(p)! > 0);
  const result = pieces.filter((p) => p.open || size.get(p)! > 0);
  for (const p of closed) {
    if (size.get(p)! > 0) continue;
    const around = solids.filter((s) => size.get(s)! > -size.get(p)! && winding(s, p.points[p.faces[0][0]]) > 0.5)
      .sort((a, b) => size.get(a)! - size.get(b)!)[0];
    if (around) around.voids.push(p);
    else result.push({ ...p, faces: p.faces.map((f) => [...f].reverse()) });
  }
  return result;
}

function distinct(loop: number[]): number[] {
  return loop.filter((v, i) => v !== loop[(i + 1) % loop.length]);
}

/** Newell's normal, not normalized: its length is twice the polygon's area. */
function areaNormal(loop: number[], points: Vec3[]): Vec3 {
  const o = points[loop[0]];
  let n = new Vec3(0, 0, 0);
  for (let i = 1; i < loop.length - 1; i++) n = n.add(points[loop[i]].sub(o).cross(points[loop[i + 1]].sub(o)));
  return n;
}

/** To length 1, however short (`normalize()` gives zero below 1e-12, an area in m² gets there). */
const unit = (v: Vec3) => v.mul(1 / v.len());

function planar(loop: number[], points: Vec3[], tol: number): boolean {
  if (new Set(loop).size < loop.length) return false;
  const n = areaNormal(loop, points), len = n.len();
  if (len === 0) return false;
  const o = points[loop[0]];
  return loop.every((i) => Math.abs(points[i].sub(o).dot(n)) / len <= tol);
}

/**
 * A triangle of no width (booleans and cuts leave them) has no plane. Its middle corner lies on
 * its long edge, so the neighbour there takes the corner into its outline and the triangle goes.
 */
function withoutSlivers(faces: number[][], points: Vec3[], tol: number, where: string): number[][] {
  const thin = (loop: number[]) => {
    const longest = Math.max(...loop.map((a, i) => points[a].sub(points[loop[(i + 1) % loop.length]]).len()));
    return areaNormal(loop, points).len() / longest <= tol;
  };
  const flat = faces.map((f) => f.length === 3 && thin(f));
  if (!flat.includes(true)) return faces;
  const out: (number[] | null)[] = faces.map((f) => f), owner = new Map<string, number>();
  const own = (f: number) => out[f]!.forEach((a, i, l) => owner.set(`${a} ${l[(i + 1) % l.length]}`, f));
  faces.forEach((_, f) => own(f));
  for (let left = flat.filter(Boolean).length, before = -1; left && left !== before;) {
    before = left;
    flat.forEach((is, f) => {
      if (!is) return;
      const l = out[f]!;
      const d = l.map((a, i) => points[a].sub(points[l[(i + 1) % 3]]).len()), i = d.indexOf(Math.max(...d));
      const a = l[i], b = l[(i + 1) % 3], mid = l[(i + 2) % 3], g = owner.get(`${b} ${a}`);
      if (g !== undefined && (flat[g] || out[g]!.includes(mid))) return;   // wait until that one is gone
      out[f] = null; flat[f] = false; left--;
      if (g === undefined) return;   // on an open border
      const loop = out[g]!, at = loop.indexOf(b);
      out[g] = [...loop.slice(0, at + 1), mid, ...loop.slice(at + 1)];
      own(g);
    });
  }
  const stuck = flat.indexOf(true);
  if (stuck >= 0) throw new Error(`${where}: faces of no width at ${points[faces[stuck][0]].toString()} (${flat.filter(Boolean).length} in all) cannot be written; clean the mesh with MeshCleanup first`);
  return out.filter((f): f is number[] => f !== null);
}

function volume(p: Piece): number {
  const o = p.points[p.faces[0][0]];
  let v = 0;
  for (const f of p.faces) v += areaNormal(f, p.points).dot(p.points[f[0]].sub(o)) / 6;
  return v;
}

/** How often a closed piece goes round `q`: 1 inside, 0 outside (sum of solid angles). */
function winding(piece: Piece, q: Vec3): number {
  let sum = 0;
  for (const f of piece.faces) for (let i = 1; i < f.length - 1; i++) {
    const a = piece.points[f[0]].sub(q), b = piece.points[f[i]].sub(q), c = piece.points[f[i + 1]].sub(q);
    const la = a.len(), lb = b.len(), lc = c.len();
    sum += 2 * Math.atan2(a.dot(b.cross(c)), la * lb * lc + a.dot(b) * lc + b.dot(c) * la + c.dot(a) * lb);
  }
  return sum / (4 * Math.PI);
}

// ─── Writing ────────────────────────────────

const LENGTH = "LENGTH_UNIT() NAMED_UNIT(*)";
const converted = (w: Writer, name: string, millimetres: number) => {
  const mm = w.add(`(${LENGTH} SI_UNIT(.MILLI.,.METRE.))`);
  const measure = w.add(`LENGTH_MEASURE_WITH_UNIT(LENGTH_MEASURE(${real(millimetres)}),${mm})`);
  const size = w.add("DIMENSIONAL_EXPONENTS(1.,0.,0.,0.,0.,0.,0.)");
  return w.add(`(CONVERSION_BASED_UNIT('${name}',${measure}) LENGTH_UNIT() NAMED_UNIT(${size}))`);
};
const UNITS: Record<NonNullable<StepWriteOptions["unit"]>, (w: Writer) => string> = {
  mm: (w) => w.add(`(${LENGTH} SI_UNIT(.MILLI.,.METRE.))`),
  cm: (w) => w.add(`(${LENGTH} SI_UNIT(.CENTI.,.METRE.))`),
  m: (w) => w.add(`(${LENGTH} SI_UNIT($,.METRE.))`),
  in: (w) => converted(w, "INCH", 25.4),
  ft: (w) => converted(w, "FOOT", 304.8),
};

class Writer {
  private lines: string[] = [];
  private context: string;
  private productContext: string;
  private definitionContext: string;
  private styled: string[] = [];
  private colors = new Map<string, string>();
  private layers = new Map<string, string[]>();
  private ids = new Set<string>();

  constructor(tolerance: number, unit: NonNullable<StepWriteOptions["unit"]>) {
    const application = this.add("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
    this.add(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2010,${application})`);
    this.productContext = this.add(`PRODUCT_CONTEXT('',${application},'mechanical')`);
    this.definitionContext = this.add(`PRODUCT_DEFINITION_CONTEXT('part definition',${application},'design')`);
    const length = UNITS[unit](this);
    const angle = this.add("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))");
    const solid = this.add("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())");
    const accuracy = this.add(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(${real(tolerance)}),${length},'distance_accuracy_value','confusion accuracy')`);
    this.context = this.add(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${accuracy})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${length},${angle},${solid})) REPRESENTATION_CONTEXT('','3D'))`);
  }

  /** Writes one entity and gives its `#n`. */
  add(entity: string): string {
    this.lines.push(entity);
    return `#${this.lines.length}`;
  }

  part(name: string, look: MeshPart, pieces: Piece[]): void {
    const label = text(name);
    const solids: string[] = [], shells: string[] = [], items: string[] = [];
    for (const p of pieces) {
      const outer = this.shell(p);
      if (p.open) { shells.push(outer); continue; }
      if (p.voids.length === 0) solids.push(this.add(`MANIFOLD_SOLID_BREP(${label},${outer})`));
      else {
        const voids = p.voids.map((v) => this.add(`ORIENTED_CLOSED_SHELL('',*,${this.shell(v, true)},.F.)`));
        solids.push(this.add(`BREP_WITH_VOIDS(${label},${outer},(${voids.join(",")}))`));
      }
    }
    let id = name;
    for (let n = 2; this.ids.has(id); n++) id = `${name} (${n})`;   // names may repeat, a product's id may not
    this.ids.add(id);
    const product = this.add(`PRODUCT(${text(id)},${label},'',(${this.productContext}))`);
    this.add(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${product}))`);
    const formation = this.add(`PRODUCT_DEFINITION_FORMATION('','',${product})`);
    const definition = this.add(`PRODUCT_DEFINITION('design','',${formation},${this.definitionContext})`);
    const shape = this.add(`PRODUCT_DEFINITION_SHAPE('','',${definition})`);
    const origin = this.axes(new Vec3(0, 0, 0), new Vec3(0, 0, 1), new Vec3(1, 0, 0));
    if (shells.length) items.push(this.add(`SHELL_BASED_SURFACE_MODEL(${label},(${shells.join(",")}))`));
    items.push(...solids);
    const kind = shells.length === 0 ? "ADVANCED_BREP_SHAPE_REPRESENTATION" : solids.length === 0 ? "MANIFOLD_SURFACE_SHAPE_REPRESENTATION" : "SHAPE_REPRESENTATION";
    const representation = this.add(`${kind}(${label},(${[origin, ...items].join(",")}),${this.context})`);
    this.add(`SHAPE_DEFINITION_REPRESENTATION(${shape},${representation})`);
    if (look.color) {
      const style = this.style(look.color);
      for (const item of items) this.styled.push(this.add(`STYLED_ITEM('color',(${style}),${item})`));
    }
    if (look.layer) this.layers.set(look.layer, [...(this.layers.get(look.layer) ?? []), ...items]);
  }

  file(name: string): string {
    if (this.styled.length) this.add(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${this.styled.join(",")}),${this.context})`);
    for (const [layer, items] of this.layers) this.add(`PRESENTATION_LAYER_ASSIGNMENT(${text(layer)},'',(${items.join(",")}))`);
    return [
      "ISO-10303-21;", "HEADER;", "FILE_DESCRIPTION(('faceted B-rep'),'2;1');",
      `FILE_NAME(${text(name)},'${new Date().toISOString().slice(0, 19)}',(''),(''),'tekto','tekto','');`,
      "FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 3 1 1 }'));", "ENDSEC;", "DATA;",
      ...this.lines.map((l, i) => `#${i + 1}=${l};`),
      "ENDSEC;", "END-ISO-10303-21;", "",
    ].join("\n");
  }

  /** The shell of a piece. `flip`: a void's shell is written looking outwards, and turned where it is used. */
  private shell(p: Piece, flip = false): string {
    const vertices = new Map<number, string>(), corners = new Map<number, string>(), edges = new Map<string, string>();
    const corner = (i: number) => {
      let c = corners.get(i);
      if (!c) corners.set(i, c = this.point(p.points[i]));
      return c;
    };
    const vertex = (i: number) => {
      let v = vertices.get(i);
      if (!v) vertices.set(i, v = this.add(`VERTEX_POINT('',${corner(i)})`));
      return v;
    };
    const faces = p.faces.map((f) => {
      const loop = flip ? [...f].reverse() : f;
      const oriented = loop.map((a, i) => {
        const b = loop[(i + 1) % loop.length], key = edgeKey(a, b);
        let edge = edges.get(key);
        if (!edge) {
          const [from, to] = a < b ? [a, b] : [b, a];
          const along = p.points[to].sub(p.points[from]), length = along.len();
          const line = this.add(`LINE('',${corner(from)},${this.add(`VECTOR('',${this.direction(along.mul(1 / length))},${real(length)})`)})`);
          edges.set(key, edge = this.add(`EDGE_CURVE('',${vertex(from)},${vertex(to)},${line},.T.)`));
        }
        return this.add(`ORIENTED_EDGE('',*,*,${edge},${a < b ? ".T." : ".F."})`);
      });
      const plane = this.add(`PLANE('',${this.axes(p.points[loop[0]], unit(areaNormal(loop, p.points)), unit(p.points[loop[1]].sub(p.points[loop[0]])))})`);
      const bound = this.add(`FACE_OUTER_BOUND('',${this.add(`EDGE_LOOP('',(${oriented.join(",")}))`)},.T.)`);
      return this.add(`ADVANCED_FACE('',(${bound}),${plane},.T.)`);
    });
    return this.add(`${p.open ? "OPEN_SHELL" : "CLOSED_SHELL"}('',(${faces.join(",")}))`);
  }

  private point(p: Vec3): string { return this.add(`CARTESIAN_POINT('',(${real(p.x)},${real(p.y)},${real(p.z)}))`); }
  private direction(d: Vec3): string { return this.add(`DIRECTION('',(${real(d.x)},${real(d.y)},${real(d.z)}))`); }
  private axes(origin: Vec3, z: Vec3, x: Vec3): string {
    return this.add(`AXIS2_PLACEMENT_3D('',${this.point(origin)},${this.direction(z)},${this.direction(x)})`);
  }

  private style(color: string): string {
    const known = this.colors.get(color);
    if (known) return known;
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color);
    if (!m) throw new Error(`StepFile.serialize: a colour must be "#rrggbb", got "${color}"`);
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    const rgb = this.add(`COLOUR_RGB('',${[0, 2, 4].map((i) => real(parseInt(h.slice(i, i + 2), 16) / 255)).join(",")})`);
    const fill = this.add(`FILL_AREA_STYLE('',(${this.add(`FILL_AREA_STYLE_COLOUR('',${rgb})`)}))`);
    const side = this.add(`SURFACE_SIDE_STYLE('',(${this.add(`SURFACE_STYLE_FILL_AREA(${fill})`)}))`);
    const style = this.add(`PRESENTATION_STYLE_ASSIGNMENT((${this.add(`SURFACE_STYLE_USAGE(.BOTH.,${side})`)}))`);
    this.colors.set(color, style);
    return style;
  }
}

/** A number as STEP spells it: always with a point, the exponent with a capital E. */
function real(v: number): string {
  const s = String(Object.is(v, -0) ? 0 : v).toUpperCase();
  if (s.includes("E")) { const [m, e] = s.split("E"); return `${m.includes(".") ? m : `${m}.`}E${e.replace("+", "")}`; }
  return s.includes(".") ? s : `${s}.`;
}

/** A quoted STEP string: quotes and backslashes doubled, other than ASCII as UTF-16 in \X2\…\X0\. */
function text(s: string): string {
  return `'${s.replace(/['\\]/g, "$&$&").replace(/[^\x20-\x7e]+/g, (run) =>
    `\\X2\\${[...Array(run.length)].map((_, i) => run.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0")).join("")}\\X0\\`)}'`;
}
