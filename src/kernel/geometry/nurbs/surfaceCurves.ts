/**
 * The curves in which a NURBS surface meets a plane or another surface. Internal to
 * `NurbsIntersect`, which documents the results.
 *
 * Two steps. The surfaces are cut into pieces until those that may meet are small and nearly
 * flat, and each gives one point of the intersection, so that no branch goes unnoticed, however
 * small. Then a branch is walked from such a point: a step along the common tangent, and back onto
 * both surfaces. Steps land on the lines between patches, where a surface may have a crease, and
 * on its edges.
 */

import { Vec2, Vec3 } from "../../math/vectors";
import type { Plane } from "../Plane";
import type { NurbsSurface } from "../surfaces";
import { SurfaceEval, boxOf, extent, halve, sizeOf, surfacePieces, thickness, type Piece } from "./bezier";
import { closestOnSurface } from "./closest";
import { solve } from "./solve";

export interface Walked { points: Vec3[]; uv: Vec2[][]; closed: boolean }
export interface Touch { point: Vec3; uv: Vec2[] }

const TOUCH = 1e-4;      // sine of the angle below which the surfaces touch rather than cross
const SPOT = 1e-4;       // where branches come this near (as a share of the size), they are taken to cross
const PIECE = 1 / 14;    // the pieces that give starting points: at most this share of the surface

const dot = (a: ArrayLike<number>, b: ArrayLike<number>) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: ArrayLike<number>, b: ArrayLike<number>, out: Float64Array) => {
  const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0];
  out[0] = x; out[1] = y; out[2] = z;
};
const dist = (a: ArrayLike<number>, b: ArrayLike<number>) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const unit = (a: Float64Array) => { const l = Math.hypot(a[0], a[1], a[2]); if (l > 0) { a[0] /= l; a[1] /= l; a[2] /= l; } return l; };

/** A place on the intersection: parameters (two per surface), point, unit tangent, parameter speeds, and the sine between the surfaces. */
interface Place { x: Float64Array; p: Float64Array; t: Float64Array; dx: Float64Array; angle: number }

class Meeting {
  readonly n: number;                      // unknowns
  readonly m: number;                      // equations
  readonly spans: Int32Array;              // the patch each parameter is held to while walking
  private sides: SurfaceEval[];
  private normal = [new Float64Array(3), new Float64Array(3)];

  constructor(surfaces: NurbsSurface[], private plane: Plane | null, readonly size: number, readonly chord: number) {
    this.sides = surfaces.map((s) => new SurfaceEval(s));
    this.n = surfaces.length * 2;
    this.m = plane ? 1 : 3;
    this.spans = new Int32Array(this.n);
    if (plane) this.normal[1].set([plane.normal.x, plane.normal.y, plane.normal.z]);
  }

  private basis(i: number) { const s = this.sides[i >> 1]; return i % 2 ? s.v : s.u; }

  private evaluate(x: Float64Array, held: boolean): void {
    this.sides.forEach((s, i) => (held ? s.at(x[i * 2], x[i * 2 + 1], 1, this.spans[i * 2], this.spans[i * 2 + 1]) : s.at(x[i * 2], x[i * 2 + 1], 1)));
  }

  /** The gap between the two, as the first m rows. */
  private gap(x: Float64Array, r: Float64Array, J: Float64Array, held: boolean): void {
    this.evaluate(x, held);
    const { n, plane } = this, [a, b] = this.sides;
    if (plane) {
      const N = this.normal[1];
      r[0] = dot(N, a.p) + plane.d; J[0] = dot(N, a.du); J[1] = dot(N, a.dv);
      return;
    }
    for (let i = 0; i < 3; i++) { r[i] = a.p[i] - b.p[i]; J[i * n] = a.du[i]; J[i * n + 1] = a.dv[i]; J[i * n + 2] = -b.du[i]; J[i * n + 3] = -b.dv[i]; }
  }

  /** Bring parameters onto the intersection, anywhere near. Returns the gap left. */
  settle(x: Float64Array): number {
    return solve((x, r, J) => this.gap(x, r, J, false), this.m, x, true, 1e-14 * this.size, 80,
      (d) => { this.evaluate(x, false); this.sides.forEach((s, i) => { d[i * 2] = dot(s.du, s.du); d[i * 2 + 1] = dot(s.dv, s.dv); }); });
  }

