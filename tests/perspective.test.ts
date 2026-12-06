/**
 * Perspective, Photo and DepthOrder: a camera's view of 3D geometry for a 2D drawing.
 */
import { describe, it, expect } from "vitest";
import { Perspective, Photo } from "../src/core/drawing/Perspective";
import { Axonometric } from "../src/core/drawing/Axonometric";
import { DepthOrder } from "../src/core/algo/BspTree";
import { Vec3 } from "../src/core/math/vectors";

const near = (a: number, b: number, d = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(d);

/** A house the simplest way: four walls and two roof slopes that reach beyond them (Z up, ridge along x). */
const house = () => {
  const P = (x: number, y: number, z: number) => new Vec3(x, y, z);
  const W = 10, D = 8, E = 6, R = 8.8, o = 0.6, x0 = -W / 2, x1 = W / 2, y0 = -D / 2, y1 = D / 2, ze = E - o * 0.7;
  return [
    { data: "front", points: [P(x0, y0, 0), P(x1, y0, 0), P(x1, y0, E), P(x0, y0, E)] },
    { data: "back", points: [P(x1, y1, 0), P(x0, y1, 0), P(x0, y1, E), P(x1, y1, E)] },
    { data: "left", points: [P(x0, y1, 0), P(x0, y0, 0), P(x0, y0, E), P(x0, 0, R), P(x0, y1, E)] },
    { data: "right", points: [P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, E), P(x1, 0, R), P(x1, y0, E)] },
    { data: "roof front", points: [P(x0 - o, y0 - o, ze), P(x1 + o, y0 - o, ze), P(x1 + o, 0, R), P(x0 - o, 0, R)] },
    { data: "roof back", points: [P(x1 + o, y1 + o, ze), P(x0 - o, y1 + o, ze), P(x0 - o, 0, R), P(x1 + o, 0, R)] },
  ];
};

