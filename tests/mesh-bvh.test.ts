import { describe, expect, it } from "vitest";
import { AABB } from "../src/kernel/geometry/AABB";
import { Ray } from "../src/kernel/geometry/Ray";
import { Triangle } from "../src/kernel/geometry/Triangle";
import { MeshBvh } from "../src/kernel/geometry/mesh/MeshBvh";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { createRandom } from "../src/kernel/math/random";
import { Vec3 } from "../src/kernel/math/vectors";

const rnd = createRandom(7);
const point = (r: number) => new Vec3(rnd.random(-r, r), rnd.random(-r, r), rnd.random(-r, r));

/** The mesh's triangles as objects: the slow answer to compare with. */
function triangles(m: Mesh): Triangle[] {
  const out: Triangle[] = [];
  for (let t = 0; t < m.triangleCount; t++) out.push(new Triangle(...m.getTrianglePositions(t)));
  return out;
}

const bumpy = () => {
  const m = MeshFactory.sphere(1, 40, 24);
  m.mapPositions((x, y, z) => { const k = 1 + 0.25 * Math.sin(5 * x) * Math.cos(4 * y); return [x * k, y * k, z * k]; });
  return m;
};

describe("MeshBvh against every triangle in turn", () => {
  for (const [name, mesh] of [["bumpy sphere", bumpy()], ["torus", MeshFactory.torus(1, 0.35, 32, 14)], ["box of quads", MeshFactory.box(1.5, 1, 0.7)]] as const) {
    it(`${name}: the nearest point`, () => {
      const bvh = new MeshBvh(mesh), all = triangles(mesh);
      for (let i = 0; i < 300; i++) {
        const p = point(2), r = bvh.closestPoint(p)!;
        const slow = Math.min(...all.map((t) => t.closestPointTo(p).distTo(p)));
        expect(r.distance).toBeCloseTo(slow, 10);
        expect(r.point.distTo(p)).toBeCloseTo(r.distance, 10);
        expect(bvh.facesWithin(r.point, 1e-9)).toContain(r.face);
      }
    });

    it(`${name}: the first hit and all hits of a ray`, () => {
      const bvh = new MeshBvh(mesh), all = triangles(mesh);
      let hits = 0;
      for (let i = 0; i < 300; i++) {
        const o = point(2), ray = new Ray(o, point(1).sub(o).normalize());
        const slow = all.map((t) => ray.intersectTriangle(t)?.t).filter((t): t is number => t !== undefined).sort((a, b) => a - b);
        const first = bvh.raycast(ray), every = bvh.raycastAll(ray);
        expect(every.length).toBe(slow.length);
        every.forEach((h, k) => expect(h.distance).toBeCloseTo(slow[k], 9));
        expect(first?.distance).toBe(every[0]?.distance);
        if (first) { hits++; expect(first.point.distTo(ray.at(first.distance))).toBeLessThan(1e-9); }
      }
      expect(hits).toBeGreaterThan(80);
    });
  }

  it("faces within a radius and in a box", () => {
    const mesh = MeshFactory.torus(1, 0.35, 24, 12), bvh = new MeshBvh(mesh);
    const perFace = (test: (t: Triangle) => boolean) => mesh.faceIds().filter((f) => {
      const n = mesh.faceNodes(f).map((v) => mesh.getPosition(v));
      for (let i = 1; i + 1 < n.length; i++) if (test(new Triangle(n[0], n[i], n[i + 1]))) return true;
      return false;
    });
    for (let i = 0; i < 60; i++) {
      const p = point(1.4), r = rnd.random(0.05, 0.5);
      expect(bvh.facesWithin(p, r)).toEqual(perFace((t) => t.closestPointTo(p).distTo(p) <= r));
      const q = p.add(new Vec3(rnd.random(0.6), rnd.random(0.6), rnd.random(0.6))), box = new AABB(p, q);
      // Slow and approximate: sample the triangle. Every face a sample finds must be reported …
      const found = bvh.facesInBox(box);
      const sampled = perFace((t) => {
        for (let a = 0; a <= 12; a++) for (let b = 0; a + b <= 12; b++) {
          if (box.containsPoint(t.a.mul(1 - (a + b) / 12).add(t.b.mul(a / 12)).add(t.c.mul(b / 12)))) return true;
        }
        return false;
      });
      for (const f of sampled) expect(found).toContain(f);
      // … and what is reported beyond them lies at the box's edge, not somewhere else.
      expect(found.length).toBeLessThanOrEqual(sampled.length * 1.5 + 6);
    }
  });
});

