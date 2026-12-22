/**
 * Slicing: a form, given as a mesh, cut into the layers a printer lays, and those layers turned
 * into the path the nozzle travels.
 *
 *   const layers = sliceMesh(form, { layerHeight: 0.02 });       // the outlines, layer by layer
 *   const beads = printSlices(layers, { inset: 0.016 });           // the nozzle's path, as beads
 *   const mesh = beadMesh(beads[0], { width: 0.032, height: 0.02 });
 *
 * Each layer is cut at the height of its bead's centre, half a layer above the one below, as
 * `printSpiral` lays them. Z is up, as on a printer: turn a Y-up mesh first
 * (`MeshTransform.swapAxes`). Metres.
 */
import { Vec2 } from "../../kernel/math/vectors";
import { Mesh } from "../../kernel/geometry/mesh/Mesh";
import { Polygon2D } from "../../kernel/geometry/Polygon2D";
import { PolygonBool, type MultiPoly2 } from "../../kernel/geometry/PolygonBool";
import { positive } from "./PrintPath";

/** One outline a layer cuts through a form: its points at the layer's height, x, y, z each. */
export interface SliceLoop {
  /** The points as a flat array, x, y, z each. A closed outline does not repeat its first point. */
  points: Float64Array;
  /**
   * true: the outline closes on itself, as every outline of a closed form does. Round material it
   * runs counter-clockwise seen from above, round a hole clockwise, when the mesh's faces face out.
   * false: it ends where the mesh ends (an open surface, such as a single wall).
   */
  closed: boolean;
}

/** A layer of a sliced form: the height of its bead's centre and the outlines cut there. */
export interface SliceLayer {
  /** The height the layer is cut at: its bead's centre. */
  z: number;
  /** The outlines, closed or open, in no particular order. */
  loops: SliceLoop[];
}

/** How `printSlices` turns layers into a path: spiral or layer by layer, the bead inside the form, where it starts. */
export interface PrintSlicesOptions {
  /**
   * One bead that climbs a layer each turn ("vase mode"), as `printSpiral` makes. It needs one
   * closed outline in every layer. Default: a spiral where that holds, else layer by layer;
   * true insists on it (and throws where it can't), false prints layer by layer.
   */
  spiral?: boolean;
  /**
   * How far the bead's centre lies inside a closed outline, metres: half the bead's width puts
   * the outside of the print on the form's surface. Default 0: the bead's centre on the surface,
   * as for a form drawn as the wall's middle. Open outlines are not moved. Where the material is
   * thinner than twice the inset no bead fits, and it is left out, as slicers do.
   */
  inset?: number;
  /** Where in plan the nozzle comes from, [x, y]: the print starts at the nearest point. Default: behind the form (largest y). */
  start?: [number, number];
  /**
   * The longest step in plan the bead runs on over, from one outline to the next, metres: a longer
   * move is a travel, and starts a new bead. Default: twice the layer height.
   */
  join?: number;
}

/** Points closer than this part of the form's size are one point. */
const SAME = 1e-9;

/**
 * Cuts a mesh into layers: the outlines at the centre of each bead, a layer height apart, from
 * the bottom of the form up. Vertices at the same place are taken as one, so a mesh whose
 * triangles don't share their corners (a box from `MeshFactory`, an STL) slices whole.
 */