describe("Perspective", () => {
  it("puts the target in the middle and things twice as far at half the size", () => {
    const cam = new Perspective({ eye: new Vec3(0, -20, 2), target: new Vec3(0, 0, 2), focalLength: 50 });
    const c = cam.project(new Vec3(0, 0, 2))!;
    near(c.x, 0); near(c.y, 0);
    const a = cam.project(new Vec3(1, 0, 2))!, b = cam.project(new Vec3(1, 20, 2))!;
    near(a.x, 50 / 20); near(b.x, 50 / 40);
    near(cam.scaleAt(20), 2.5);
    expect(cam.project(new Vec3(0, -30, 2))).toBeNull();           // behind the camera
    near(cam.angleOfView, Photo.angleOfView(50));
  });

  it("tilting makes verticals converge, shifting the lens keeps them parallel", () => {
    const at = { eye: new Vec3(0, -12, 1.6), target: new Vec3(0, 0, 8), focalLength: 24 };
    const edge = (cam: Perspective) => [cam.project(new Vec3(4, 0, 0))!, cam.project(new Vec3(4, 0, 12))!];
    const [t0, t1] = edge(new Perspective(at));
    expect(Math.abs(t1.x)).toBeLessThan(Math.abs(t0.x) - 0.5);      // the top leans in
    const shifted = new Perspective({ ...at, verticals: "shift" });
    const [s0, s1] = edge(shifted);
    near(s0.x, s1.x);
    near(shifted.shift, 24 * Math.tan(shifted.pitch));
    const c = shifted.project(at.target)!;
    near(c.x, 0); near(c.y, 0);                                      // the target is still in the middle
  });

  it("culls, sorts far first and cuts what reaches behind the lens", () => {
    const cam = new Perspective({ eye: new Vec3(14, -20, 1.6), target: new Vec3(0, 0, 4) });
    const faces = cam.polygons(house());
    expect(faces.map((f) => f.data)).not.toContain("back");
    for (let i = 1; i < faces.length; i++) expect(faces[i - 1].depth).toBeGreaterThanOrEqual(faces[i].depth);
    // a ground that runs under the camera and behind it is cut, and the cut edge is marked
    const P = (x: number, y: number) => new Vec3(x, y, 0);
    const ground = cam.polygons([{ points: [P(-50, -50), P(50, -50), P(50, 50), P(-50, 50)], data: "ground" }]);
    expect(ground).toHaveLength(1);
    expect(ground[0].edges).toContain(false);
    expect(ground[0].points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
  });

  it("rejects a camera that looks straight down, and a lens of no length", () => {
    expect(() => new Perspective({ eye: new Vec3(0, 0, 10), target: new Vec3(0, 0, 0) })).toThrow(/above or below/);
    expect(() => new Perspective({ eye: new Vec3(0, -5, 1), target: new Vec3(0, 0, 1), focalLength: 0 })).toThrow(/positive/);
  });
});

describe("DepthOrder", () => {
  type Face = { data: string; points: Vec3[] };
  /** Where a ray meets a convex polygon (the distance along the ray), or null. */
  const hit = (from: Vec3, dir: Vec3, f: Face): number | null => {
    const n = f.points[1].sub(f.points[0]).cross(f.points[2].sub(f.points[0])).normalize();
    const den = n.dot(dir);
    if (Math.abs(den) < 1e-12) return null;
    const t = n.dot(f.points[0].sub(from)) / den;
    if (t <= 1e-9) return null;
    const q = from.add(dir.mul(t));
    for (let i = 0; i < f.points.length; i++) {
      const a = f.points[i], b = f.points[(i + 1) % f.points.length];
      if (b.sub(a).cross(q.sub(a)).dot(n) < -1e-9) return null;
    }
    return t;
  };
  /** What a ray sees first, and by how much it is nearer than the next thing behind it. */
  const first = (from: Vec3, dir: Vec3, faces: Face[]) => {
    const hits = faces.map((f) => ({ name: f.data, t: hit(from, dir, f) })).filter((h) => h.t !== null).sort((a, b) => a.t! - b.t!);
    return hits.length ? { name: hits[0].name, clear: hits.length > 1 ? hits[1].t! - hits[0].t! : Infinity } : null;
  };
  const inside = (pts: { x: number; y: number }[], p: { x: number; y: number }) => {
    let pos = 0, neg = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const c = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
      if (c > 1e-9) pos++; else if (c < -1e-9) neg++;
    }
    return !(pos && neg);
  };
  /** The share of sample rays for which the polygon painted last is not the one the ray meets first. */
  type Sample = { at: { x: number; y: number }; sees: string };
  const wrong = (drawn: { points: { x: number; y: number }[]; data: string }[], samples: Sample[]) => {
    let bad = 0;
    for (const s of samples) {
      const top = [...drawn].reverse().find((f) => inside(f.points, s.at));
      if (!top || top.data !== s.sees) bad++;
    }
    return bad / Math.max(1, samples.length);
  };
  const centre = (pts: readonly Vec3[]) => pts.reduce((a, p) => a.add(p.div(pts.length)), new Vec3(0, 0, 0));

  it("paints the nearest face last from every side, where the mean depth does not", () => {
    const order = new DepthOrder(house());
    expect(order.count).toBeGreaterThan(6);                         // the eaves were cut along the walls
    let sortedWrong = 0, checked = 0;
    for (let az = 5; az < 360; az += 20) for (const high of [1.6, 9, 25]) {
      const a = (az * Math.PI) / 180;
      const eye = new Vec3(22 * Math.cos(a), 22 * Math.sin(a), high);
      const cam = new Perspective({ eye, target: new Vec3(0, 0, 4) });
      // one ray through the middle of every piece, where it is clear what it sees first
      const samples = order.from(eye).map((piece) => {
        const c = centre(piece.points), f = first(eye, c.sub(eye).normalize(), house());
        return f && f.clear > 1e-3 ? ({ at: cam.project(c)!, sees: f.name } as Sample) : null;
      }).filter((x): x is Sample => x !== null);
      checked += samples.length;
      expect(wrong(cam.polygons(order, { cull: false }), samples)).toBe(0);
      sortedWrong += wrong(cam.polygons(house(), { cull: false }), samples);
    }
    expect(checked).toBeGreaterThan(200);
    expect(sortedWrong).toBeGreaterThan(0);                          // the reason DepthOrder exists
  });

  it("marks the edges of a cut piece that are not the face's own", () => {
    const P = (x: number, y: number, z: number) => new Vec3(x, y, z);
    const order = new DepthOrder([
      { data: "wall", points: [P(0, 0, 0), P(4, 0, 0), P(4, 0, 3), P(0, 0, 3)] },
      { data: "floor", points: [P(0, -2, 1), P(4, -2, 1), P(4, 2, 1), P(0, 2, 1)] },
    ]);
    // the first polygon's plane divides the others: the floor is cut along the wall, the wall is whole
    const pieces = order.from(new Vec3(2, -10, 5));
    const floor = pieces.filter((p) => p.data === "floor");
    expect(floor).toHaveLength(2);
    for (const p of floor) { expect(p.cut).toBe(true); expect(p.edges.filter((e) => !e)).toHaveLength(1); }
    const wall = pieces.filter((p) => p.data === "wall");
    expect(wall).toHaveLength(1);
    expect(wall[0].edges.every(Boolean)).toBe(true);
    // far to near from the front: the floor behind the wall, the wall, the floor in front of it
    expect(pieces.map((p) => p.data)).toEqual(["floor", "wall", "floor"]);
    expect(pieces[0].points.every((q) => q.y >= -1e-9)).toBe(true);
    expect(order.from(new Vec3(2, 10, 5))[0].points.every((q) => q.y <= 1e-9)).toBe(true);
  });

  it("orders a parallel view too: Axonometric takes it in place of a list", () => {
    const order = new DepthOrder(house());
    for (const azimuth of [250, 290, 20, 135]) {
      const axo = new Axonometric({ azimuth, elevation: 5 });
      const samples = order.along(axo.forward).map((piece) => {
        const c = centre(piece.points), f = first(c.sub(axo.forward.mul(1000)), axo.forward, house());
        return f && f.clear > 1e-3 ? ({ at: axo.project(c), sees: f.name } as Sample) : null;
      }).filter((x): x is Sample => x !== null);
      const faces = axo.polygons(order, { cull: false });
      expect(wrong(faces, samples)).toBe(0);
      expect(faces.every((f) => f.edges && f.edges.length === f.points.length)).toBe(true);
    }
    expect(new Axonometric({ azimuth: 250, elevation: 5 }).polygons(order).map((f) => f.data)).not.toContain("back");
  });
});

