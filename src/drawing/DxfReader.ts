/**
 * Reads ASCII DXF, from R12 to today's, into tekto's own geometry: the counterpart of
 * `DxfWriter.ts`. No three.js, no DOM.
 *
 * What a DXF draws is split over entities in their own coordinate systems, blocks placed by
 * INSERTs, and arcs hidden in polylines as "bulges"; all of it comes out here in one world space.
 */
import { NurbsCurve } from "../kernel/geometry/curves";
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { Mat4, Vec3 } from "../kernel/math/vectors";
import type { Dxf3DArc, Dxf3DCircle, Dxf3DContent, Dxf3DLine, Dxf3DPoint, Dxf3DPolyline, DxfLayerDef } from "./DxfWriter";

/** Metres per unit of a DXF: what `readDxf` can be told the file's numbers are. */
const METRES = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000, in: 0.0254, ft: 0.3048 } as const;

/** The units `readDxf` can be told a file is in. */
export type DxfUnit = keyof typeof METRES;

/** $INSUNITS → metres; codes that name no length (0: unitless) are missing. */
const INSUNITS: Record<number, number> = {
  1: 0.0254, 2: 0.3048, 3: 1609.344, 4: 0.001, 5: 0.01, 6: 1, 7: 1000, 8: 2.54e-8, 9: 2.54e-5, 10: 0.9144,
  11: 1e-10, 12: 1e-9, 13: 1e-6, 14: 0.1, 15: 10, 16: 100, 21: 1200 / 3937,
};

/** An entity's own colour, when it has one: `color` as ACI, `rgb` as CSS hex. Without, it has its layer's. */
export interface DxfLook { color?: number; rgb?: string }
/** A layer as the file has it; `visible` is false when it is switched off or frozen. */
export interface DxfLayer extends DxfLayerDef { visible: boolean }
/** Text (TEXT, MTEXT, block attributes) read by `readDxf`: `at` is the point `align` / `valign` name; lines are separated by `\n`. */
export interface DxfText extends DxfLook {
  layer: string; at: Vec3; text: string; height: number; rotationDeg: number;
  align: "left" | "center" | "right"; valign: "baseline" | "bottom" | "middle" | "top";
}
/** A filled triangle or quad (SOLID, TRACE), its corners in order round the outline. */
export interface DxfSolid extends DxfLook { layer: string; points: Vec3[] }
/** A B-spline (SPLINE), exact: a `NurbsCurve` to sample, offset or build on. */
export interface DxfSpline extends DxfLook { layer: string; curve: NurbsCurve; closed: boolean }
/** A mesh (polyface, polygon mesh, MESH), or all the 3DFACEs of one layer and colour joined. */
export interface DxfMesh extends DxfLook { layer: string; mesh: Mesh }

/** What `readDxf` gives: `writeDxf3D`'s content (so that takes it as it is), and the rest of the drawing. */
export interface DxfContent extends Dxf3DContent {
  polylines: (Dxf3DPolyline & DxfLook)[];
  lines: (Dxf3DLine & DxfLook)[];
  points: (Dxf3DPoint & DxfLook)[];
  arcs: (Dxf3DArc & DxfLook)[];
  circles: (Dxf3DCircle & DxfLook)[];
  splines: DxfSpline[];
  texts: DxfText[];
  solids: DxfSolid[];
  meshes: DxfMesh[];
  layers: DxfLayer[];
  /** What one unit of the file was taken as, in metres. */
  metresPerUnit: number;
  /** What was left out or guessed, one line each. */
  warnings: string[];
}

/** Options for `readDxf`. */
export interface ReadDxfOptions {
  /** What the file's numbers are, over what its header says: for a file without a unit, or with a wrong one. */
  unit?: DxfUnit;
  /** Straight pieces per full circle where an arc must become a polyline (a bulge, an ellipse, a tilted arc). Default 72. */
  segments?: number;
}

const TURN = 2 * Math.PI, DEG = Math.PI / 180;
const MAX_DEPTH = 32;