describe("MeshBvh inside test", () => {
  it("agrees with the shape on a torus, a box and a subdivided solid", () => {
    const torus = new MeshBvh(MeshFactory.torus(1, 0.35, 96, 48)), box = new MeshBvh(MeshFactory.box(1, 1, 1));
    let inside = 0;
    for (let i = 0; i < 4000; i++) {
      const p = point(1.4), d = Math.hypot(Math.hypot(p.x, p.z) - 1, p.y) - 0.35;
      if (Math.abs(d) > 0.004) { expect(torus.contains(p)).toBe(d < 0); if (d < 0) inside++; }
      const q = point(0.8);
      expect(box.contains(q)).toBe(Math.max(Math.abs(q.x), Math.abs(q.y), Math.abs(q.z)) < 0.5);
      expect(Math.abs(torus.windingNumber(p) - (d < 0 ? 1 : 0)) < 0.05 || Math.abs(d) <= 0.004).toBe(true);
    }
    expect(inside).toBeGreaterThan(200);
  });

  it("points in line with edges and corners, which trip a counted ray", () => {
    const bvh = new MeshBvh(MeshFactory.box(2, 2, 2));
    for (const p of [new Vec3(0, 0, 0), new Vec3(0.5, 0.5, 0.5), new Vec3(-0.5, 0.5, 0), new Vec3(0, 0, 0.99999)]) expect(bvh.contains(p)).toBe(true);
    for (const p of [new Vec3(3, 1, 1), new Vec3(-3, 1, 0), new Vec3(1.00001, 0, 0), new Vec3(2, 2, 2)]) expect(bvh.contains(p)).toBe(false);
  });

  it("a cavity is outside; faces pointing inward still have an inside; a small gap doesn't matter", () => {
    const shell = MeshFactory.sphere(1, 32, 20), cavity = MeshFactory.sphere(0.5, 32, 20);
    for (const f of cavity.faceIds()) cavity.reverseFace(f);
    const hollow = new MeshBvh(shell.clone().merge(cavity));
    expect(hollow.contains(new Vec3(0, 0, 0))).toBe(false);
    expect(hollow.contains(new Vec3(0.75, 0, 0))).toBe(true);

    const inward = shell.clone();
    for (const f of inward.faceIds()) inward.reverseFace(f);
    expect(new MeshBvh(inward).contains(new Vec3(0.2, 0, 0))).toBe(true);
    expect(new MeshBvh(inward).windingNumber(new Vec3(0.2, 0, 0))).toBeCloseTo(-1, 1);

    const gap = shell.clone();
    gap.removeFace(100); gap.removeFace(101);
    expect(new MeshBvh(gap).contains(new Vec3(0.2, 0, 0))).toBe(true);
    expect(new MeshBvh(gap).contains(new Vec3(1.2, 0, 0))).toBe(false);
  });

  it("signedDistance is negative inside", () => {
    const bvh = new MeshBvh(MeshFactory.box(2, 2, 2));
    expect(bvh.signedDistance(new Vec3(0.9, 0, 0))).toBeCloseTo(-0.1, 12);
    expect(bvh.signedDistance(new Vec3(1.5, 0, 0))).toBeCloseTo(0.5, 12);
  });
});

describe("MeshBvh rays at the hard places", () => {
  it("through edges, corners and diagonals: one crossing in, one out", () => {
    const m = MeshFactory.box(2, 2, 2), bvh = new MeshBvh(m);
    for (const [x, y] of [[0, 0], [0.5, 0.5], [-0.5, 0.5], [0.25, -0.25]]) {     // on the quads' diagonals
      const hits = bvh.raycastAll(new Ray(new Vec3(x, y, 5), new Vec3(0, 0, -1)));
      expect(hits.map((h) => [h.distance, h.entering])).toEqual([[4, true], [6, false]]);
      expect(hits[0].normal.z).toBe(1);
    }
    const through = bvh.raycastAll(new Ray(new Vec3(3, 3, 3), new Vec3(-1, -1, -1)));     // corner to corner
    expect(through.map((h) => h.entering)).toEqual([true, false]);
    expect(through[0].distance).toBeCloseTo(2 * Math.sqrt(3), 12);
  });

  it("aimed exactly at the nodes and edge middles of a closed mesh, no ray gets through", () => {
    const m = bumpy(), bvh = new MeshBvh(m), eye = new Vec3(0.05, 0.02, -0.03);
    const targets = [...m.nodesArray().map((n) => n.position), ...m.edgesArray().map((e) => m.getPosition(e.nodes[0]).lerp(m.getPosition(e.nodes[1]), 0.5))];
    for (const t of targets) expect(bvh.raycast(new Ray(eye, t.sub(eye)))).not.toBeNull();
  });

  it("maxDistance, a direction of any length, and an origin on the surface", () => {
    const bvh = new MeshBvh(MeshFactory.box(2, 2, 2)), down = new Ray(new Vec3(0.1, 0.2, 5), new Vec3(0, 0, -10));
    expect(bvh.raycast(down)!.distance).toBe(4);
    expect(bvh.raycast(down, 3.9)).toBeNull();
    expect(bvh.raycastAll(down, 4.5).length).toBe(1);
    expect(bvh.raycast(new Ray(new Vec3(0.1, 0.2, 1), new Vec3(0, 0, -1)))!.distance).toBe(0);
    expect(bvh.closestPoint(new Vec3(0, 0, 3), 1.5)).toBeNull();
    expect(bvh.closestPoint(new Vec3(0, 0, 3), 2)!.distance).toBe(2);
  });
});

