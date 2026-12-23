/**
 * Where a NURBS curve meets a plane, another curve or a surface. Internal to `NurbsIntersect`,
 * which documents the results.
 */

import { Vec3 } from "../../math/vectors";
import type { Plane } from "../Plane";
import type { NurbsCurve } from "../curves";
import type { NurbsSurface } from "../surfaces";
import { CurveEval, SurfaceEval, boxOf, curvePieces, extent, halve, sizeOf, surfacePieces, thickness, vec, type Piece } from "./bezier";
import { solve } from "./solve";

export type Contact = "crossing" | "touching" | "overlap";
export interface Found { x: number[]; point: Vec3; contact: Contact }

const LONG = 0.03;       // contact over more than this share of the smaller shape is an overlap, not a point
const SHORT = 0.02;      // pieces of contact are looked at in stretches of this share
const PARALLEL = 1e-3;   // sine of the angle below which two directions count as parallel

// ── Curve and plane ──

/** On a Bézier piece the height over the plane is a polynomial: as many roots as sign changes of its coefficients, or fewer by two, four … */
export function meetPlane(curve: NurbsCurve, plane: Plane, tolerance?: number): Found[] {
  const who = "NurbsIntersect.curvePlane";
  const pieces = curvePieces(curve, who), tol = tolerance ?? 1e-6 * sizeOf(pieces), e = new CurveEval(curve), n = plane.normal;
  const height = (t: number) => { const p = e.at(t, 2).p; return n.x * p[0] + n.y * p[1] + n.z * p[2] + plane.d; };
  const slope = () => n.x * e.d1[0] + n.y * e.d1[1] + n.z * e.d1[2], bend = () => n.x * e.d2[0] + n.y * e.d2[1] + n.z * e.d2[2];
  const flat: [number, number][] = [], near: [number, number][] = [], roots: number[] = [];

  /** The root between a and b, where the heights have opposite signs: Newton, kept inside by bisection. */
  const root = (a: number, b: number) => {
    const sa = Math.sign(height(a));
    let t = (a + b) / 2;
    for (let i = 0; i < 100 && b - a > 1e-16; i++) {
      const h = height(t), s = slope();
      if (h === 0) return t;
      if (Math.sign(h) === sa) a = t; else b = t;
      const next = t - h / s;
      const to = next > a && next < b ? next : (a + b) / 2;
      if (Math.abs(to - t) < 1e-16) return to;
      t = to;
    }
    return t;
  };

  for (const whole of pieces) {
    const todo = [whole];
    while (todo.length) {
      const s = todo.pop()!, [a, b] = s.range;
      let lo = Infinity, hi = -Infinity, changes = 0, sign = 0, least = Infinity;
      for (let i = 0; i < s.c.length; i += 4) {
        const h = n.x * s.c[i] + n.y * s.c[i + 1] + n.z * s.c[i + 2] + plane.d;
        lo = Math.min(lo, h); hi = Math.max(hi, h); least = Math.min(least, Math.abs(h));
        if (h !== 0) { if (sign && Math.sign(h) !== sign) changes++; sign = Math.sign(h); }
      }
      if (lo > tol || hi < -tol) continue;
      if (lo >= -tol && hi <= tol) { (s === whole ? flat : near).push([a, b]); continue; }
      if (changes === 1 && Math.abs(height(a)) > tol && Math.abs(height(b)) > tol) { roots.push(root(a, b)); continue; }
      if (b - a < 1e-13) { near.push([a, b]); continue; }
      const [l, r] = halve(s, true);
      todo.push(r, l);
    }
  }

  const out: Found[] = [];
  const add = (t: number, contact: Contact) => out.push({ x: [t], point: vec(e.at(t, 0).p), contact });
  for (const t of roots) add(t, "crossing");
  // A polynomial that is flat on a stretch is flat on the whole piece, so an overlap is made of whole pieces.
  for (const [a, b] of join(flat)) { add(a, "overlap"); add(b, "overlap"); }
  for (const [a, b] of join(near)) {
    if (join(flat).some(([p, q]) => a <= q + 1e-12 && b >= p - 1e-12)) continue;      // the run-up to an overlap
    if (height(a) * height(b) < 0) { add(root(a, b), "crossing"); continue; }
    // On one side only: the lowest point there; or a steep curve with its end, or a corner between pieces, in the plane.
    let t = (a + b) / 2;
    for (let i = 0; i < 30; i++) { height(t); const step = slope() / bend(); if (!Number.isFinite(step)) break; t = Math.min(b, Math.max(a, t - step)); }
    t = [a, b].reduce((m, x) => (Math.abs(height(x)) < Math.abs(height(m)) ? x : m), t);
    height(t);
    add(t, Math.abs(slope()) < PARALLEL * len(e.d1) ? "touching" : "crossing");
  }
  out.sort((p, q) => p.x[0] - q.x[0]);
  return withoutSeam(out.filter((p, i) => i === 0 || p.x[0] - out[i - 1].x[0] > 1e-9 || p.contact === "overlap"), curve, tol);
}

