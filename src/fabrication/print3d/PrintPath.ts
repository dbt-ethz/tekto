/**
 * 3D printing by extrusion: the path the nozzle travels, and the bead it leaves behind, as a mesh.
 *
 * A print is not a surface with a stripe pattern on it: it is one long bead of material, laid
 * layer on layer. Modelling it that way gives what a texture cannot: the scalloped outline, the
 * seam where a layer starts, a path that wanders, and the numbers a print is judged by (metres
 * of bead, kilograms, hours).
 *
 *   const path = printSpiral({ outline: (t) => [Math.cos(t * 2 * Math.PI), Math.sin(t * 2 * Math.PI)], height: 1, layerHeight: 0.02 });
 *   const mesh = beadMesh(path, { width: 0.03, height: 0.02 });
 *   const { length, mass } = printStats(path, { width: 0.03, height: 0.02, density: 1270 });
 *
 * A path is the bead's centreline, in the order it is printed: half a layer above what the bead
 * lies on. Metres; the nozzle points down the `up` axis (Z by default, as in CAD and on a printer).
 */
import { Vec3 } from "../../kernel/math/vectors";
import { Mesh } from "../../kernel/geometry/mesh/Mesh";

/** A print path: the bead's centreline as x, y, z per point (a flat array), or as points. */
export type PrintPath = ArrayLike<number> | readonly Vec3[];

/** What `printSpiral` needs: the outline to go round, the height, the layer height, and spiral or layer by layer. */
export interface PrintSpiralOptions {
  /**
   * The object's outline: where the bead's centre is at `t` (0 to 1, once round) and height `z`,
   * as [x, y]. Must close on itself: the same point at t = 0 and t = 1.
   */
  outline: (t: number, z: number) => [number, number];
  /** The object's height, metres. It is printed in whole layers: `height` rounds to them. */
  height: number;
  /** The height of one layer, metres. */
  layerHeight: number;
  /** Points per turn. Default 96. */
  segments?: number;
  /**
   * true (default): one bead that climbs a layer per turn, with a level first and last turn
   * ("vase mode"): no seam. false: one closed ring per layer and a step up between two, all at
   * t = 0: the seam.
   */
  spiral?: boolean;
}

/** How `beadMesh` draws a bead: its width and height, the points round its section, ends, up axis and colour. */
export interface BeadOptions {
  /** The bead's width, metres: one number, or a width for each point of the path. */
  width: number | ((index: number) => number);
  /** The bead's height: the layer height, metres. */
  height: number;
  /**
   * Points round the bead's section: 6, 10, 14 … (default 10). The section is flat where the
   * bead lies on the layer below and under the one above, and round at its sides: two flat
   * edges, and the same number of edges in each quarter round (1, 2, 3 …), so the section has
   * a point at its top, its bottom and its widest.
   */
  sides?: number;
  /** The path is a loop: its last point joins its first. Default false. */
  closed?: boolean;
  /** Close the bead's two ends (an open path). Default true. */
  caps?: boolean;
  /** The axis the nozzle points down, and layers are stacked along. Default [0, 0, 1]. */
  up?: [number, number, number];
  /**
   * A colour for each point of the path, as [r, g, b] in 0..1: by its index and by the metres
   * of bead printed before it (a colour that changes along the print, as the material does).
   */
  color?: (index: number, length: number) => [number, number, number];
}

/** What `printStats` reports of a path: metres of bead and volume, and with a density and a speed, mass and time. */
export interface PrintStats {
  /** Metres of bead. */
  length: number;
  /** Cubic metres of material. */
  volume: number;
  /** Kilograms, with a `density`. */
  mass?: number;
  /** Seconds of printing, with a `speed`. */
  time?: number;
}

/** How far a corner's outside may reach, in bead half-widths: a sharper corner is cut short. */
const MITER_MAX = 2.5;

function flat(path: PrintPath, fn: string): ArrayLike<number> {
  if (path.length === 0 || typeof (path as ArrayLike<unknown>)[0] === "number") {
    if (path.length % 3 !== 0) throw new Error(`${fn}: a flat path is x, y, z per point; got ${path.length} numbers`);
    return path as ArrayLike<number>;
  }
  const points = path as readonly Vec3[], out = new Float64Array(points.length * 3);
  for (let i = 0; i < points.length; i++) { out[i * 3] = points[i].x; out[i * 3 + 1] = points[i].y; out[i * 3 + 2] = points[i].z; }
  return out;
}

/** Throws, naming the call and the value, unless `value` is a finite number above 0 (shared with Slicer.ts). */
export function positive(value: number, name: string, fn: string): void {
  if (!(value > 0) || !Number.isFinite(value)) throw new Error(`${fn}: ${name} must be a number above 0, got ${value}`);
}