export function sliceMesh(mesh: Mesh, opts: { layerHeight: number }): SliceLayer[] {
  const h = opts.layerHeight;
  positive(h, "layerHeight", "sliceMesh");
  const pos = mesh.positions, idx = mesh.indices;
  if (idx.length === 0) return [];

  // the form's extent, over the vertices its triangles use
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i] * 3, x = pos[v], y = pos[v + 1], z = pos[v + 2];
    if (x < x0) x0 = x; if (x > x1) x1 = x;
    if (y < y0) y0 = y; if (y > y1) y1 = y;
    if (z < z0) z0 = z; if (z > z1) z1 = z;
  }
  const size = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
  if (!Number.isFinite(size)) throw new Error(`sliceMesh: the mesh has a position that is not a number`);

  // one id for the vertices at one place
  const q = size * SAME || 1e-12;
  const same = new Int32Array(pos.length / 3).fill(-1);
  const at = new Map<string, number>();
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i];
    if (same[v] >= 0) continue;
    const key = `${Math.round(pos[v * 3] / q)},${Math.round(pos[v * 3 + 1] / q)},${Math.round(pos[v * 3 + 2] / q)}`;
    let first = at.get(key);
    if (first === undefined) { first = v; at.set(key, v); }
    same[v] = first;
  }

  // the layers: each cut at its bead's centre, while that is inside the form
  const count = Math.max(1, Math.ceil((z1 - z0) / h - 0.5));
  const zs = new Float64Array(count);
  for (let k = 0; k < count; k++) zs[k] = Math.min(z0 + (k + 0.5) * h, (z0 + z1) / 2 + (k - (count - 1) / 2) * h);

  // Each triangle a layer crosses gives one segment. A vertex at or above the cut counts as
  // above, so every crossing lies on an edge with one end below and one above, and the two
  // triangles on that edge name the same crossing: the segments join by edge, exactly.
  const nv = pos.length / 3;
  const segs: number[][] = Array.from({ length: count }, () => []);   // per segment: from edge, to edge, x, y of the from point, x, y of the to point
  const cross = (a: number, b: number, z: number, out: number[]) => {
    if (a > b) { const t = a; a = b; b = t; }
    const za = pos[a * 3 + 2], t = (z - za) / (pos[b * 3 + 2] - za);
    out.push(pos[a * 3] + t * (pos[b * 3] - pos[a * 3]), pos[a * 3 + 1] + t * (pos[b * 3 + 1] - pos[a * 3 + 1]));
    return a * nv + b;
  };
  const point: number[] = [];
  for (let f = 0; f < idx.length; f += 3) {
    const a = same[idx[f]], b = same[idx[f + 1]], c = same[idx[f + 2]];
    if (a === b || b === c || c === a) continue;
    const za = pos[a * 3 + 2], zb = pos[b * 3 + 2], zc = pos[c * 3 + 2];
    const lo = Math.min(za, zb, zc), hi = Math.max(za, zb, zc);
    const kFrom = Math.max(0, Math.floor((lo - z0) / h - 0.5)), kTo = Math.min(count - 1, Math.floor((hi - z0) / h - 0.5) + 1);
    for (let k = kFrom; k <= kTo; k++) {
      const z = zs[k], A = za >= z, B = zb >= z, C = zc >= z;
      if (A === B && B === C) continue;
      // the vertex alone on its side, and the two after it, in the triangle's order
      const [i, j, l, alone] = A !== B && A !== C ? [a, b, c, A] : B !== A && B !== C ? [b, c, a, B] : [c, a, b, C];
      point.length = 0;
      const e1 = cross(i, j, z, point), e2 = cross(l, i, z, point);
      // seen from above, the segment runs with the material on its left (the face's outside on its right)
      if (alone) segs[k].push(e1, e2, point[0], point[1], point[2], point[3]);
      else segs[k].push(e2, e1, point[2], point[3], point[0], point[1]);
    }
  }

  return Array.from(zs, (z, k) => ({ z, loops: joinSegments(segs[k], z, q * 100) }));
}