  /** … and into the plane through `p` across `t`. */
  across(x: Float64Array, p: ArrayLike<number>, t: ArrayLike<number>, held: boolean): number {
    const { m, n } = this, a = this.sides[0];
    return solve((x, r, J) => {
      this.gap(x, r, J, held);
      r[m] = dot(t, a.p) - dot(t, p);
      J.fill(0, m * n);
      J[m * n] = dot(t, a.du); J[m * n + 1] = dot(t, a.dv);
    }, m + 1, x, false, 1e-14 * this.size);
  }

  /** … and to where parameter i has a given value. */
  private onLine(x: Float64Array, i: number, value: number): number {
    const { m, n, size } = this;
    const left = solve((x, r, J) => { this.gap(x, r, J, true); r[m] = (x[i] - value) * size; J.fill(0, m * n); J[m * n + i] = size; }, m + 1, x, false, 1e-14 * size);
    x[i] = value;
    return left;
  }

  /** Point and tangent; `ahead` says which of its two ways the tangent goes. */
  place(x: Float64Array, held: boolean, ahead: ArrayLike<number> | null): Place {
    this.evaluate(x, held);
    const { sides, normal, n } = this, t = new Float64Array(3), dx = new Float64Array(n);
    sides.forEach((s, i) => { cross(s.du, s.dv, normal[i]); unit(normal[i]); });
    cross(normal[0], normal[1], t);
    const angle = unit(t);
    if (ahead && dot(t, ahead) < 0) { t[0] = -t[0]; t[1] = -t[1]; t[2] = -t[2]; }
    sides.forEach((s, i) => {
      const E = dot(s.du, s.du), F = dot(s.du, s.dv), G = dot(s.dv, s.dv), a = dot(t, s.du), b = dot(t, s.dv), det = E * G - F * F;
      dx[i * 2] = det > 0 ? (a * G - b * F) / det : 0;
      dx[i * 2 + 1] = det > 0 ? (b * E - a * F) / det : 0;
    });
    return { x, p: sides[0].p.slice(), t, dx, angle };
  }

  /** The two values between which parameter i stays on its patch. */
  private ends(i: number): [number, number] {
    const b = this.basis(i), k = this.spans[i];
    return [(b.knots[k] - b.from) / b.size, (b.knots[k + 1] - b.from) / b.size];
  }

  /** Hold every parameter to the patch the walk goes into; null where it leaves the surface. */
  private enter(at: Place): Place | null {
    for (let round = 0; round < 4; round++) {
      let moved = -1, onward = 0;
      const fast = Math.max(...at.dx.map(Math.abs));
      for (let i = 0; i < this.n; i++) {
        const b = this.basis(i), [lo, hi] = this.ends(i), way = Math.abs(at.dx[i]) < 1e-7 * fast ? 0 : Math.sign(at.dx[i]);
        if (way < 0 && at.x[i] <= lo + 1e-10) {
          let k = this.spans[i] - 1;
          while (k >= b.degree && b.knots[k] === b.knots[k + 1]) k--;
          if (k < b.degree) return null;
          this.spans[i] = k; moved = i; onward = way;
        } else if (way > 0 && at.x[i] >= hi - 1e-10) {
          let k = this.spans[i] + 1;
          while (k < b.count && b.knots[k] === b.knots[k + 1]) k++;
          if (k >= b.count) return null;
          this.spans[i] = k; moved = i; onward = way;
        }
      }
      if (moved < 0) return at;
      // At a crease the direction may turn by any angle, but it goes on across the line.
      at = this.place(at.x, true, at.t);
      if (at.dx[moved] * onward < 0) { at.t.forEach((v, i) => { at.t[i] = -v; }); at.dx.forEach((v, i) => { at.dx[i] = -v; }); }
    }
    return null;        // it turns back at a crease
  }

