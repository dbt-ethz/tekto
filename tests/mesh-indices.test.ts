import { describe, it, expect } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";

const flat = (pts: number[][], place: (x: number, y: number) => Vec3 = (x, y) => new Vec3(x, y, 0)) => {
  const m = new Mesh();
  m.addFace(pts.map(([x, y]) => m.addNode(place(x, y))));
  return m;
};
/** Unsigned area of every triangle: more than the face's own where a triangle lies outside it. */
const covered = (m: Mesh) => {
  const t = m.indices, p = (i: number) => m.nodesArray()[t[i]].position;
  let sum = 0;
  for (let i = 0; i < t.length; i += 3) sum += p(i + 1).sub(p(i)).cross(p(i + 2).sub(p(i))).len() / 2;
  return sum;
};
const L = [[0, 3], [0, 0], [3, 0], [3, 1], [1, 1], [1, 3]];      // the fan from the first corner leaves the L
const COMB = [[0, 0], [7, 0], [7, 3], [6, 3], [6, 1], [5, 1], [5, 3], [4, 3], [4, 1], [3, 1], [3, 3], [2, 3], [2, 1], [1, 1], [1, 3], [0, 3]];

describe("Mesh.indices", () => {
  it("covers a concave face once, from any first corner, either winding, any plane", () => {
    const planes = [(x: number, y: number) => new Vec3(x, y, 0), (x: number, y: number) => new Vec3(0, x, y),
      (x: number, y: number) => new Vec3(y, 0, x), (x: number, y: number) => new Vec3(x + y, x - y, 2 * x).mul(1 / Math.sqrt(2))];
    for (const [ring, area] of [[L, 5], [COMB, 15]] as const) {
      for (let first = 0; first < ring.length; first++) for (const back of [false, true]) planes.forEach((place, i) => {
        const pts = [...ring.slice(first), ...ring.slice(0, first)];
        const m = flat(back ? pts.reverse() : pts, place);
        expect(covered(m)).toBeCloseTo(i < 3 ? area : area * Math.sqrt(3), 9);   // the last plane stretches x by √3
        expect(m.indices.length).toBe((ring.length - 2) * 3);
      });
    }
  });

  it("keeps a corner in the middle of a straight side", () => {
    const m = flat([[0, 3], [0, 1.5], [0, 0], [1, 0], [3, 0], [3, 1], [2, 1], [1, 1], [1, 3]]);
    expect(covered(m)).toBeCloseTo(5, 12);
    expect(new Set(m.indices).size).toBe(9);
  });

  it("fans what a fan is right for: convex faces, a concave one seen whole from its first corner, a crossed outline", () => {
    const fan = (m: Mesh) => m.facesArray().flatMap((f) => f.nodes.slice(2).flatMap((id, i) => [f.nodes[0], f.nodes[i + 1], id]));
    const arrow = [[0, 0], [3, -1], [1, 0], [3, 1]];           // concave at its third corner
    const bow = [[0, 0], [2, 2], [2, 0], [0, 1]];
    const warped = new Mesh();
    warped.addFace([[0, 0, 0], [1, 0, 0.4], [1, 1, 0], [0, 1, 0.4]].map(([x, y, z]) => warped.addNode(new Vec3(x, y, z))));
    const round = Array.from({ length: 60 }, (_, i) => [Math.cos(i * Math.PI / 30), Math.sin(i * Math.PI / 30)]);
    for (const m of [flat(arrow), flat(bow), flat(round), warped, MeshFactory.box(1, 2, 3), MeshFactory.subdivide(MeshFactory.box(1, 2, 3))]) {
      expect([...m.indices]).toEqual(fan(m));
    }
    // From its second corner the arrow's fan folds over: the other diagonal.
    expect(covered(flat([...arrow.slice(1), arrow[0]]))).toBeCloseTo(1, 12);
  });

  it("cuts only the concave faces of a mesh, in the order of the faces, so that areas are right", () => {
    const m = MeshFactory.extrude(L.map(([x, y]) => new Vec3(x, y, 0)), new Vec3(0, 0, 0.5));
    expect(m.surfaceArea()).toBeCloseTo(16, 12);
    expect(m.volume()).toBeCloseTo(2.5, 12);
    let at = 0;
    for (const f of m.faces()) for (let t = 0; t < f.nodes.length - 2; t++, at += 3) for (let i = 0; i < 3; i++) expect(f.nodes).toContain(m.indices[at + i]);
    expect(at).toBe(m.indices.length);
    const tri = MeshFactory.triangulate(m);
    expect(tri.faceCount).toBe(m.triangleCount);
    expect(tri.surfaceArea()).toBeCloseTo(16, 12);
    expect(tri.validate().issues).toEqual([]);
  });

  it("follows the positions, however they change, and leaves arrays already handed out alone", () => {
    const start = [[0, 0], [2, 0], [2, 2], [0, 2]], dent = new Vec3(1.5, 0.5, 0);        // a square, its second corner pushed in
    const moves: ((m: Mesh) => void)[] = [
      (m) => m.setPosition(1, dent),
      (m) => { m.node(1)!.position = dent; },
      (m) => m.mapPositions((x, y, z, i) => (i === 1 ? [0.5, 0.5, 0] : [x, y, z])),
      (m) => { m.positions[3] = 0.5; m.positions[4] = 0.5; m.markPositionsChanged(); },
    ];
    for (const move of moves) {
      const m = flat(start), before = m.indices, copy = [...before];
      move(m);
      const p = m.getPosition(1);
      expect(covered(m)).toBeCloseTo(Math.abs(p.x * 2 + 4 - 2 * p.y) / 2, 12);
      expect([...before]).toEqual(copy);
      m.setPosition(1, new Vec3(2, 0, 0));
      expect([...m.indices]).toEqual(copy);
    }
  });

  it("is kept where positions cannot matter or changed nothing", () => {
    const quads = MeshFactory.box(1, 2, 3), tris = MeshFactory.triangulate(quads);
    for (const m of [quads, tris]) {
      const before = m.indices;
      m.mapPositions((x, y, z) => [x + 1, y * 2, z]);
      m.setPosition(0, m.getPosition(0).add(new Vec3(-0.1, 0, 0)));
      expect(m.indices).toBe(before);
    }
  });

  it("cuts a cap of 3000 corners in reasonable time", () => {
    const gear = Array.from({ length: 3000 }, (_, i) => { const r = i % 4 < 2 ? 10 : 9, a = i / 3000 * 2 * Math.PI; return [r * Math.cos(a), r * Math.sin(a)]; });
    const want = Math.abs(gear.reduce((s, [x, y], i) => { const [u, v] = gear[(i + 1) % 3000]; return s + x * v - u * y; }, 0)) / 2;
    const m = flat(gear), t = performance.now(), area = m.surfaceArea();
    expect(performance.now() - t).toBeLessThan(3000);
    expect(area).toBeCloseTo(want, 8);
  });
});