/**
 * Read an ASCII DXF (R12 or newer) into polylines, lines, arcs, circles, splines, points, texts,
 * solids and meshes by layer, in metres and world space (Z-up). Blocks are placed where their
 * INSERTs put them, nested and in arrays; an entity on layer 0 of a block takes the insert's
 * layer. Dimensions come as the lines and texts they are drawn with.
 *
 * The file's unit ($INSUNITS) is converted to metres; when it names none the numbers are taken as
 * metres and `warnings` says so: give `unit`. Give the bytes rather than a decoded string, so
 * that names like "Wände" survive in files older than 2007.
 *
 * An arc stays an arc while it lies flat; tilted ones, ellipses and the arcs inside polylines
 * become polylines. Left out, with a count in `warnings`: hatches, 3D solids (ACIS: 3DSOLID, BODY,
 * REGION), images and paper space. Throws on a binary DXF, a DWG and a file that is cut off.
 *
 *   const plan = readDxf(await file.arrayBuffer(), { unit: "mm" });
 *   for (const p of plan.polylines) if (p.layer === "WALLS") scene.addPolyline(p.points);
 */
export function readDxf(data: string | ArrayBuffer | Uint8Array, options: ReadDxfOptions = {}): DxfContent {
  const segments = options.segments ?? 72;
  if (!(Number.isFinite(segments) && segments >= 3)) throw new Error(`readDxf: segments must be 3 or more, got ${segments}`);
  if (options.unit !== undefined && !(options.unit in METRES)) throw new Error(`readDxf: unit "${options.unit}" is none of ${Object.keys(METRES).join(", ")}`);
  const file = split(typeof data === "string" ? data : decode(data instanceof Uint8Array ? data : new Uint8Array(data)));
  return new Reader(file, options.unit, segments).read();
}

// ── The file as tags, and its records ───────────────────────────────────────────

interface Tags { codes: number[]; values: string[] }

/** A record: an entity, a table entry, a block's head. Its tags are `from` … `to` of the file's. */
class Rec {
  constructor(private f: Tags, readonly type: string, private from: number, private to: number) {}
  str(code: number, fallback = ""): string {
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) return this.f.values[i];
    return fallback;
  }
  has(code: number): boolean {
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) return true;
    return false;
  }
  num(code: number, fallback = 0): number {
    const s = this.str(code);
    if (s === "") return fallback;
    const v = Number(s);
    if (!Number.isFinite(v)) throw new Error(`readDxf: ${this.type} has "${s}" where a number belongs (group ${code})`);
    return v;
  }
  all(code: number): number[] {
    const out: number[] = [];
    for (let i = this.from; i < this.to; i++) if (this.f.codes[i] === code) out.push(Number(this.f.values[i]));
    return out;
  }
  /** The point in groups 10 / 20 / 30 (or 11 / 21 / 31 …). */
  point(code: number, z = 0): Vec3 { return new Vec3(this.num(code), this.num(code + 10), this.num(code + 20, z)); }
  /** Every point that begins with `code`, with the bulge (group 42) that follows it. */
  points(code: number): { p: Vec3; bulge: number }[] {
    const out: { x: number; y: number; z: number; bulge: number }[] = [];
    for (let i = this.from; i < this.to; i++) {
      const c = this.f.codes[i], v = Number(this.f.values[i]), last = out[out.length - 1];
      if (c === code) out.push({ x: v, y: 0, z: 0, bulge: 0 });
      else if (!last) continue;
      else if (c === code + 10) last.y = v;
      else if (c === code + 20) last.z = v;
      else if (c === 42) last.bulge = v;
    }
    return out.map((q) => ({ p: new Vec3(q.x, q.y, q.z), bulge: q.bulge }));
  }
  tags(): [number, string][] {
    const out: [number, string][] = [];
    for (let i = this.from; i < this.to; i++) out.push([this.f.codes[i], this.f.values[i]]);
    return out;
  }
}

function decode(bytes: Uint8Array): string {
  const head = new TextDecoder("windows-1252").decode(bytes.subarray(0, 4096));
  if (head.startsWith("AutoCAD Binary DXF")) throw new Error("readDxf: this is a binary DXF; save it as ASCII DXF");
  if (/^AC10\d\d/.test(head)) throw new Error("readDxf: this is a DWG; save it as ASCII DXF");
  const version = /\$ACADVER\s+1\s+AC(\d+)/.exec(head);
  const page = /\$DWGCODEPAGE\s+3\s+ansi_(\d+)/i.exec(head);
  if (!version || +version[1] >= 1021) {   // 2007 and newer are UTF-8; a file without a version may be
    try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); } catch { /* an old code page after all */ }
  }
  let decoder = new TextDecoder("windows-1252");
  if (page) try { decoder = new TextDecoder(`windows-${page[1]}`); } catch { /* a page the browser does not know */ }
  return decoder.decode(bytes);
}