/**
 * The path of an object printed as one wall: round its outline, a layer higher each turn.
 * Returns the bead's centreline as a flat array (x, y, z per point), for `beadMesh`.
 */
export function printSpiral(opts: PrintSpiralOptions): Float64Array {
  const { outline, height, layerHeight } = opts;
  positive(height, "height", "printSpiral");
  positive(layerHeight, "layerHeight", "printSpiral");
  const segments = Math.max(3, Math.floor(opts.segments ?? 96));
  const layers = Math.max(1, Math.round(height / layerHeight));
  const out: number[] = [];
  const put = (t: number, z: number) => { const [x, y] = outline(t, z); out.push(x, y, z); };

  if (opts.spiral === false) {
    // closed rings; the step up to the next one is the seam
    for (let k = 0; k < layers; k++) {
      const z = (k + 0.5) * layerHeight;
      for (let i = 0; i <= segments; i++) put(i / segments, z);
    }
    return Float64Array.from(out);
  }
  // one turn level on the bed, then a layer up per turn, then one turn level at the top
  const turns = layers + 1;
  for (let i = 0; i <= turns * segments; i++) {
    const u = i / segments;                                            // turns printed so far
    const z = (0.5 + Math.min(Math.max(u - 1, 0), layers - 1)) * layerHeight;
    put(u - Math.floor(u), z);
  }
  return Float64Array.from(out);
}

/**
 * The bead a nozzle leaves along a path, as a mesh: flat where layers touch, round at the
 * sides, mitred at corners. Vertices are ring by ring along the path (`sides` to a ring), so
 * vertex `i * sides + k` belongs to path point `i`.
 */
