import { describe, expect, it } from "vitest";
import { Vec2, Vec3 } from "../src/kernel/math/vectors";
import { createRandom } from "../src/kernel/math/random";
import { Plane } from "../src/kernel/geometry/Plane";
import { NurbsCurve } from "../src/kernel/geometry/curves";
import { NurbsSurface, clampedUniformKnots } from "../src/kernel/geometry/surfaces";
import { NurbsIntersect } from "../src/kernel/geometry/nurbs/NurbsIntersect";
import { TrimmedSurface } from "../src/kernel/geometry/nurbs/TrimmedSurface";

const V = (x: number, y: number, z: number) => new Vec3(x, y, z);
const S = Math.SQRT1_2, O = V(0, 0, 0), Z = V(0, 0, 1);
const line = (a: Vec3, b: Vec3) => new NurbsCurve([a, b], 1, [0, 0, 1, 1]);
const circle = (r: number, c = O) => new NurbsCurve(
  [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0]].map(([x, y]) => c.add(V(x * r, y * r, 0))),
  2, [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4], [1, S, 1, S, 1, S, 1, S, 1]);
const sphere = (r = 1, c = O) => NurbsSurface.revolve(new NurbsCurve(
  [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1]].map(([x, z]) => c.add(V(x * r, 0, z * r))), 2, [0, 0, 0, 1, 1, 2, 2, 2], [1, S, 1, S, 1]), c, Z);
/** Radius r round the axis from `foot` along `axis`; `out` is any direction across it. */
const cylinder = (r: number, h: number, foot = V(0, 0, -h / 2), axis = Z, out = V(1, 0, 0)) =>
  NurbsSurface.revolve(line(foot.add(out.mul(r)), foot.add(out.mul(r)).add(axis.mul(h))), foot, axis);
const sheet = (o: Vec3, x: Vec3, y: Vec3) => new NurbsSurface([[o, o.add(y)], [o.add(x), o.add(x).add(y)]], 1, 1, [0, 0, 1, 1], [0, 0, 1, 1]);
const across = (n: Vec3, p: Vec3) => Plane.fromPointNormal(p, n);
const length = (points: Vec3[]) => points.slice(1).reduce((s, p, i) => s + p.distTo(points[i]), 0);
const total = (curves: { points: Vec3[] }[]) => curves.reduce((s, c) => s + length(c.points), 0);
const most = (curves: { points: Vec3[] }[], off: (p: Vec3) => number) => Math.max(...curves.flatMap((c) => c.points.map((p) => Math.abs(off(p)))));

/** Heights over a grid of control points, with weights: a rough landscape. */
function landscape(seed: number, n = 8, m = 7) {
  const rnd = createRandom(seed), row = (lo: number, hi: number) => Array.from({ length: n }, () => Array.from({ length: m }, () => rnd.random(lo, hi)));
  const w = row(0.5, 2);
  const over = (z: number[][]) => new NurbsSurface(z.map((r, i) => r.map((h, j) => V(i, j, h))), 3, 2, clampedUniformKnots(n, 3), clampedUniformKnots(m, 2), w);
  return { rnd, over, a: row(-1.5, 1.5), b: row(-1.5, 1.5) };
}