function split(text: string): Tags {
  if (text.startsWith("AutoCAD Binary DXF")) throw new Error("readDxf: this is a binary DXF; save it as ASCII DXF");
  const lines = text.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const codes: number[] = [], values: string[] = [];
  for (let i = 0; i + 1 < lines.length; i += 2) {
    const code = Number(lines[i]);
    if (!Number.isInteger(code) || lines[i].trim() === "") {
      if (lines.slice(i).every((l) => l.trim() === "")) break;
      throw new Error(codes.length < 2 ? "readDxf: not a DXF file" : `readDxf: line ${i + 1} is "${lines[i].slice(0, 40)}", not a group code`);
    }
    if (code === 999) continue;   // a comment
    codes.push(code);
    // Text (1, 3) keeps its spaces; names and numbers are trimmed.
    values.push(code === 1 || code === 3 ? lines[i + 1] : lines[i + 1].trim());
  }
  if (codes[0] !== 0 || values[0] !== "SECTION") throw new Error("readDxf: not a DXF file");
  if (codes[codes.length - 1] !== 0 || values[values.length - 1] !== "EOF") throw new Error("readDxf: the file is cut off: it has no EOF at its end");
  return { codes, values };
}

// ── Reading ─────────────────────────────────────────────────────────────────────

interface Block { base: Vec3; entities: Rec[] }
/** Where an entity is drawn: the inserts' transform, and what layer 0 and "by block" mean there. */
interface Place { m: Mat4; layer?: string; look: DxfLook; depth: number }

class Reader {
  private header = new Map<string, Rec>();
  private blocks = new Map<string, Block>();
  private entities: Rec[] = [];
  private skipped = new Map<string, number>();
  private faces = new Map<string, { layer: string; look: DxfLook; corners: Vec3[][] }>();
  /** The entity being read lies in a mirrored block: its faces are turned round, to stay outside out. */
  private mirrored = false;
  private out: DxfContent;

  constructor(private f: Tags, unit: DxfUnit | undefined, private segments: number) {
    this.out = {
      polylines: [], lines: [], points: [], arcs: [], circles: [], splines: [], texts: [], solids: [], meshes: [], layers: [],
      metresPerUnit: 1, warnings: [],
    };
    this.sections();
    const named = INSUNITS[this.header.get("$INSUNITS")?.num(70) ?? 0];
    if (unit === undefined && named === undefined) this.out.warnings.push("the file names no unit: its numbers were taken as metres (say what they are with `unit`)");
    this.out.metresPerUnit = unit !== undefined ? METRES[unit] : named ?? 1;
  }

  read(): DxfContent {
    const s = this.out.metresPerUnit;
    this.draw(this.entities, { m: Mat4.scaling(s, s, s), look: {}, depth: 0 });
    for (const { layer, look, corners } of this.faces.values()) {
      const mesh = weld(corners);
      if (mesh.faceCount) this.out.meshes.push({ layer, ...look, mesh });
    }
    for (const [what, n] of this.skipped) this.out.warnings.push(`${n} ${what} left out`);
    const known = new Set(this.out.layers.map((l) => l.name));
    const { polylines, lines, points, arcs, circles, splines, texts, solids, meshes } = this.out;
    for (const list of [polylines, lines, points, arcs, circles, splines, texts, solids, meshes]) {
      for (const { layer } of list) if (!known.has(layer)) { known.add(layer); this.out.layers.push({ name: layer, color: 7, visible: true }); }
    }
    return this.out;
  }

  private skip(what: string): void { this.skipped.set(what, (this.skipped.get(what) ?? 0) + 1); }