describe("MeshBvh and the mesh it was built on", () => {
  it("names faces by id: polygons, and a mesh with faces removed", () => {
    const m = MeshFactory.box(2, 2, 2), bvh = new MeshBvh(m);
    const top = bvh.raycast(new Ray(new Vec3(0.3, 5, 0.6), new Vec3(0, -1, 0)))!.face;
    expect(m.faceNodes(top).every((n) => m.getPosition(n).y === 1)).toBe(true);
    m.removeFace(top);
    const again = new MeshBvh(m);
    expect(again.triangleCount).toBe(10);
    const floor = again.raycast(new Ray(new Vec3(0.3, 5, 0.6), new Vec3(0, -1, 0)))!;
    expect(floor.distance).toBe(6);
    expect(m.isFaceAlive(floor.face)).toBe(true);
  });

  it("sees a concave face as it is, not the fan that reaches past its outline", () => {
    const outline = [[0, 3], [0, 0], [3, 0], [3, 1], [1, 1], [1, 3]].map(([x, y]) => new Vec3(x, y, 0));
    const bvh = new MeshBvh(MeshFactory.extrude(outline, new Vec3(0, 0, 0.5)));
    const down = (x: number, y: number) => bvh.raycastAll(new Ray(new Vec3(x, y, 5), new Vec3(0, 0, -1))).length;
    expect([down(1.4, 1.3), down(0.4, 2.2), down(2.2, 0.4)]).toEqual([0, 2, 2]);
    expect(bvh.closestPoint(new Vec3(1.4, 1.3, 0.5))!.distance).toBeCloseTo(0.3, 12);
    expect([bvh.contains(new Vec3(1.4, 1.3, 0.25)), bvh.contains(new Vec3(0.5, 0.5, 0.25))]).toEqual([false, true]);
  });

  it("is a snapshot; many equal faces and an empty mesh are fine; bad input is named", () => {
    const m = MeshFactory.box(2, 2, 2), bvh = new MeshBvh(m);
    m.translate(100, 0, 0);
    expect(bvh.contains(new Vec3(0, 0, 0))).toBe(true);

    const pile = new Mesh();
    for (let i = 0; i < 50; i++) pile.addTriangle(pile.addNode(new Vec3(0, 0, 0)), pile.addNode(new Vec3(1, 0, 0)), pile.addNode(new Vec3(0, 1, 0)));
    expect(new MeshBvh(pile).closestPoint(new Vec3(0.2, 0.2, 1))!.distance).toBe(1);
    expect(new MeshBvh(pile).facesWithin(new Vec3(0, 0, 0), 0.1).length).toBe(50);

    const none = new MeshBvh(new Mesh());
    expect([none.closestPoint(Vec3.zero()), none.raycast(new Ray(Vec3.zero(), Vec3.unitX())), none.contains(Vec3.zero()), none.facesWithin(Vec3.zero(), 9).length]).toEqual([null, null, false, 0]);

    expect(() => bvh.closestPoint(new Vec3(NaN, 0, 0))).toThrow(/closestPoint.*not finite/);
    expect(() => bvh.raycast(new Ray(Vec3.zero(), Vec3.zero()))).toThrow(/needs a direction/);
    m.positions[0] = NaN;
    expect(() => new MeshBvh(m)).toThrow(/finite position/);
  });
});