describe("exact derivatives and curvature", () => {
  it("agree with finite differences, on a rational curve and surface", () => {
    const { rnd, over, a } = landscape(1), s = over(a), h = 1e-5;
    const c = new NurbsCurve(Array.from({ length: 9 }, () => V(rnd.random(-3, 3), rnd.random(-3, 3), rnd.random(-3, 3))), 3, clampedUniformKnots(9, 3), Array.from({ length: 9 }, () => rnd.random(0.3, 3)));
    for (let i = 0; i < 40; i++) {
      const t = rnd.random(0.01, 0.99), [p, d1, d2] = c.derivatives(t);
      expect(p.distTo(c.getPoint(t))).toBeLessThan(1e-12);
      expect(c.getPoint(t + h).sub(c.getPoint(t - h)).div(2 * h).distTo(d1)).toBeLessThan(1e-4 * (1 + d1.len()));
      expect(c.derivatives(t + h, 1)[1].sub(c.derivatives(t - h, 1)[1]).div(2 * h).distTo(d2)).toBeLessThan(2e-3 * (1 + d2.len()));

      const u = rnd.random(0.01, 0.99), v = rnd.random(0.01, 0.99), d = s.derivatives(u, v);
      const slope = (f: (e: ReturnType<typeof s.derivatives>) => Vec3, du: number, dv: number) => f(s.derivatives(u + du * h, v + dv * h)).sub(f(s.derivatives(u - du * h, v - dv * h))).div(2 * h);
      expect(d.point.distTo(s.getPoint(u, v))).toBeLessThan(1e-12);
      expect(slope((e) => e.point, 1, 0).distTo(d.du)).toBeLessThan(1e-3);
      expect(slope((e) => e.point, 0, 1).distTo(d.dv)).toBeLessThan(1e-3);
      expect(slope((e) => e.du, 1, 0).distTo(d.duu)).toBeLessThan(0.2);     // second derivatives here are in the hundreds, and kink at knots
      expect(slope((e) => e.du, 0, 1).distTo(d.duv)).toBeLessThan(0.2);
    }
  });

  it("a circle of radius r bends by 1/r, a line not at all", () => {
    for (const t of [0, 0.1, 0.25, 0.7, 1]) expect(circle(2.5).curvature(t)).toBeCloseTo(0.4, 12);
    expect(line(O, V(1, 2, 3)).curvature(0.3)).toBe(0);
  });

  it("sphere, cylinder and saddle: principal curvatures and directions; none at a pole", () => {
    const s = sphere(2), c = cylinder(0.5, 3);
    for (const [u, v] of [[0.1, 0.3], [0.62, 0.8], [0.33, 0.5]]) {
      const k = s.curvature(u, v)!;
      expect(k.normal.dot(s.getPoint(u, v))).toBeCloseTo(2, 12);            // outwards
      expect([k.kMax, k.kMin, k.meanCurvature, k.gaussCurvature].map((x) => +x.toFixed(12))).toEqual([0.5, 0.5, 0.5, 0.25]);
      const q = c.curvature(u, v)!;
      expect(q.kMax).toBeCloseTo(2, 12);
      expect(q.kMin).toBeCloseTo(0, 12);
      expect(Math.abs(q.dirMin.z)).toBeCloseTo(1, 12);                      // straight along the axis
      expect(q.dirMax.dot(q.dirMin)).toBeCloseTo(0, 12);
    }
    expect(s.curvature(0.3, 0)).toBeNull();
    const saddle = new NurbsSurface([[0, 1], [1, 0]].map((r, i) => r.map((z, j) => V(i, j, z))), 1, 1, [0, 0, 1, 1], [0, 0, 1, 1]);
    const k = saddle.curvature(0.5, 0.5)!;                                  // z = x + y − 2xy
    expect(k.gaussCurvature).toBeCloseTo(-4, 12);
    expect(k.meanCurvature).toBeCloseTo(0, 12);
  });
});