  /** Cuts the file into records and sorts them: header variables, layers, blocks, entities. */
  private sections(): void {
    const { codes, values } = this.f;
    let section = "", block: Block | null = null;
    for (let i = 0; i < codes.length;) {
      let to = i + 1;
      if (section === "HEADER" && codes[i] === 9) {
        while (to < codes.length && codes[to] !== 9 && codes[to] !== 0) to++;
        this.header.set(values[i], new Rec(this.f, values[i], i + 1, to));
        i = to;
        continue;
      }
      while (to < codes.length && codes[to] !== 0 && !(section === "" && codes[to] === 9) && !(values[i] === "SECTION" && codes[to] === 9)) to++;
      if (codes[i] !== 0) { i = to; continue; }
      const rec = new Rec(this.f, values[i].toUpperCase(), i + 1, to);
      if (rec.type === "SECTION") section = rec.str(2).toUpperCase();
      else if (rec.type === "ENDSEC") section = "";
      else if (section === "TABLES" && rec.type === "LAYER") this.layer(rec);
      else if (section === "BLOCKS") {
        if (rec.type === "BLOCK") { block = { base: rec.point(10), entities: [] }; this.blocks.set(rec.str(2).toUpperCase(), block); }
        else if (rec.type === "ENDBLK") block = null;
        else block?.entities.push(rec);
      } else if (section === "ENTITIES") this.entities.push(rec);
      i = to;
    }
  }

  private layer(rec: Rec): void {
    const color = rec.num(62, 7), lineType = rec.str(6).toUpperCase(), rgb = rec.has(420) ? hex(rec.num(420)) : undefined;
    this.out.layers.push({
      name: unescape(rec.str(2)), color: Math.abs(color), visible: color >= 0 && (rec.num(70) & 1) === 0,
      ...(lineType && lineType !== "CONTINUOUS" ? { lineType } : {}), ...(rgb ? { rgb } : {}),
    });
  }