describe("Photo", () => {
  it("angle of view and depth of field", () => {
    near(Photo.angleOfView(18), 90);
    expect(Photo.angleOfView(35)).toBeGreaterThan(54);
    expect(Photo.angleOfView(35)).toBeLessThan(55);
    const H = Photo.hyperfocal(35, 8);                              // 35²/(8·0.03) + 35 mm
    near(H, (1225 / 0.24 + 35) / 1000);
    const atH = Photo.depthOfField(35, 8, H);
    expect(atH.far).toBe(Infinity);
    near(atH.near, H / 2, 0.01);
    const close = Photo.depthOfField(85, 1.8, 3);
    expect(close.near).toBeLessThan(3);
    expect(close.far).toBeGreaterThan(3);
    expect(close.far - close.near).toBeLessThan(0.2);
  });

  it("blur is nothing in focus and the limit of sharpness at the edge of the depth of field", () => {
    near(Photo.blur(50, 2.8, 4, 4), 0);
    const dof = Photo.depthOfField(50, 2.8, 4);
    near(Photo.blur(50, 2.8, 4, dof.near), 0.03, 1e-3);
    near(Photo.blur(50, 2.8, 4, dof.far), 0.03, 1e-3);
  });

  it("exposure: the sunny 16 rule, and a grey filter for a long time by day", () => {
    near(Photo.exposureValue(16, 1 / 128), 15);
    near(Photo.iso(16, 1 / 128, 15), 100);
    near(Photo.iso(16, 1 / 128, 13), 400);                           // two stops less light
    expect(Math.log2(100 / Photo.iso(8, 60, 15))).toBeGreaterThan(14);   // a minute at f/8 in the sun
  });
});