describe("closestPoint", () => {
  it("on a circle and a sphere, inside, outside and at the centre", () => {
    const rnd = createRandom(2), c = circle(1), s = sphere(1);
    for (let i = 0; i < 100; i++) {
      const p = V(rnd.random(-3, 3), rnd.random(-3, 3), rnd.random(-3, 3));
      expect(c.closestPoint(p).distance).toBeCloseTo(Math.hypot(Math.hypot(p.x, p.y) - 1, p.z), 12);
      const n = s.closestPoint(p);
      expect(n.distance).toBeCloseTo(Math.abs(p.len() - 1), 12);
      expect(n.point.distTo(p.normalize())).toBeLessThan(1e-7);
      expect(s.getPoint(n.u, n.v).distTo(n.point)).toBe(0);
    }
    expect(s.closestPoint(O).distance).toBeCloseTo(1, 12);
    expect(c.closestPoint(O).distance).toBeCloseTo(1, 12);
  });

  it("is never beaten by 40,000 samples of a rough surface", () => {
    const { rnd, over, a } = landscape(4), s = over(a), samples: Vec3[] = [];
    for (let i = 0; i <= 200; i++) for (let j = 0; j <= 200; j++) samples.push(s.getPoint(i / 200, j / 200));
    for (let k = 0; k < 40; k++) {
      const p = V(rnd.random(-1, 8), rnd.random(-1, 7), rnd.random(-3, 3)), { distance } = s.closestPoint(p);
      const sampled = Math.min(...samples.map((q) => q.distTo(p)));
      expect(distance).toBeLessThanOrEqual(sampled + 1e-12);
      expect(distance).toBeGreaterThan(sampled - 0.05);
    }
  });

  it("names what it cannot use", () => {
    expect(() => circle(1).closestPoint(V(NaN, 0, 0))).toThrow(/closestPoint: the point is not finite/);
    expect(() => new NurbsCurve([O, V(1, 0, 0)], 1, [0, 0, 1, 1], [1, -1]).closestPoint(O)).toThrow(/weight must be positive, got -1/);
  });
});

describe("NurbsIntersect: curves", () => {
  const plane = NurbsIntersect.curvePlane, curve = NurbsIntersect.curveCurve, surface = NurbsIntersect.curveSurface;

  it("circle and plane: two points, one, none, or all of it", () => {
    const c = circle(1);
    const two = plane(c, across(V(1, 0, 0), V(0.5, 0, 0)));
    expect(two.map((h) => h.contact)).toEqual(["crossing", "crossing"]);
    expect(two[0].point.distTo(V(0.5, Math.sqrt(0.75), 0))).toBeLessThan(1e-14);
    expect(two[1].point.distTo(V(0.5, -Math.sqrt(0.75), 0))).toBeLessThan(1e-14);
    const one = plane(c, across(V(0, 1, 0), V(0, 1, 0)));
    expect(one.map((h) => [h.t, h.contact])).toEqual([[0.25, "touching"]]);
    expect(plane(c, across(V(1, 0, 0), V(1.001, 0, 0)))).toEqual([]);
    expect(plane(c, Plane.XY()).map((h) => [h.t, h.contact])).toEqual([[0, "overlap"], [1, "overlap"]]);
    // Through the point where the circle begins and ends: once.
    expect(plane(c, across(V(0, 1, 0), O)).map((h) => [h.t, h.contact])).toEqual([[0, "crossing"], [0.5, "crossing"]]);
  });

  it("finds every crossing of a plane, against 4000 samples of random curves", () => {
    const rnd = createRandom(7);
    let crossings = 0;
    for (let k = 0; k < 60; k++) {
      const c = new NurbsCurve(Array.from({ length: 12 }, () => V(rnd.random(-1, 1), rnd.random(-1, 1), rnd.random(-1, 1))), 3, clampedUniformKnots(12, 3));
      const hits = plane(c, Plane.XY()), through = surface(c, sheet(V(-2, -2, 0), V(4, 0, 0), V(0, 4, 0)));
      let changes = 0;
      for (let i = 0; i < 4000; i++) if (c.getPoint(i / 4000).z * c.getPoint((i + 1) / 4000).z < 0) changes++;
      expect(hits.length).toBe(changes);
      expect(through.length).toBe(changes);
      hits.forEach((h, i) => { expect(Math.abs(h.point.z)).toBeLessThan(1e-13); expect(through[i].t).toBeCloseTo(h.t, 10); });
      crossings += changes;
    }
    expect(crossings).toBeGreaterThan(100);
  });

  it("circles: crossing, touching from outside and inside, the same circle; lines that share a stretch", () => {
    const c = circle(1), two = curve(c, circle(1, V(1, 0, 0)));
    expect(two.length).toBe(2);
    for (const h of two) {
      expect(h.contact).toBe("crossing");
      expect(h.point.distTo(V(0.5, Math.sign(h.point.y) * Math.sqrt(0.75), 0))).toBeLessThan(1e-14);
      expect(circle(1, V(1, 0, 0)).getPoint(h.tB).distTo(h.point)).toBeLessThan(1e-14);
    }
    for (const other of [circle(1, V(2, 0, 0)), circle(0.5, V(0.5, 0, 0))]) {
      const [h, ...more] = curve(c, other);
      expect(more).toEqual([]);
      expect(h.contact).toBe("touching");
      expect(h.point.distTo(V(1, 0, 0))).toBeLessThan(1e-9);
    }
    expect(curve(c, circle(1, V(0, 0, 0.01)))).toEqual([]);
    expect(curve(c, circle(1, V(0, 0, 0.01)), 0.02).map((h) => h.contact)).toEqual(["overlap", "overlap"]);
    expect(curve(c, c).map((h) => [h.tA, h.contact])).toEqual([[0, "overlap"], [1, "overlap"]]);
    const shared = curve(line(O, V(2, 0, 0)), line(V(1, 0, 0), V(3, 0, 0)));
    expect(shared.map((h) => h.contact)).toEqual(["overlap", "overlap"]);
    expect(shared[0].point.x).toBeCloseTo(1, 5);
    expect(shared[1].point.x).toBeCloseTo(2, 5);
  });

  it("line and sphere: through it, through the poles, touching; a circle lying on it", () => {
    const s = sphere(1), x = Math.sqrt(1 - 0.09 - 0.04);
    const two = surface(line(V(-2, 0.3, 0.2), V(2, 0.3, 0.2)), s);
    expect(two.map((h) => h.contact)).toEqual(["crossing", "crossing"]);
    expect(two[0].point.distTo(V(-x, 0.3, 0.2))).toBeLessThan(1e-14);
    expect(two[1].point.distTo(V(x, 0.3, 0.2))).toBeLessThan(1e-14);
    expect(s.getPoint(two[1].u, two[1].v).distTo(two[1].point)).toBeLessThan(1e-14);
    expect(surface(line(V(0, 0, -2), V(0, 0, 2)), s).map((h) => [+h.t.toFixed(9), h.contact])).toEqual([[0.25, "crossing"], [0.75, "crossing"]]);
    const touch = surface(line(V(1, -2, 0), V(1, 2, 0)), s);
    expect(touch.map((h) => h.contact)).toEqual(["touching"]);
    expect(touch[0].point.distTo(V(1, 0, 0))).toBeLessThan(1e-7);
    expect(surface(line(V(1.001, -2, 0), V(1.001, 2, 0)), s)).toEqual([]);
    expect(surface(circle(1), s).map((h) => [h.t, h.contact])).toEqual([[0, "overlap"], [1, "overlap"]]);
  });
});