  private draw(list: Rec[], at: Place): void {
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      // A POLYLINE's vertices and an INSERT's attributes are the records after it, up to SEQEND.
      let children: Rec[] = [];
      if (e.type === "POLYLINE" || (e.type === "INSERT" && e.num(66) === 1)) {
        let j = i + 1;
        while (j < list.length && (list[j].type === "VERTEX" || list[j].type === "ATTRIB")) j++;
        children = list.slice(i + 1, j);
        i = list[j]?.type === "SEQEND" ? j : j - 1;
      }
      if (e.num(67) === 1) { this.skip("paper space entities"); continue; }
      if (e.num(60) === 1) continue;   // invisible
      this.entity(e, children, at);
    }
  }

  private entity(e: Rec, children: Rec[], at: Place): void {
    const own = unescape(e.str(8, "0"));
    const layer = own === "0" && at.layer !== undefined ? at.layer : own;
    const look = this.look(e, at);
    const on = { layer, ...look };
    this.mirrored = mirrors(at.m);
    const world = (p: Vec3) => at.m.transformPoint(p);
    /** Entities that are flat are drawn in a plane of their own (group 210). */
    const plane = () => at.m.multiply(planeOf(e));
    switch (e.type) {
      case "LINE": this.out.lines.push({ ...on, start: world(e.point(10)), end: world(e.point(11)) }); return;
      case "POINT": this.out.points.push({ ...on, position: world(e.point(10)) }); return;
      case "CIRCLE": this.arc(on, plane(), e.point(10), e.num(40), 0, 360); return;
      case "ARC": this.arc(on, plane(), e.point(10), e.num(40), e.num(50), e.num(51)); return;
      case "ELLIPSE": this.ellipse(e, on, at.m); return;
      case "LWPOLYLINE": {
        const m = plane(), z = e.num(38), closed = (e.num(70) & 1) === 1;
        this.polyline(on, this.bulges(e.points(10).map((v) => ({ ...v, p: new Vec3(v.p.x, v.p.y, z) })), closed).map((p) => m.transformPoint(p)), closed);
        return;
      }
      case "POLYLINE": this.oldPolyline(e, children, on, at.m); return;
      case "SPLINE": this.spline(e, on, at.m); return;
      case "3DFACE": this.face(on, [10, 11, 12, 13].filter((c) => e.has(c)).map((c) => world(e.point(c)))); return;
      case "SOLID": case "TRACE": {
        const m = plane(), [a, b, d, c] = [10, 11, 12, 13].map((k) => m.transformPoint(e.has(k) ? e.point(k) : e.point(12)));   // corners 3 and 4 are crossed
        this.out.solids.push({ ...on, points: c.sub(d).len() < 1e-12 ? [a, b, c] : [a, b, c, d] });
        return;
      }
      case "MESH": this.mesh(e, on, at.m); return;
      case "TEXT": case "ATTRIB": case "MTEXT": this.text(e, on, at.m); return;
      case "ATTDEF": return;   // a block's blank form; its INSERTs carry the text
      case "INSERT": this.insert(e, children, layer, look, at); return;
      case "DIMENSION": this.place(e.str(2), at.m, layer, look, at, "DIMENSION"); return;
      default: this.skip(e.type);
    }
  }

  private look(e: Rec, at: Place): DxfLook {
    if (e.has(420)) return { rgb: hex(e.num(420)), ...(e.has(62) && inColour(e.num(62)) ? { color: e.num(62) } : {}) };
    if (!e.has(62)) return {};
    const color = e.num(62);
    return color === 0 ? at.look : inColour(color) ? { color } : {};
  }

  private insert(e: Rec, attributes: Rec[], layer: string, look: DxfLook, at: Place): void {
    const p = e.point(10), columns = Math.max(1, e.num(70, 1)), rows = Math.max(1, e.num(71, 1));
    const turn = at.m.multiply(planeOf(e)).multiply(Mat4.translation(p.x, p.y, p.z)).multiply(Mat4.rotationZ(e.num(50) * DEG));
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const cell = turn.multiply(Mat4.translation(c * e.num(44), r * e.num(45), 0));
      this.place(e.str(2), cell.multiply(Mat4.scaling(e.num(41, 1) || 1, e.num(42, 1) || 1, e.num(43, 1) || 1)), layer, look, at, "INSERT");
    }
    // Attributes are written where they stand, not in the block's own space.
    for (const a of attributes) if (a.type === "ATTRIB" && (a.num(70) & 1) === 0) this.entity(a, [], { ...at, layer, look });
  }

  private place(name: string, m: Mat4, layer: string, look: DxfLook, at: Place, what: string): void {
    const block = this.blocks.get(name.toUpperCase());
    if (!block) { this.skip(what === "INSERT" ? `INSERT of the missing block "${name}"` : `${what} without its drawing`); return; }
    if (at.depth >= MAX_DEPTH) throw new Error(`readDxf: block "${name}" is nested more than ${MAX_DEPTH} deep; does it hold itself?`);
    this.draw(block.entities, { m: m.multiply(Mat4.translation(-block.base.x, -block.base.y, -block.base.z)), layer, look, depth: at.depth + 1 });
  }

  private polyline(on: DxfLook & { layer: string }, points: Vec3[], closed: boolean): void {
    if (points.length >= 2) this.out.polylines.push({ ...on, points, closed });
  }

  /** An arc in the plane `m`: kept as one where it comes out round and flat, else a polyline. */
  private arc(on: DxfLook & { layer: string }, m: Mat4, center: Vec3, radius: number, start: number, end: number): void {
    if (!(radius > 0)) return;
    const full = Math.abs(end - start) >= 360 - 1e-9;
    if (!full) { start = ((start % 360) + 360) % 360; end = ((end % 360) + 360) % 360; if (end <= start) end += 360; }
    const x = m.transformDirection(new Vec3(1, 0, 0)), y = m.transformDirection(new Vec3(0, 1, 0)), size = x.len(), eps = 1e-9 * size;
    if (Math.abs(size - y.len()) < eps && Math.abs(x.dot(y)) < eps * size && Math.abs(x.z) < eps && Math.abs(y.z) < eps) {
      const c = m.transformPoint(center), r = radius * size;
      if (full) { this.out.circles.push({ ...on, center: c, radius: r }); return; }
      const turned = Math.atan2(x.y, x.x) / DEG, mirrored = x.x * y.y - x.y * y.x < 0;
      const from = ((((mirrored ? turned - end : turned + start) % 360) + 360) % 360);
      this.out.arcs.push({ ...on, center: c, radius: r, startDeg: from, endDeg: from + end - start });
      return;
    }
    const n = Math.max(2, Math.ceil((end - start) / 360 * this.segments));
    const points = Array.from({ length: full ? n : n + 1 }, (_, i) => {
      const a = (start + (end - start) * i / n) * DEG;
      return m.transformPoint(new Vec3(center.x + radius * Math.cos(a), center.y + radius * Math.sin(a), center.z));
    });
    this.polyline(on, points, full);
  }

  private ellipse(e: Rec, on: DxfLook & { layer: string }, m: Mat4): void {
    const c = e.point(10), major = e.point(11), normal = normalOf(e), minor = normal.cross(major).mul(e.num(40, 1));
    const start = e.num(41, 0);
    let end = e.num(42, TURN);
    if (end <= start) end += TURN;
    const full = end - start >= TURN - 1e-6, n = Math.max(2, Math.ceil((end - start) / TURN * this.segments));
    this.polyline(on, Array.from({ length: full ? n : n + 1 }, (_, i) => {
      const t = start + (end - start) * i / n;
      return m.transformPoint(c.add(major.mul(Math.cos(t))).add(minor.mul(Math.sin(t))));
    }), full);
  }

  /** The vertices with the arcs between them (a bulge is the tangent of a quarter of the arc's angle) as straight pieces. */
  private bulges(v: { p: Vec3; bulge: number }[], closed: boolean): Vec3[] {
    const out: Vec3[] = [];
    v.forEach(({ p, bulge }, i) => {
      out.push(p);
      const next = v[(i + 1) % v.length].p;
      if (!bulge || (i === v.length - 1 && !closed)) return;
      const angle = 4 * Math.atan(bulge), dx = next.x - p.x, dy = next.y - p.y;
      if (Math.hypot(dx, dy) < 1e-12) return;
      const h = (1 / bulge - bulge) / 4;   // from the chord's middle to the centre, in chords
      const cx = (p.x + next.x) / 2 - dy * h, cy = (p.y + next.y) / 2 + dx * h;
      const n = Math.max(2, Math.ceil(Math.abs(angle) / TURN * this.segments));
      for (let k = 1; k < n; k++) {
        const a = angle * k / n, cos = Math.cos(a), sin = Math.sin(a), x = p.x - cx, y = p.y - cy;
        out.push(new Vec3(cx + x * cos - y * sin, cy + x * sin + y * cos, p.z));
      }
    });
    return out;
  }

  /** The POLYLINE of R12: a flat one, one in space, a mesh of M × N points, or a polyface mesh. */
  private oldPolyline(e: Rec, vertices: Rec[], on: DxfLook & { layer: string }, m: Mat4): void {
    const flags = e.num(70), world = (p: Vec3) => m.transformPoint(p);
    if (flags & 64) {
      const nodes: Vec3[] = [], faces: number[][] = [];
      for (const v of vertices) {
        if (v.num(70) & 64) nodes.push(world(v.point(10)));
        else faces.push([71, 72, 73, 74].map((c) => Math.abs(v.num(c))).filter((k) => k > 0).map((k) => k - 1));   // negative: an edge not drawn
      }
      this.solidMesh(on, nodes, faces);
    } else if (flags & 16) {
      const nodes = vertices.filter((v) => !(v.num(70) & 16)).map((v) => world(v.point(10)));
      // A smoothed mesh (group 75) draws its finer grid (73 × 74), not the control points.
      const smooth = e.num(75) !== 0, M = smooth ? e.num(73) : e.num(71), N = smooth ? e.num(74) : e.num(72), faces: number[][] = [];
      if (M * N !== nodes.length) { this.skip("polygon meshes with missing vertices"); return; }
      for (let i = 0; i < (flags & 1 ? M : M - 1); i++) for (let j = 0; j < (flags & 32 ? N : N - 1); j++) {
        const i1 = (i + 1) % M, j1 = (j + 1) % N;
        faces.push([i * N + j, i1 * N + j, i1 * N + j1, i * N + j1]);
      }
      this.solidMesh(on, nodes, faces);
    } else {
      const drawn = vertices.filter((v) => !(v.num(70) & 16));   // 16: a control point of a smoothed one
      const closed = (flags & 1) === 1;
      if (flags & 8) { this.polyline(on, drawn.map((v) => world(v.point(10))), closed); return; }
      const plane = m.multiply(planeOf(e)), z = e.num(30);
      this.polyline(on, this.bulges(drawn.map((v) => ({ p: new Vec3(v.num(10), v.num(20), z), bulge: v.num(42) })), closed).map((p) => plane.transformPoint(p)), closed);
    }
  }

  private spline(e: Rec, on: DxfLook & { layer: string }, m: Mat4): void {
    const degree = e.num(71, 3), knots = e.all(40), weights = e.all(41), closed = (e.num(70) & 1) === 1;
    const cps = e.points(10).map((q) => m.transformPoint(q.p));
    if (cps.length > degree && knots.length === cps.length + degree + 1) {
      const rational = weights.length === cps.length && weights.some((w) => w !== weights[0]);
      this.out.splines.push({ ...on, curve: new NurbsCurve(cps, degree, knots, rational ? weights : undefined), closed });
      return;
    }
    const through = e.points(11).map((q) => m.transformPoint(q.p));
    if (through.length < 2) { this.skip("SPLINE without control points"); return; }
    this.out.warnings.push("a SPLINE has only the points it passes through: read as a polyline through them");
    this.polyline(on, through, closed);
  }

  private mesh(e: Rec, on: DxfLook & { layer: string }, m: Mat4): void {
    // 92: how many vertices, then their points; 93: how long the face list is, then "count, corner, corner …" as 90s.
    const nodes: Vec3[] = [], list: number[] = [];
    let x = 0, y = 0, count = 0, left = 0;
    for (const [code, value] of e.tags()) {
      const v = Number(value);
      if (code === 92 && count === 0) count = v;
      else if (code === 93 && left === 0 && list.length === 0) left = v;
      else if (nodes.length < count && code === 10) x = v;
      else if (nodes.length < count && code === 20) y = v;
      else if (nodes.length < count && code === 30) nodes.push(m.transformPoint(new Vec3(x, y, v)));
      else if (code === 90 && left > 0) { list.push(v); left--; }
    }
    const faces: number[][] = [];
    for (let i = 0; i < list.length; i += list[i] + 1) faces.push(list.slice(i + 1, i + 1 + list[i]));
    if (e.num(91) > 0) this.out.warnings.push("a MESH is smoothed in the drawing: read as its unsmoothed cage");
    this.solidMesh(on, nodes, faces);
  }

  private solidMesh(on: DxfLook & { layer: string }, nodes: Vec3[], faces: number[][]): void {
    const good = faces.map(distinct).filter((f) => f.length >= 3 && f.every((i) => i < nodes.length));
    if (good.length < faces.length) this.skip("mesh faces without three corners");
    if (good.length) this.out.meshes.push({ ...on, mesh: Mesh.fromFaces(nodes, this.mirrored ? good.map((f) => f.reverse()) : good) });
  }

  private face(on: DxfLook & { layer: string }, corners: Vec3[]): void {
    const { layer, ...look } = on, key = JSON.stringify(on);
    let group = this.faces.get(key);
    if (!group) this.faces.set(key, (group = { layer, look, corners: [] }));
    group.corners.push(this.mirrored ? corners.reverse() : corners);
  }

  private text(e: Rec, on: DxfLook & { layer: string }, m: Mat4): void {
    const rich = e.type === "MTEXT";
    const raw = unescape(rich ? e.tags().filter(([c]) => c === 3 || c === 1).map(([, v]) => v).join("") : e.str(1));
    const text = rich ? plainText(raw) : raw.replace(/%%([cdp])/gi, (_, c: string) => ({ c: "⌀", d: "°", p: "±" })[c.toLowerCase()]!).replace(/%%[uo]/gi, "");
    if (!text.trim()) return;
    let align: DxfText["align"], valign: DxfText["valign"], plane = m, at: Vec3;
    let along = new Vec3(Math.cos(e.num(50) * DEG), Math.sin(e.num(50) * DEG), 0);
    if (rich) {
      const k = Math.min(9, Math.max(1, e.num(71, 1))) - 1;
      align = (["left", "center", "right"] as const)[k % 3];
      valign = (["top", "middle", "bottom"] as const)[Math.floor(k / 3)];
      at = e.point(10);
      if (e.has(11)) along = e.point(11);
    } else {
      plane = m.multiply(planeOf(e));
      const h = e.num(72), v = e.num(e.type === "ATTRIB" ? 74 : 73);
      align = h === 1 || h === 4 ? "center" : h === 2 ? "right" : "left";
      valign = h === 4 ? "middle" : (["baseline", "bottom", "middle", "top"] as const)[v] ?? "baseline";
      at = (h === 1 || h === 2 || h === 4 || v !== 0) && e.has(11) ? e.point(11) : e.point(10);   // justified text stands at its second point
    }
    const dir = plane.transformDirection(along), up = plane.transformDirection(new Vec3(0, 1, 0));
    this.out.texts.push({
      ...on, at: plane.transformPoint(at), text, height: e.num(40, 1) * up.len(), align, valign,
      rotationDeg: ((Math.atan2(dir.y, dir.x) / DEG) % 360 + 360) % 360,
    });
  }
}