  /** Walk from a place in the direction of `ahead`. */
  walk(start: Place, ahead: ArrayLike<number>): { path: Place[]; closed: boolean } {
    const { size, chord } = this;
    for (let i = 0; i < this.n; i++) this.spans[i] = this.basis(i).span(start.x[i]);
    const path: Place[] = [this.place(start.x.slice(), true, ahead)];
    let at = this.enter(path[0]);
    let h = size / 100;
    for (let steps = 0; at; steps++) {
      if (steps > 100000) throw new Error("NurbsIntersect: the intersection does not come to an end; use a larger chord");
      const here = at;
      const attempt = (h: number, straight: boolean): Place | null => {
        const x = here.x.map((v, i) => v + h * here.dx[i]), aim = here.p.map((v, i) => v + h * here.t[i]);
        if (!(this.across(x, aim, here.t, true) <= 1e-9 * size)) return null;
        // The parameters have to go where the tangent sends them: beyond a pole the polynomials go on, but the surface does not.
        let went = 0, off = 0;
        for (let i = 0; i < this.n; i++) { went += (x[i] - here.x[i]) ** 2; off += (x[i] - here.x[i] - h * here.dx[i]) ** 2; }
        if (off > (straight ? 0.01 : 0.12) * went) return null;
        const next = this.place(x, true, here.t);
        if (dist(next.p, aim) > (straight ? 0.1 : 0.35) * h || next.angle < TOUCH / 10) return null;
        const turn = Math.acos(Math.min(1, dot(next.t, here.t)));
        return turn > (straight ? 0.2 : 0.4) || (h * turn) / 8 > chord ? null : next;
      };
      let next = attempt(h, false);
      while (!next && h > 1e-6 * size) next = attempt(h /= 2, false);
      // Stuck: another branch may cross here, where the tangent says nothing. Step over the spot, straight ahead.
      if (!next) for (h = 1e-5 * size; !next && h < 0.03 * size; h *= 2) next = attempt(h, true);
      if (!next) break;

      // Past the edge of a patch: land on it.
      let left = -1, share = 1;
      const beyond = (x: Float64Array) => {
        left = -1; share = 1;
        for (let i = 0; i < this.n; i++) {
          const [lo, hi] = this.ends(i), to = x[i] > hi + 1e-9 ? hi : x[i] < lo - 1e-9 ? lo : null;
          if (to === null) continue;
          const f = Math.min(1, Math.max(0, (to - here.x[i]) / (x[i] - here.x[i])));
          if (left < 0 || f < share) { left = i; share = f; }
        }
        return left >= 0;
      };
      let x = next.x;
      const crossed = beyond(x);
      for (let k = 0; k < 4 && left >= 0; k++) {
        const i = left, [lo, hi] = this.ends(i), to = x[i] > hi ? hi : lo, f = share;
        const y = here.x.map((v, j) => v + f * (x[j] - v));
        if (!(this.onLine(y, i, to) <= 1e-9 * size)) break;
        x = y;
        beyond(x);
      }
      if (crossed) next = this.place(x, true, here.t);
      if (crossed && dist(next.p, here.p) <= 1e-9 * size) {        // no way forward at this length
        if ((h /= 4) < 1e-7 * size) break;
        continue;
      }

      if (this.passes(start, here, next, path.length)) {
        path.push({ ...path[0] });
        return { path, closed: true };
      }
      if (dist(next.p, here.p) > 1e-9 * size) path.push(next);
      at = crossed ? this.enter(next) : next;
      if (crossed && at && next.angle < TOUCH / 10) break;
      const turn = Math.acos(Math.min(1, dot(next.t, here.t)));
      if ((h * turn) / 8 < chord / 3 && turn < 0.15) h = Math.min(h * 1.6, size / 12);
      // The surfaces are about to touch where their angle runs out. Branches may cross there, or turn away just short of
      // it: go in half-way each time, to see which, down to SPOT.
      const fall = (here.angle - next.angle) / dist(next.p, here.p);
      if (fall > 0) h = Math.min(h, Math.max(SPOT * size, (0.5 * next.angle) / fall));
    }
    return { path, closed: false };
  }

  /** Whether the stretch a – b comes back through the place the walk began. */
  private passes(start: Place, a: Place, b: Place, steps: number): boolean {
    if (steps < 3) return false;
    const l = dist(a.p, b.p);
    let along = 0;
    for (let i = 0; i < 3; i++) along += (start.p[i] - a.p[i]) * (b.p[i] - a.p[i]);
    along /= l * l;
    if (!(along > 1e-9 && along <= 1 + 1e-9)) return false;
    const spot = a.p.map((v, i) => v + along * (b.p[i] - v));
    if (dist(spot, start.p) > 2 * this.chord + 1e-6 * this.size) return false;
    return this.agrees(start.x, start.p, a, b, along);
  }