describe("NurbsIntersect: surfaces", () => {
  const plane = NurbsIntersect.surfacePlane, surface = NurbsIntersect.surfaceSurface;

  it("sphere and plane: a circle, at any tilt and down to a tiny cap; one point where they touch", () => {
    for (const [n, d] of [[V(0, 0, 1), 0.4], [V(1, 0.2, 0.3), 0.8], [V(1, 1, 1), 1 - 1e-6], [V(0.3, 1, 0), 0], [V(0, 1, 0), 0]] as const) {
      const dir = n.normalize(), { curves, touching } = plane(sphere(), across(dir, dir.mul(d)), { chord: 1e-5 });
      expect(most(curves, (p) => p.len() - 1)).toBeLessThan(1e-13);
      expect(most(curves, (p) => p.dot(dir) - d)).toBeLessThan(1e-13);
      expect(Math.abs(total(curves) / (2 * Math.PI * Math.sqrt(1 - d * d)) - 1)).toBeLessThan(2e-2 * (d > 0.99 ? 1 : 1e-2));
      expect(touching).toEqual([]);
    }
    const level = plane(sphere(), across(Z, V(0, 0, 0.4))).curves;
    expect(level.map((c) => c.closed)).toEqual([true]);
    expect(level[0].uv.length).toBe(level[0].points.length);
    level[0].uv.forEach((q, i) => expect(sphere().getPoint(q.x, q.y).distTo(level[0].points[i])).toBeLessThan(1e-13));

    const n = V(1, 1, 1).normalize(), touch = plane(sphere(), across(n, n));
    expect(touch.curves).toEqual([]);
    expect(touch.touching.length).toBe(1);
    expect(touch.touching[0].point.distTo(n)).toBeLessThan(1e-3);
    expect(plane(sphere(), across(n, n.mul(1.0001)))).toEqual({ curves: [], touching: [] });
  });

  it("keeps the polyline within `chord` of the curve", () => {
    for (const chord of [1e-2, 1e-3, 1e-4]) {
      const [{ points }] = plane(sphere(), across(Z, O), { chord }).curves;
      const sag = Math.max(...points.slice(1).map((p, i) => 1 - p.add(points[i]).len() / 2));
      expect(sag).toBeLessThan(chord * 1.01);
      expect(points.length).toBeLessThan(20 / Math.sqrt(chord));
    }
  });

  it("cylinder and plane: ellipse, two lines, its own rim, a line of contact", () => {
    const c = cylinder(1, 4), oblique = plane(c, across(V(1, 0, 1), O), { chord: 1e-5 }).curves;
    expect(oblique.map((q) => q.closed)).toEqual([true]);
    expect(length(oblique[0].points)).toBeCloseTo(7.640395578, 3);      // half-axes √2 and 1
    const lines = plane(c, across(V(1, 0, 0), V(0.5, 0, 0))).curves;
    expect(lines.length).toBe(2);
    for (const l of lines) expect(length(l.points)).toBeCloseTo(4, 12);
    expect(plane(c, across(Z, V(0, 0, 2))).curves.map((q) => q.closed)).toEqual([true]);
    const beside = plane(c, across(V(1, 0, 0), V(1, 0, 0)));
    expect([beside.curves.length, beside.touching.length]).toEqual([0, 1]);
    expect(beside.touching[0].point.x).toBeCloseTo(1, 9);
  });

  it("goes on over a crease, and through a saddle where two branches cross", () => {
    const roof = new NurbsSurface([[V(-1, -1, 0), V(-1, 1, 0)], [V(0, -1, 1), V(0, 1, 1)], [V(1, -1, 0), V(1, 1, 0)]], 1, 1, [0, 0, 0.5, 1, 1], [0, 0, 1, 1]);
    const { curves } = plane(roof, across(V(0, 1, 0.3), V(0, 0, 0.2)));
    expect(curves.length).toBe(1);
    expect(curves[0].points.some((p) => p.distTo(V(0, -0.24, 1)) < 1e-12)).toBe(true);   // the corner, on the ridge
    expect(length(curves[0].points)).toBeCloseTo(2 * Math.hypot(1, 1, 0.3), 12);

    const saddle = new NurbsSurface([[0, -1, 0], [1, 0, 1], [0, -1, 0]].map((r, i) => r.map((z, j) => V(i - 1, j - 1, z))), 2, 2, [0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1]);
    const cross = plane(saddle, Plane.XY()).curves;
    expect(cross.length).toBe(2);
    expect(total(cross)).toBeCloseTo(4 * Math.SQRT2, 6);
  });

  it("two spheres meet in a circle; a cylinder through a sphere in two", () => {
    const c = V(0.7, 0.1, 0.3), r = Math.sqrt(1 - c.lenSq() / 4), balls = surface(sphere(), sphere(1, c), { chord: 1e-5 });
    expect(most(balls.curves, (p) => p.len() - 1)).toBeLessThan(1e-12);
    expect(most(balls.curves, (p) => p.sub(c).len() - 1)).toBeLessThan(1e-12);
    expect(total(balls.curves)).toBeCloseTo(2 * Math.PI * r, 3);
    const pipe = surface(sphere(), cylinder(0.5, 4), { chord: 1e-5 }).curves;
    expect(pipe.map((q) => q.closed)).toEqual([true, true]);
    for (const q of pipe) expect(length(q.points)).toBeCloseTo(Math.PI, 3);
    pipe[0].uvB.forEach((q, i) => expect(cylinder(0.5, 4).getPoint(q.x, q.y).distTo(pipe[0].points[i])).toBeLessThan(1e-12));
    const apart = surface(sphere(), sphere(1, V(1.2, 1.6, 0)));
    expect([apart.curves.length, apart.touching.length]).toEqual([0, 1]);
    expect(apart.touching[0].point.distTo(V(0.6, 0.8, 0))).toBeLessThan(1e-3);
  });

  it("two equal pipes at right angles: two ellipses that cross", () => {
    const { curves } = surface(cylinder(1, 4), cylinder(1, 4, V(-2, 0, 0), V(1, 0, 0), Z), { chord: 1e-5 });
    expect(most(curves, (p) => Math.abs(p.x) - Math.abs(p.z))).toBeLessThan(1e-7);
    expect(total(curves)).toBeCloseTo(2 * 7.640395578, 2);
  });

  it("rough landscapes: the cut of two is the zero level of their difference, with no branch missed", () => {
    for (let seed = 1; seed <= 6; seed++) {
      const { over, a, b } = landscape(seed), gap = over(a.map((r, i) => r.map((z, j) => z - b[i][j])));
      const level = plane(gap, Plane.XY(), { chord: 1e-3 }).curves, cut = surface(over(a), over(b), { chord: 1e-3 }).curves;
      expect(cut.length).toBe(level.length);
      const long = (loops: Vec2[][]) => loops.reduce((s, l) => s + length(l.map((p) => V(p.x, p.y, 0))), 0);
      expect(long(cut.map((c) => c.uvA)) / long(level.map((c) => c.uv))).toBeCloseTo(1, 2);
      // Every grid cell whose corners differ in sign has a curve in it or beside it.
      const N = 60, at = level.flatMap((c) => c.uv.slice(1).flatMap((q, i) => [0, 0.25, 0.5, 0.75].map((k) => [q.x + (c.uv[i].x - q.x) * k, q.y + (c.uv[i].y - q.y) * k])));
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const signs = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([p, q]) => gap.getPoint((i + p) / N, (j + q) / N).z > 0);
        if (signs.every((s) => s === signs[0])) continue;
        expect(at.some(([u, v]) => Math.hypot(u * N - i - 0.5, v * N - j - 0.5) < 1.6)).toBe(true);
      }
    }
  });

  it("says so where there is no curve to give", () => {
    expect(() => plane(sheet(O, V(2, 0, 0), V(0, 1, 0)), Plane.XY())).toThrow(/surfacePlane: the two lie on each other over an area/);
    expect(() => surface(sphere(), sphere())).toThrow(/surfaceSurface: the two lie on each other/);
    expect(() => plane(sphere(), Plane.XY(), { chord: 0 })).toThrow(/chord and tolerance must be positive/);
  });
});