// ── Helpers ─────────────────────────────────────────────────────────────────────

const inColour = (c: number) => c >= 1 && c <= 255;
const hex = (v: number) => "#" + (v & 0xffffff).toString(16).padStart(6, "0");
const unescape = (s: string) => s.replace(/\\U\+([0-9a-f]{4})/gi, (_, h: string) => String.fromCharCode(parseInt(h, 16)));

function mirrors(m: Mat4): boolean {
  const [x, y, z] = [new Vec3(1, 0, 0), new Vec3(0, 1, 0), new Vec3(0, 0, 1)].map((v) => m.transformDirection(v));
  return x.cross(y).dot(z) < 0;
}

function normalOf(e: Rec): Vec3 {
  const n = e.has(210) ? new Vec3(e.num(210), e.num(220), e.num(230)) : new Vec3(0, 0, 1);
  return n.len() > 1e-12 ? n.normalize() : new Vec3(0, 0, 1);
}

/** The plane a flat entity is drawn in, from its normal alone (DXF's "arbitrary axis"). */
function planeOf(e: Rec): Mat4 {
  const n = normalOf(e);
  if (n.x === 0 && n.y === 0 && n.z > 0) return Mat4.identity();
  const x = (Math.abs(n.x) < 1 / 64 && Math.abs(n.y) < 1 / 64 ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1)).cross(n).normalize(), y = n.cross(x);
  return new Mat4(Float64Array.from([x.x, x.y, x.z, 0, y.x, y.y, y.z, 0, n.x, n.y, n.z, 0, 0, 0, 0, 1]));
}