export function beadMesh(path: PrintPath, opts: BeadOptions): Mesh {
  const p = flat(path, "beadMesh"), n = p.length / 3;
  if (n < 2) throw new Error(`beadMesh: a path needs 2 points or more, got ${n}`);
  positive(opts.height, "height", "beadMesh");
  const sides = opts.sides ?? 10;
  if (!(sides >= 6) || (sides - 2) % 4 !== 0) throw new Error(`beadMesh: sides must be 6, 10, 14 … (two flat edges, and as many edges in each quarter round), got ${opts.sides}`);
  const closed = !!opts.closed, caps = !closed && (opts.caps ?? true);
  const upIn = opts.up ?? [0, 0, 1], upLen = Math.hypot(upIn[0], upIn[1], upIn[2]);
  positive(upLen, "up's length", "beadMesh");
  const ux = upIn[0] / upLen, uy = upIn[1] / upLen, uz = upIn[2] / upLen;
  const widthAt = typeof opts.width === "function" ? opts.width : () => opts.width as number;
  const half = opts.height / 2;

  // the section, for a bead of half-width 1: each point as (how far along the flat, cos, sin)
  // so that its place is side * (flat * a + r * cos) + up * (half * sin), a = the flat's half length
  const arc = sides / 2 - 1;                                           // segments in each round side
  const section: [number, number, number][] = [];
  for (let k = 0; k <= arc; k++) { const a = -Math.PI / 2 + (k / arc) * Math.PI; section.push([1, Math.cos(a), Math.sin(a)]); }
  for (let k = 0; k <= arc; k++) { const a = Math.PI / 2 + (k / arc) * Math.PI; section.push([-1, Math.cos(a), Math.sin(a)]); }

  const positions = new Float64Array(n * sides * 3), normals = new Float32Array(n * sides * 3);
  const colors = opts.color ? new Float32Array(n * sides * 4) : undefined;
  const at = (i: number) => (closed ? ((i % n) + n) % n : Math.min(n - 1, Math.max(0, i))) * 3;

  let sx = 0, sy = 0, sz = 0, haveSide = false;                        // the last side vector, kept through a vertical move
  let printed = 0;
  for (let i = 0; i < n; i++) {
    const a = at(i - 1), b = i * 3, c = at(i + 1);
    if (i > 0) printed += Math.hypot(p[b] - p[b - 3], p[b + 1] - p[b - 2], p[b + 2] - p[b - 1]);
    // the directions in and out of this point, in plan (across `up`), and the turn between them
    let ix = p[b] - p[a], iy = p[b + 1] - p[a + 1], iz = p[b + 2] - p[a + 2];
    let ox = p[c] - p[b], oy = p[c + 1] - p[b + 1], oz = p[c + 2] - p[b + 2];
    let d = ix * ux + iy * uy + iz * uz; ix -= d * ux; iy -= d * uy; iz -= d * uz;
    d = ox * ux + oy * uy + oz * uz; ox -= d * ux; oy -= d * uy; oz -= d * uz;
    const il = Math.hypot(ix, iy, iz), ol = Math.hypot(ox, oy, oz);
    if (il > 1e-9) { ix /= il; iy /= il; iz /= il; }
    if (ol > 1e-9) { ox /= ol; oy /= ol; oz /= ol; }
    if (il <= 1e-9) { ix = ox; iy = oy; iz = oz; }
    if (ol <= 1e-9) { ox = ix; oy = iy; oz = iz; }
    let tx = ix + ox, ty = iy + oy, tz = iz + oz;
    const tl = Math.hypot(tx, ty, tz);
    let miter = 1;
    if (tl > 1e-9) {
      tx /= tl; ty /= tl; tz /= tl;
      // side = travel × up, to the right of the travel seen from above
      sx = ty * uz - tz * uy; sy = tz * ux - tx * uz; sz = tx * uy - ty * ux;
      haveSide = true;
      miter = Math.min(MITER_MAX, 1 / Math.max(1e-6, tl / 2));        // tl / 2 = cos of half the turn
    } else if (!haveSide) {
      // a path that starts straight up: any direction across `up` will do
      const ax = Math.abs(ux) < 0.9 ? 1 : 0, ay = ax ? 0 : 1;
      sx = ay * uz; sy = -ax * uz; sz = ax * uy - ay * ux;
      const sl = Math.hypot(sx, sy, sz); sx /= sl; sy /= sl; sz /= sl;
      haveSide = true;
    }
    const width = widthAt(i);
    positive(width, `width at point ${i}`, "beadMesh");
    // a bead wider than tall is flat in the middle; a narrower one is an ellipse
    const r = Math.min(width / 2, half), flatHalf = Math.max(0, width / 2 - half);
    const col = opts.color?.(i, printed);
    for (let k = 0; k < sides; k++) {
      const [side, cos, sin] = section[k];
      const across = (side * flatHalf + r * cos) * miter, v = (i * sides + k) * 3;
      positions[v] = p[b] + sx * across + ux * half * sin;
      positions[v + 1] = p[b + 1] + sy * across + uy * half * sin;
      positions[v + 2] = p[b + 2] + sz * across + uz * half * sin;
      // the section's own normal: an ellipse's when the bead is narrower than tall
      let nc = cos * half, ns = sin * r;
      const nl = Math.hypot(nc, ns) || 1; nc /= nl; ns /= nl;
      normals[v] = sx * nc + ux * ns; normals[v + 1] = sy * nc + uy * ns; normals[v + 2] = sz * nc + uz * ns;
      if (colors && col) colors.set([col[0], col[1], col[2], 1], (i * sides + k) * 4);
    }
  }

  const rings = closed ? n : n - 1;
  const indices = new Uint32Array(rings * sides * 6 + (caps ? 2 * (sides - 2) * 3 : 0));
  let w = 0;
  for (let i = 0; i < rings; i++) {
    const r0 = i * sides, r1 = ((i + 1) % n) * sides;
    for (let k = 0; k < sides; k++) {
      const k1 = (k + 1) % sides;
      indices[w++] = r0 + k; indices[w++] = r1 + k1; indices[w++] = r0 + k1;
      indices[w++] = r0 + k; indices[w++] = r1 + k; indices[w++] = r1 + k1;
    }
  }
  if (caps) {
    // the two ends, closed over the end rings' own vertices: the bead is one solid
    const last = (n - 1) * sides;
    for (let k = 1; k < sides - 1; k++) {
      indices[w++] = 0; indices[w++] = k; indices[w++] = k + 1;
      indices[w++] = last; indices[w++] = last + k + 1; indices[w++] = last + k;
    }
  }
  return new Mesh(positions, indices, normals, undefined, colors);
}

/**
 * What a print path costs: metres of bead and cubic metres of material, and with a `density`
 * (kg/m³; PETG is about 1270) its mass, with a `speed` (metres of bead a second) its time.
 */
export function printStats(path: PrintPath, opts: { width: number; height: number; closed?: boolean; density?: number; speed?: number }): PrintStats {
  const p = flat(path, "printStats"), n = p.length / 3;
  positive(opts.width, "width", "printStats");
  positive(opts.height, "height", "printStats");
  let length = 0;
  for (let i = 1; i < n; i++) length += Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2], p[i * 3 + 2] - p[i * 3 - 1]);
  if (opts.closed && n > 1) length += Math.hypot(p[0] - p[n * 3 - 3], p[1] - p[n * 3 - 2], p[2] - p[n * 3 - 1]);
  // the section's area: a rectangle between two half discs, or an ellipse when narrower than tall
  const { width, height } = opts;
  const area = width >= height ? (width - height) * height + Math.PI * (height / 2) ** 2 : Math.PI * (width / 2) * (height / 2);
  const volume = length * area;
  const stats: PrintStats = { length, volume };
  if (opts.density !== undefined) { positive(opts.density, "density", "printStats"); stats.mass = volume * opts.density; }
  if (opts.speed !== undefined) { positive(opts.speed, "speed", "printStats"); stats.time = length / opts.speed; }
  return stats;
}