describe("TrimmedSurface", () => {
  const ring = (x: number, y: number, r: number, n = 40) => Array.from({ length: n }, (_, i) => new Vec2(x + r * Math.cos((i / n) * 2 * Math.PI), y + r * Math.sin((i / n) * 2 * Math.PI)));
  const flat = sheet(O, V(4, 0, 0), V(0, 3, 0)), ringArea = (r: number, n = 40) => 12 * (n / 2) * r * r * Math.sin((2 * Math.PI) / n);

  it("a flat sheet with holes: exact area, clean topology, holes wound either way", () => {
    const t = new TrimmedSurface(flat, { holes: [ring(0.3, 0.5, 0.1), ring(0.7, 0.5, 0.15).reverse()] }), m = t.toMesh(24, 24);
    expect(m.validate().issues).toEqual([]);
    expect(m.surfaceArea()).toBeCloseTo(12 - ringArea(0.1) - ringArea(0.15), 10);
    expect(m.eulerCharacteristic()).toBe(1 - 2);
    expect([t.contains(0.3, 0.5), t.contains(0.5, 0.5)]).toEqual([false, true]);
    for (const n of m.faceIds()) expect(m.faceNormal(n)!.z).toBeCloseTo(1, 12);
  });

  it("many random star-shaped loops: nothing folds, nothing is lost", () => {
    const rnd = createRandom(5);
    const star = (x: number, y: number, r: number, n: number) => ring(x, y, 1, n).map((p) => { const k = r * rnd.random(0.4, 1); return new Vec2(x + (p.x - x) * k, y + (p.y - y) * k); });
    const area = (l: Vec2[]) => 6 * Math.abs(l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p.x * q.y - q.x * p.y; }, 0));
    for (let k = 0; k < 60; k++) {
      const outer = star(0.5, 0.5, 0.5, 6 + (k % 20));
      const holes = [[0.42, 0.45], [0.58, 0.45], [0.5, 0.6]].map(([x, y]) => star(x, y, 0.05, 5 + (k % 9)));
      const inside = new TrimmedSurface(flat, { outer });
      const kept = holes.filter((h) => { try { new TrimmedSurface(flat, { outer, holes: [h] }).toMesh(2, 2); return h.every((p) => inside.contains(p.x, p.y)); } catch { return false; } });
      const m = new TrimmedSurface(flat, { outer, holes: kept }).toMesh(16, 12);
      expect(m.validate().issues).toEqual([]);
      expect(m.eulerCharacteristic()).toBe(1 - kept.length);
      expect(m.surfaceArea()).toBeCloseTo(area(outer) - kept.reduce((s, h) => s + area(h), 0), 9);
      expect(m.faceIds().every((f) => m.faceNormal(f)!.z > 0.99)).toBe(true);
    }
  });

  it("joins the seam and the poles: an untrimmed sphere is closed", () => {
    const m = new TrimmedSurface(sphere()).toMesh(96, 48), v = m.validate();
    expect([v.closed, v.issues, m.eulerCharacteristic()]).toEqual([true, [], 2]);
    expect(v.signedVolume! / ((4 / 3) * Math.PI)).toBeCloseTo(1, 2);
  });

  it("a pipe through a sphere: the holes fit the pipe to machine precision", () => {
    const s = sphere(), c = V(0.3, 0.4, 0), pipe = cylinder(0.3, 4, V(0.3, 0.4, -2));
    const { curves } = NurbsIntersect.surfaceSurface(s, pipe, { chord: 1e-4 });
    const m = new TrimmedSurface(s, { holes: curves.filter((q) => q.closed).map((q) => q.uvA) }).toMesh(64, 32);
    expect(m.eulerCharacteristic()).toBe(0);
    const rim = new Set(m.nodesArray().map((n) => n.id).filter((n) => m.isBoundaryNode(n)));
    expect(rim.size).toBeGreaterThan(100);
    let own = 0;                                   // corners from the curve itself; those set between them are on the sphere
    for (const n of rim) { const p = m.getPosition(n); expect(Math.abs(p.len() - 1)).toBeLessThan(1e-12); const d = Math.abs(Math.hypot(p.x - c.x, p.y - c.y) - 0.3); expect(d).toBeLessThan(2e-4); if (d < 1e-12) own++; }
    expect(own).toBeGreaterThanOrEqual(curves.reduce((k, q) => k + q.points.length - 1, 0));
  });

  it("names what it cannot use", () => {
    const bad = (loops: object, why: RegExp) => expect(() => new TrimmedSurface(flat, loops).toMesh(8, 8)).toThrow(why);
    bad({ holes: [ring(0.95, 0.5, 0.1)] }, /hole 0 has the point/);
    bad({ outer: ring(0.3, 0.3, 0.2), holes: [ring(0.7, 0.7, 0.1)] }, /hole 0 reaches outside/);
    bad({ holes: [ring(0.5, 0.5, 0.2), ring(0.6, 0.5, 0.2)] }, /cross themselves or each other/);
    bad({ outer: [new Vec2(0, 0), new Vec2(1, 1)] }, /encloses nothing/);
    expect(() => new TrimmedSurface(flat).toMesh(0, 3)).toThrow(/whole numbers/);
  });
});