/** MTEXT without its formatting: `\P` is a new line, `\S1^2;` a stack, `{\fArial|b1;…}` a font. */
function plainText(s: string): string {
  return s.replace(/\\\\/g, "\u0001").replace(/\\\{/g, "\u0002").replace(/\\\}/g, "\u0003")
    .replace(/\\P/g, "\n").replace(/\\~/g, " ")
    .replace(/\\S([^;]*);/g, (_, t: string) => t.replace(/[\^#]\s*/, "/"))
    .replace(/\\[ACFHQTWpfc][^;\\]*;/g, "").replace(/\\[LlOoKkN]/g, "").replace(/[{}]/g, "")
    .replace(/%%([cdp])/gi, (_, c: string) => ({ c: "⌀", d: "°", p: "±" })[c.toLowerCase()]!)
    .replace(/\u0001/g, "\\").replace(/\u0002/g, "{").replace(/\u0003/g, "}");
}

/** A face's corners without repeats (a triangle is written as four corners, two of them the same). */
const distinct = (f: number[]) => f.filter((v, i) => f.indexOf(v) === i);

/** Loose faces → one mesh, their corners joined where they meet. */
function weld(faces: Vec3[][]): Mesh {
  const ids = new Map<string, number>(), nodes: Vec3[] = [];
  const id = (p: Vec3) => {
    const key = `${p.x.toFixed(9)},${p.y.toFixed(9)},${p.z.toFixed(9)}`;
    let i = ids.get(key);
    if (i === undefined) ids.set(key, (i = nodes.push(p) - 1));
    return i;
  };
  return Mesh.fromFaces(nodes, faces.map((f) => distinct(f.map(id))).filter((f) => f.length >= 3));
}