  /** Whether the intersection between a and b runs through this very point, and not another branch close by. */
  agrees(x: Float64Array, p: Float64Array, a: Place, b: Place, along: number): boolean {
    const y = a.x.map((v, i) => v + along * (b.x[i] - v));
    const t = new Float64Array(3);
    for (let i = 0; i < 3; i++) t[i] = b.p[i] - a.p[i];
    unit(t);
    if (!(this.across(y, p, t, false) <= 1e-8 * this.size)) return false;
    this.evaluate(y, false);
    // On an edge the same place may have other parameters: the far side of a seam.
    return dist(this.sides[0].p, p) <= 1e-6 * this.size && y.every((v, i) => Math.abs(v - x[i]) < 1e-2 || x[i] < 1e-9 || x[i] > 1 - 1e-9);
  }

  uv(x: Float64Array): Vec2[] {
    const c = (v: number) => Math.min(1, Math.max(0, v));
    return this.sides.map((_, i) => new Vec2(c(x[i * 2]), c(x[i * 2 + 1])));
  }
}

/** Small, nearly flat pieces that may meet: starting parameters, two per surface. */
function starts(a: Piece[], sizeA: number, b: { pieces: Piece[]; size: number } | null, plane: Plane | null, tol: number): Float64Array[] {
  const fine = (s: Piece, size: number) => { const l = Math.max(...extent(s)); return l <= size * PIECE && thickness(s) <= 0.05 * l; };
  const parts = (s: Piece) => { const [lu, lv] = extent(s); return halve(s, lu >= lv); };
  const middle = (s: Piece) => [(s.range[0] + s.range[1]) / 2, (s.range[2] + s.range[3]) / 2];
  const out: Float64Array[] = [];
  if (plane) {
    const n = plane.normal, todo = [...a];
    while (todo.length) {
      const s = todo.pop()!;
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < s.c.length; i += 4) { const h = n.x * s.c[i] + n.y * s.c[i + 1] + n.z * s.c[i + 2] + plane.d; lo = Math.min(lo, h); hi = Math.max(hi, h); }
      if (lo > tol || hi < -tol) continue;
      if (fine(s, sizeA)) out.push(new Float64Array(middle(s))); else todo.push(...parts(s));
    }
    return out;
  }
  type Boxed = { s: Piece; box: Float64Array; ok: boolean; long: number; kids?: Boxed[] };
  const boxed = (size: number) => (s: Piece): Boxed => ({ s, box: boxOf(s), ok: fine(s, size), long: Math.max(...extent(s)) });
  const wrapA = boxed(sizeA), wrapB = boxed(b!.size), theirs = b!.pieces.map(wrapB);
  const pairs = a.map(wrapA).flatMap((p) => theirs.map((q): [Boxed, Boxed] => [p, q]));
  while (pairs.length) {
    const [p, q] = pairs.pop()!;
    let apart = false;
    for (let d = 0; d < 3 && !apart; d++) apart = p.box[d] > q.box[d + 3] + tol || q.box[d] > p.box[d + 3] + tol;
    if (apart) continue;
    // Pieces of like size: a big one beside a small one says too little about where they meet.
    const splitP = !p.ok || (q.ok && p.long > 3 * q.long), splitQ = !q.ok || (p.ok && q.long > 3 * p.long);
    if (splitP && (!splitQ || p.long >= q.long)) for (const k of (p.kids ??= parts(p.s).map(wrapA))) pairs.push([k, q]);
    else if (splitQ) for (const k of (q.kids ??= parts(q.s).map(wrapB))) pairs.push([p, k]);
    else out.push(new Float64Array([...middle(p.s), ...middle(q.s)]));
  }
  return out;
}