/** Joins a layer's segments into outlines: closed where they come round, open where they stop. */
function joinSegments(s: number[], z: number, close: number): SliceLoop[] {
  const n = s.length / 6;
  const byFrom = new Map<number, number>(), byTo = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    if (!byFrom.has(s[i * 6])) byFrom.set(s[i * 6], i);
    if (!byTo.has(s[i * 6 + 1])) byTo.set(s[i * 6 + 1], i);
  }
  const used = new Uint8Array(n), back = new Int32Array(n).fill(-1);
  const loops: SliceLoop[] = [];
  for (let s0 = 0; s0 < n; s0++) {
    if (used[s0]) continue;
    // back to where this outline starts, or once round it
    let first = s0;
    back[s0] = s0;
    for (;;) {
      const p = byTo.get(s[first * 6]);
      if (p === undefined || used[p] || back[p] === s0) break;
      back[p] = s0;
      first = p;
    }
    const xy: number[] = [];
    let seg = first, closed = false;
    for (;;) {
      used[seg] = 1;
      xy.push(s[seg * 6 + 2], s[seg * 6 + 3]);
      const next = byFrom.get(s[seg * 6 + 1]);
      if (next === first) { closed = true; break; }
      if (next === undefined || used[next]) { xy.push(s[seg * 6 + 4], s[seg * 6 + 5]); break; }
      seg = next;
    }
    // a cut through a vertex gives the same point twice: keep it once
    const out: number[] = [];
    for (let i = 0; i < xy.length; i += 2) {
      const m = out.length;
      if (m && Math.abs(xy[i] - out[m - 3]) <= close && Math.abs(xy[i + 1] - out[m - 2]) <= close) continue;
      out.push(xy[i], xy[i + 1], z);
    }
    if (closed && out.length > 3 && Math.abs(out[0] - out[out.length - 3]) <= close && Math.abs(out[1] - out[out.length - 2]) <= close) out.length -= 3;
    const points = withoutStraight(out, closed);
    if (points.length >= (closed ? 9 : 6)) loops.push({ points: Float64Array.from(points), closed });
  }
  return loops;
}

/** An outline less the points it runs straight on through (a cut across a flat quad's diagonal gives one). */
function withoutStraight(p: number[], closed: boolean): number[] {
  const n = p.length / 3, out: number[] = [];
  for (let i = 0; i < n; i++) {
    if (closed || (i > 0 && i < n - 1)) {
      const a = ((i - 1 + n) % n) * 3, b = i * 3, c = ((i + 1) % n) * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], vx = p[c] - p[b], vy = p[c + 1] - p[b + 1];
      if (Math.abs(ux * vy - uy * vx) <= 1e-9 * Math.hypot(ux, uy) * Math.hypot(vx, vy) && ux * vx + uy * vy > 0) continue;
    }
    out.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
  }
  return out;
}

/**
 * The nozzle's path through a sliced form, as beads: each a path it prints without stopping
 * (x, y, z per point), for `beadMesh` and `printStats`; between two it travels without printing.
 * Layer by layer, from the bottom up, it prints the nearest outline next, starting at its point
 * nearest the nozzle: a closed outline all the way round and back to that point (the seam), an
 * open one end to end, so a single wall is printed back and forth.
 */