/** Intervals that touch, as one. */
function join(list: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  for (const [a, b] of [...list].sort((p, q) => p[0] - q[0])) {
    const last = out[out.length - 1];
    if (last && a <= last[1] + 1e-12) last[1] = Math.max(last[1], b); else out.push([a, b]);
  }
  return out;
}

/** A closed curve starts and ends in one point: a hit there counts once, at 0. */
function withoutSeam(found: Found[], curve: NurbsCurve, tol: number): Found[] {
  const first = found[0], last = found[found.length - 1];
  if (found.length < 2 || first.x[0] > 1e-9 || last.x[0] < 1 - 1e-9 || last.contact === "overlap") return found;
  return curve.getPoint(0).distTo(curve.getPoint(1)) <= tol && first.point.distTo(last.point) <= 2 * tol ? found.slice(0, -1) : found;
}

// ── Curve and curve, curve and surface ──

/** What the curve meets: its pieces, and at parameters x[1…] its point `p`, derivatives and which way it runs. */
interface Other {
  pieces: Piece[];
  unknowns: 1 | 2;
  at(x: ArrayLike<number>, order: number): Float64Array;       // the point
  by(i: number): Float64Array;                                  // its derivative by unknown i
  /** Rows that vanish where the curve runs along the other; with the curve's first two derivatives. */
  along: { rows: number; fill(x: Float64Array, a: CurveEval, r: Float64Array, J: Float64Array, row: number, scale: number): void };
  parallel(d: Float64Array): number;                            // sine of the angle between direction d and the other
}

const cross = (a: ArrayLike<number>, b: ArrayLike<number>) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: ArrayLike<number>, b: ArrayLike<number>) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: ArrayLike<number>) => Math.hypot(a[0], a[1], a[2]);

function asCurve(curve: NurbsCurve, who: string): Other {
  const e = new CurveEval(curve);
  return {
    pieces: curvePieces(curve, who), unknowns: 1,
    at: (x, order) => e.at(x[1], order).p,
    by: () => e.d1,
    along: {
      rows: 3,
      fill(_x, a, r, J, row, scale) {
        const k = scale / (len(a.d1) * len(e.d1) || 1), c = cross(a.d1, e.d1), s = cross(a.d2, e.d1), t = cross(a.d1, e.d2);
        for (let i = 0; i < 3; i++) { r[row + i] = c[i] * k; J[(row + i) * 2] = s[i] * k; J[(row + i) * 2 + 1] = t[i] * k; }
      },
    },
    parallel: (d) => len(cross(d, e.d1)) / (len(d) * len(e.d1) || 1),
  };
}