export function trace(who: string, surfaces: NurbsSurface[], plane: Plane | null, options: { chord?: number; tolerance?: number }): { curves: Walked[]; touching: Touch[] } {
  const pieces = surfaces.map((s) => surfacePieces(s, who)), sizes = pieces.map(sizeOf), size = Math.min(...sizes);
  const chord = options.chord ?? size / 1000, tol = options.tolerance ?? 1e-7 * Math.max(...sizes);
  if (!(chord > 0) || !(tol > 0)) throw new Error(`${who}: chord and tolerance must be positive, got ${chord} and ${tol}`);
  const meeting = new Meeting(surfaces, plane, size, chord);

  const seeds: { at: Place; gap: number }[] = [];
  for (const x0 of starts(pieces[0], sizes[0], pieces[1] ? { pieces: pieces[1], size: sizes[1] } : null, plane, tol)) {
    // From the middle of the piece; if the way down ends short of the other surface, from beside it.
    for (const [du, dv] of [[0, 0], [0.013, 0.007], [-0.007, 0.013], [-0.013, -0.007], [0.007, -0.013]]) {
      const x = x0.map((v, i) => Math.min(1, Math.max(0, v + (i > 1 ? 0 : i ? dv : du))));
      const gap = meeting.settle(x);
      if (gap <= tol) { seeds.push({ at: meeting.place(x, false, null), gap }); break; }
    }
  }
  seeds.sort((a, b) => b.at.angle - a.at.angle);

  const paths: { path: Place[]; closed: boolean }[] = [];
  const near = (p: Float64Array, reach: number, hit: (a: Place, b: Place, along: number) => boolean) => paths.some(({ path }) => {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1].p, b = path[i].p, x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2];
      const k = Math.min(1, Math.max(0, ((p[0] - a[0]) * x + (p[1] - a[1]) * y + (p[2] - a[2]) * z) / (x * x + y * y + z * z)));
      if (Math.hypot(a[0] + k * x - p[0], a[1] + k * y - p[1], a[2] + k * z - p[2]) <= reach && hit(path[i - 1], path[i], k)) return true;
    }
    return false;
  });

  const touching: { at: Place; gap: number }[] = [];
  for (const s of seeds) {
    if (s.at.angle < TOUCH || s.gap > 1e-9 * size) { if (s.at.angle < 10 * TOUCH || s.gap > 1e-9 * size) touching.push(s); continue; }
    if (near(s.at.p, 3 * chord + 1e-6 * size, (a, b, k) => meeting.agrees(s.at.x, s.at.p, a, b, k))) continue;
    if (s.at.angle < 0.01 && near(s.at.p, 3 * SPOT * size, () => true)) continue;
    const there = meeting.walk(s.at, s.at.t);
    if (!there.closed) {
      const back = meeting.walk(s.at, s.at.t.map((v) => -v));
      there.path = [...back.path.reverse(), ...there.path.slice(1)];
    }
    if (there.path.length > 1) paths.push(there);
  }

  // What is left touches without crossing. Shapes that agree all round such a place lie on each other.
  const spots: { at: Place; gap: number }[][] = [];
  for (const s of touching) {
    if (near(s.at.p, 0.03 * size, () => true)) continue;
    let level = true;
    for (const [du, dv] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]) {
      const c = (v: number) => (v < 0 ? -v : v > 1 ? 2 - v : v);
      const q = surfaces[0].getPoint(c(s.at.x[0] + du * 0.02), c(s.at.x[1] + dv * 0.02));
      if ((plane ? Math.abs(plane.distToPoint(q)) : closestOnSurface(surfaces[1], q.x, q.y, q.z).distance) > 10 * tol) { level = false; break; }
    }
    if (level) throw new Error(`${who}: the two lie on each other over an area, round (${Array.from(s.at.p, (v) => +v.toFixed(4)).join(", ")}): there is no curve to give`);
    const home = spots.filter((g) => g.some((o) => dist(o.at.p, s.at.p) < 1.5 * PIECE * size));
    if (home.length === 0) spots.push([s]);
    else { home[0].push(s); for (const g of home.slice(1)) { home[0].push(...g); spots.splice(spots.indexOf(g), 1); } }
  }

  const point = (p: Float64Array) => new Vec3(p[0], p[1], p[2]);
  return {
    curves: paths.map(({ path }) => ({
      points: path.map((q) => point(q.p)),
      uv: surfaces.map((_, i) => path.map((q) => meeting.uv(q.x)[i])),
      closed: dist(path[0].p, path[path.length - 1].p) <= 1e-7 * size,
    })),
    touching: spots.map((g) => { const best = g.reduce((a, b) => (b.at.angle < a.at.angle ? b : a)); return { point: point(best.at.p), uv: meeting.uv(best.at.x) }; }),
  };
}
