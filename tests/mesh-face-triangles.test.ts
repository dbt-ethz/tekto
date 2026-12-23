import { describe, it, expect } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { faceTriangles } from "../src/kernel/geometry/mesh/faceTriangles";

const flat = (pts: number[][], place: (x: number, y: number) => Vec3 = (x, y) => new Vec3(x, y, 0)) => {
  const m = new Mesh();
  m.addFace(pts.map(([x, y]) => m.addNode(place(x, y))));
  return m;
};
/** Unsigned area of every triangle: more than the face's own where a triangle lies outside it. */
const covered = (m: Mesh) => {
  const t = faceTriangles(m), p = (i: number) => m.nodesArray()[t[i]].position;
  let sum = 0;
  for (let i = 0; i < t.length; i += 3) sum += p(i + 1).sub(p(i)).cross(p(i + 2).sub(p(i))).len() / 2;
  return sum;
};
const L = [[0, 3], [0, 0], [3, 0], [3, 1], [1, 1], [1, 3]];      // the fan from the first corner leaves the L
const COMB = [[0, 0], [7, 0], [7, 3], [6, 3], [6, 1], [5, 1], [5, 3], [4, 3], [4, 1], [3, 1], [3, 3], [2, 3], [2, 1], [1, 1], [1, 3], [0, 3]];

describe("faceTriangles", () => {
  it("covers a concave face once, from any first corner, either winding, any plane", () => {
    const planes = [(x: number, y: number) => new Vec3(x, y, 0), (x: number, y: number) => new Vec3(0, x, y),
      (x: number, y: number) => new Vec3(y, 0, x), (x: number, y: number) => new Vec3(x + y, x - y, 2 * x).mul(1 / Math.sqrt(2))];
    for (const [ring, area] of [[L, 5], [COMB, 15]] as const) {
      for (let first = 0; first < ring.length; first++) for (const back of [false, true]) planes.forEach((place, i) => {
        const pts = [...ring.slice(first), ...ring.slice(0, first)];
        const m = flat(back ? pts.reverse() : pts, place);
        expect(covered(m)).toBeCloseTo(i < 3 ? area : area * Math.sqrt(3), 9);   // the last plane stretches x by √3
        expect(faceTriangles(m).length).toBe((ring.length - 2) * 3);
      });
    }
  });

  it("keeps a corner in the middle of a straight side", () => {
    const m = flat([[0, 3], [0, 1.5], [0, 0], [1, 0], [3, 0], [3, 1], [2, 1], [1, 1], [1, 3]]);
    expect(covered(m)).toBeCloseTo(5, 12);
    expect(new Set(faceTriangles(m)).size).toBe(9);
  });

  it("leaves triangles, convex faces and faces that cross themselves as mesh.indices has them", () => {
    const box = MeshFactory.box(1, 2, 3);
    expect(faceTriangles(box)).toBe(box.indices);
    const bow = flat([[0, 0], [2, 2], [2, 0], [0, 1]]);
    expect([...faceTriangles(bow)].length).toBe(6);
  });

  it("only touches the concave faces of a mesh, and keeps the order of faces", () => {
    const m = MeshFactory.extrude(L.map(([x, y]) => new Vec3(x, y, 0)), new Vec3(0, 0, 0.5));
    expect(covered(m)).toBeCloseTo(16, 12);
    expect([...faceTriangles(m).slice(0, 36)]).toEqual([...m.indices.slice(0, 36)]);
  });
});