function asSurface(surface: NurbsSurface, who: string): Other {
  const e = new SurfaceEval(surface);
  return {
    pieces: surfacePieces(surface, who), unknowns: 2,
    at: (x, order) => e.at(x[1], x[2], order).p,
    by: (i) => (i === 0 ? e.du : e.dv),
    along: {
      rows: 1,
      fill(_x, a, r, J, row, scale) {
        const n = cross(e.du, e.dv), k = scale / (len(a.d1) * len(n) || 1);
        const nu = cross(e.duu, e.dv), nu2 = cross(e.du, e.duv), nv = cross(e.duv, e.dv), nv2 = cross(e.du, e.dvv);
        r[row] = dot(a.d1, n) * k;
        J[row * 3] = dot(a.d2, n) * k;
        J[row * 3 + 1] = (dot(a.d1, nu) + dot(a.d1, nu2)) * k;
        J[row * 3 + 2] = (dot(a.d1, nv) + dot(a.d1, nv2)) * k;
      },
    },
    parallel: (d) => {
      const n = cross(e.du, e.dv);
      return len(n) > 1e-9 * len(e.du) * len(e.dv) && len(n) > 0 ? Math.abs(dot(d, n)) / (len(d) * len(n) || 1) : 1;      // no normal at a pole
    },
  };
}

export const meetCurve = (a: NurbsCurve, b: NurbsCurve, tolerance?: number) => {
  const who = "NurbsIntersect.curveCurve";
  return meet(a, asCurve(b, who), who, tolerance);
};

export const meetSurface = (a: NurbsCurve, b: NurbsSurface, tolerance?: number) => {
  const who = "NurbsIntersect.curveSurface";
  return meet(a, asSurface(b, who), who, tolerance);
};