export function printSlices(layers: readonly SliceLayer[], opts: PrintSlicesOptions = {}): Float64Array[] {
  const inset = opts.inset ?? 0;
  if (!(inset >= 0) || !Number.isFinite(inset)) throw new Error(`printSlices: inset must be 0 or more, got ${inset}`);
  const rings: Outline[][] = layers.map((layer) => outlines(layer, inset));
  const full = rings.filter((r) => r.length > 0);
  if (full.length === 0) return [];

  // the layer height, from the layers themselves
  let step = Infinity;
  for (let k = 1; k < layers.length; k++) step = Math.min(step, Math.abs(layers[k].z - layers[k - 1].z));
  if (!Number.isFinite(step) || step === 0) step = 0;
  const join = opts.join ?? 2 * step;

  // the nozzle comes from behind the form
  let px = 0, py = -Infinity;
  if (opts.start) [px, py] = opts.start;
  else {
    let xa = Infinity, xb = -Infinity;
    for (const o of full[0]) for (let i = 0; i < o.xy.length; i += 2) { xa = Math.min(xa, o.xy[i]); xb = Math.max(xb, o.xy[i]); py = Math.max(py, o.xy[i + 1]); }
    px = (xa + xb) / 2;
    py += 1e3 * Math.max(step, 1e-3);
  }

  const canSpiral = layers.length > 1 && full.length === layers.length && rings.every((r) => r.length === 1 && r[0].closed);
  if (opts.spiral === true && !canSpiral) {
    if (layers.length < 2) throw new Error(`printSlices: a spiral climbs from layer to layer, and there is ${layers.length} layer. spiral: false prints it`);
    const k = rings.findIndex((r) => r.length !== 1 || !r[0].closed);
    const r = rings[k];
    throw new Error(`printSlices: a spiral needs one closed outline in every layer; layer ${k} has ${r.length === 1 ? "an open one" : r.length}. spiral: false prints it layer by layer`);
  }
  if (canSpiral && opts.spiral !== false) {
    const order = rings.map((r) => r[0]);
    const seams: number[] = [];
    for (const o of order) { const s = nearestVertex(o.xy, px, py); seams.push(s); px = o.xy[s * 2]; py = o.xy[s * 2 + 1]; }
    return [spiralPath(order, seams, layers.map((l) => l.z))];
  }

  // layer by layer: the nearest outline next
  const beads: number[][] = [];
  let bead: number[] = [];
  const moveTo = (x: number, y: number) => {
    if (bead.length && Math.hypot(x - px, y - py) > join) { beads.push(bead); bead = []; }
  };
  layers.forEach((layer, k) => {
    const left = rings[k].slice();
    while (left.length) {
      let best = 0, bestAt = 0, bestD = Infinity, reverse = false;
      left.forEach((o, i) => {
        if (o.closed) {
          const v = nearestVertex(o.xy, px, py), d = Math.hypot(o.xy[v * 2] - px, o.xy[v * 2 + 1] - py);
          if (d < bestD) { bestD = d; best = i; bestAt = v; reverse = false; }
        } else {
          const m = o.xy.length / 2 - 1;
          const d0 = Math.hypot(o.xy[0] - px, o.xy[1] - py), d1 = Math.hypot(o.xy[m * 2] - px, o.xy[m * 2 + 1] - py);
          if (Math.min(d0, d1) < bestD) { bestD = Math.min(d0, d1); best = i; bestAt = 0; reverse = d1 < d0; }
        }
      });
      const o = left.splice(best, 1)[0], m = o.xy.length / 2;
      const order = o.closed
        ? Array.from({ length: m + 1 }, (_, i) => (bestAt + i) % m)
        : Array.from({ length: m }, (_, i) => (reverse ? m - 1 - i : i));
      moveTo(o.xy[order[0] * 2], o.xy[order[0] * 2 + 1]);
      for (const i of order) { px = o.xy[i * 2]; py = o.xy[i * 2 + 1]; bead.push(px, py, layer.z); }
    }
  });
  if (bead.length) beads.push(bead);
  return beads.filter((b) => b.length >= 6).map((b) => Float64Array.from(b));
}

interface Outline { xy: number[]; closed: boolean }