function meet(curve: NurbsCurve, other: Other, who: string, tolerance?: number): Found[] {
  const e = new CurveEval(curve), mine = curvePieces(curve, who), n = 1 + other.unknowns;
  const small = Math.min(sizeOf(mine), sizeOf(other.pieces)), size = Math.max(sizeOf(mine), sizeOf(other.pieces));
  const tol = tolerance ?? 1e-6 * size;

  const gap = (x: Float64Array, r: Float64Array, J: Float64Array, order = 1) => {
    const p = e.at(x[0], order).p, q = other.at(x, order);
    for (let i = 0; i < 3; i++) {
      r[i] = p[i] - q[i];
      J[i * n] = e.d1[i];
      for (let k = 1; k < n; k++) J[i * n + k] = -other.by(k - 1)[i];
    }
  };
  const missAt = (x: ArrayLike<number>) => { const p = e.at(x[0], 1).p, q = other.at(x, 1); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
  /** The other's nearest point for a fixed place on the curve; returns the distance. */
  const follow = (x: Float64Array) => {
    const y = x.slice(1);
    const d = solve((y, r, J) => {
      const p = e.at(x[0], 0).p, q = other.at([x[0], ...y], 1);
      for (let i = 0; i < 3; i++) { r[i] = q[i] - p[i]; for (let k = 0; k < n - 1; k++) J[i * (n - 1) + k] = other.by(k)[i]; }
    }, 3, y, true, 0, 40);
    x.set(y, 1);
    return d;
  };

  // Pairs of pieces whose boxes meet, halved until both are straight or flat to within the tolerance.
  type Boxed = { s: Piece; box: Float64Array; thick: number; kids?: [Boxed, Boxed] };
  const boxed = (s: Piece): Boxed => ({ s, box: boxOf(s), thick: thickness(s) });
  const split = (b: Boxed) => {
    if (!b.kids) { const [lu, lv] = extent(b.s), [p, q] = halve(b.s, b.s.cols === 1 || lu >= lv); b.kids = [boxed(p), boxed(q)]; }
    return b.kids;
  };
  const long = (b: Boxed) => Math.max(b.box[3] - b.box[0], b.box[4] - b.box[1], b.box[5] - b.box[2]);
  const theirs = other.pieces.map(boxed), pairs: [Boxed, Boxed][] = mine.map(boxed).flatMap((a) => theirs.map((b): [Boxed, Boxed] => [a, b]));
  const hits: { x: Float64Array; miss: number }[] = [];
  for (let seen = 0; pairs.length; seen++) {
    if (seen > 3e6) throw new Error(`${who}: the two run alongside each other within the tolerance (${tol}) for too long to sort out; pass a smaller tolerance`);
    const [a, b] = pairs.pop()!;
    let apart = false;
    for (let d = 0; d < 3 && !apart; d++) apart = a.box[d] > b.box[d + 3] + tol || b.box[d] > a.box[d + 3] + tol;
    if (apart) continue;
    if (a.thick > tol || b.thick > tol) {
      if (b.thick <= tol || (a.thick > tol && long(a) >= long(b))) for (const k of split(a)) pairs.push([k, b]);
      else for (const k of split(b)) pairs.push([a, k]);
      continue;
    }
    const start = (t: number) => {
      const x = new Float64Array(n), r = b.s.range;
      x[0] = t; x[1] = (r[0] + r[1]) / 2; if (n === 3) x[2] = (r[2] + r[3]) / 2;
      return x;
    };
    const [t0, t1] = a.s.range, x = start((t0 + t1) / 2);
    const miss = solve(gap, 3, x, true, 1e-15 * size);
    missAt(x);
    const along = other.parallel(e.d1) < PARALLEL;
    // Straight pieces side by side: one point does not say how far they stay together, so go on halving.
    if (along && Math.max(long(a), long(b)) > SHORT * small) { if (long(a) >= long(b)) for (const k of split(a)) pairs.push([k, b]); else for (const k of split(b)) pairs.push([a, k]); continue; }
    if (miss > tol) continue;
    hits.push({ x, miss });
    if (along) for (const t of [t0, t1]) { const y = start(t), d = follow(y); if (d <= tol) hits.push({ x: y, miss: d }); }
  }

  // Hits with contact all the way between them are one.
  hits.sort((p, q) => p.x[0] - q.x[0]);
  const same = (p: Float64Array, q: Float64Array) => {
    const mid = p.map((v, i) => (v + q[i]) / 2), was = mid.slice();
    let apart = 0;
    for (let i = 0; i < n; i++) apart = Math.max(apart, Math.abs(p[i] - q[i]));
    if (apart < 1e-9) return true;
    if (follow(mid) > 1.5 * tol) return false;
    return mid.every((v, i) => Math.abs(v - was[i]) <= 0.25 * apart + 1e-9);
  };
  /** The last place of an overlap in one direction: contact there, none a little further. */
  const until = (x: Float64Array, way: number) => {
    let at = x, step = 0.02;
    for (let i = 0; i < 60 && step > 1e-15; i++) {
      const y = at.slice();
      y[0] = Math.min(1, Math.max(0, at[0] + way * step));
      if (y[0] !== at[0] && follow(y) <= tol) at = y; else step /= 2;
    }
    return at;
  };
  const groups: (typeof hits)[] = [];
  for (const h of hits) {
    const home = groups.find((g) => same(g[g.length - 1].x, h.x));
    if (home) home.push(h); else groups.push([h]);
  }

  const out: Found[] = [];
  const add = (x: ArrayLike<number>, contact: Contact) => out.push({ x: Array.from(x), point: vec(e.at(x[0], 0).p), contact });
  for (const g of groups) {
    const first = vec(e.at(g[0].x[0], 0).p);
    if (g.some((h) => vec(e.at(h.x[0], 0).p).distTo(first) > LONG * small)) { add(until(g[0].x, -1), "overlap"); add(until(g[g.length - 1].x, 1), "overlap"); continue; }
    const best = g.reduce((p, q) => (q.miss < p.miss ? q : p)).x;
    missAt(best);
    if (other.parallel(e.d1) >= PARALLEL) { add(best, "crossing"); continue; }
    // Touching: the gap alone is flat here, so ask for the directions to agree as well.
    const y = g[g.length >> 1].x.slice(), m = 3 + other.along.rows;
    solve((x, r, J) => { gap(x, r, J, 2); other.along.fill(x, e, r, J, 3, small); }, m, y, true);
    add(missAt(y) <= tol ? y : best, "touching");
  }
  // Once is enough for a point on a seam, where a parameter is 0 and 1 at the same time, and for the ends of an overlap.
  out.sort((p, q) => p.x[0] - q.x[0]);
  const again = (p: Found, q: Found) => q.point.distTo(p.point) <= 3 * tol && (q.contact === "overlap" || p.x.every((v, i) => { const d = Math.abs(v - q.x[i]); return d < 1e-4 || d > 1 - 1e-4; }));
  return out.filter((p, i) => p.contact === "overlap" || !out.some((q, k) => (k < i || q.contact === "overlap") && again(p, q)));
}