/** A layer's outlines in plan, closed ones moved `inset` into the material. */
function outlines(layer: SliceLayer, inset: number): Outline[] {
  const plan = layer.loops.map((l) => {
    const xy: number[] = [];
    for (let i = 0; i < l.points.length; i += 3) xy.push(l.points[i], l.points[i + 1]);
    return { xy, closed: l.closed };
  });
  if (inset === 0) return plan;
  const open = plan.filter((o) => !o.closed), closed = plan.filter((o) => o.closed);
  if (closed.length === 0) return open;

  // PolygonBool snaps to a 0.001 grid (made for millimetres): scaled, that grid is a
  // ten-millionth of the layer's size
  let lo = Infinity, hi = -Infinity;
  for (const o of closed) for (const v of o.xy) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const s = 1e4 / Math.max(hi - lo, 1e-12), d = inset * s;
  const rings = closed.map((o) => Array.from({ length: o.xy.length / 2 }, (_, i) => new Vec2(o.xy[i * 2] * s, o.xy[i * 2 + 1] * s)));

  // how many others each outline lies in: in an odd number, it is a hole's
  const depth = rings.map((r, i) => rings.reduce((n, other, j) => n + (j !== i && Polygon2D.pointInPolygon(r[0], other) ? 1 : 0), 0));
  // the material, moved in: each outer outline shrunk, less the holes in it grown. Where it
  // is thinner than twice the inset, nothing is left: no bead fits there.
  const pieces: MultiPoly2[] = [];
  rings.forEach((r, i) => {
    if (depth[i] % 2) return;
    const shrunk = Polygon2D.offset(r, -d);
    if (shrunk.length < 3) return;
    const holes = rings
      .filter((h, j) => depth[j] === depth[i] + 1 && Polygon2D.pointInPolygon(h[0], r))
      .map((h) => PolygonBool.fromRing(Polygon2D.offset(h, d)));
    pieces.push(PolygonBool.difference(PolygonBool.fromRing(shrunk), ...holes));
  });
  const moved = PolygonBool.rings(PolygonBool.union(...pieces));
  return [...open, ...moved.map((r) => ({ xy: r.flatMap((p) => [p.x / s, p.y / s]), closed: true }))];
}

function nearestVertex(xy: number[], x: number, y: number): number {
  let best = 0, bestD = Infinity;
  for (let i = 0; i < xy.length; i += 2) {
    const d = (xy[i] - x) ** 2 + (xy[i + 1] - y) ** 2;
    if (d < bestD) { bestD = d; best = i / 2; }
  }
  return best;
}

/**
 * One bead through closed outlines, one per layer: a level turn round the first, then a turn
 * per layer that climbs to the next and eases from its outline to the next one's, then a level
 * turn round the last, as `printSpiral` lays it.
 */
function spiralPath(rings: Outline[], seams: number[], zs: number[]): Float64Array {
  // each outline from its seam, with where each point is round it (0 to 1, by length)
  const turns = rings.map((o, k) => {
    const m = o.xy.length / 2, xs: number[] = [], ys: number[] = [], ts: number[] = [0];
    for (let i = 0; i <= m; i++) { const v = (seams[k] + i) % m; xs.push(o.xy[v * 2]); ys.push(o.xy[v * 2 + 1]); }
    for (let i = 1; i <= m; i++) ts.push(ts[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
    const length = ts[m] || 1;
    return { xs, ys, ts: ts.map((t) => t / length) };
  });
  const at = (r: (typeof turns)[number], t: number): [number, number] => {
    let lo = 0, hi = r.ts.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (r.ts[mid] <= t) lo = mid; else hi = mid; }
    const span = r.ts[hi] - r.ts[lo], u = span > 0 ? (t - r.ts[lo]) / span : 0;
    return [r.xs[lo] + u * (r.xs[hi] - r.xs[lo]), r.ys[lo] + u * (r.ys[hi] - r.ys[lo])];
  };
  const out: number[] = [];
  const level = (k: number) => { const r = turns[k]; for (let i = 0; i < r.xs.length - 1; i++) out.push(r.xs[i], r.ys[i], zs[k]); };
  level(0);
  for (let k = 0; k + 1 < turns.length; k++) {
    // every point of both outlines, so the corners of each are kept
    const a = turns[k], b = turns[k + 1];
    const ts = [...a.ts.slice(0, -1), ...b.ts.slice(0, -1)].sort((x, y) => x - y).filter((t, i, all) => i === 0 || t - all[i - 1] > 1e-9);
    for (const t of ts) {
      const [ax, ay] = at(a, t), [bx, by] = at(b, t);
      out.push(ax + t * (bx - ax), ay + t * (by - ay), zs[k] + t * (zs[k + 1] - zs[k]));
    }
  }
  const last = turns.length - 1;
  level(last);
  out.push(turns[last].xs[0], turns[last].ys[0], zs[last]);
  return Float64Array.from(out);
}
