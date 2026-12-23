import { beforeAll, describe, expect, it } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { BspTree } from "../src/kernel/algo/BspTree";
import { Plane } from "../src/kernel/geometry/Plane";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshBool } from "../src/kernel/geometry/mesh/MeshBool";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { MeshTransform } from "../src/kernel/geometry/mesh/MeshTransform";

const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => {
  const m = MeshFactory.box(w, h, d);
  m.translate(x, y, z);
  return m;
};
const expectSolid = (m: Mesh) => {
  const v = m.validate();
  expect(v.issues).toEqual([]);
  expect(v.closed).toBe(true);
};

describe("MeshBool", () => {
  let bool: MeshBool;
  beforeAll(async () => { bool = await MeshBool.load(); });

  it("boxes: exact volumes, closed results, inputs untouched", () => {
    const a = box(1, 1, 1), b = box(1, 1, 1, 0.5, 0.5, 0.5);
    for (const [m, volume] of [[bool.union(a, b), 1.875], [bool.subtract(a, b), 0.875], [bool.intersect(a, b), 0.125]] as const) {
      expectSolid(m);
      expect(m.volume()).toBeCloseTo(volume, 12);
    }
    expect(a.volume()).toBe(1);
    expect(a.faceCount).toBe(6);
  });

  it("faces that coincide: a slot through both sides, two boxes side by side", () => {
    const slot = bool.subtract(box(1, 1, 1), box(0.5, 1, 0.5));
    expectSolid(slot);
    expect(slot.volume()).toBeCloseTo(0.75, 12);
    const pair = bool.union(box(1, 1, 1), box(1, 1, 1, 1));
    expectSolid(pair);
    expect(pair.volume()).toBeCloseTo(2, 12);
  });

  it("64 holes in one call", () => {
    const holes = Array.from({ length: 64 }, (_, i) => box(0.6, 1, 0.6, -4.4 + (i % 8) * 1.25, 0, -4.4 + Math.floor(i / 8) * 1.25));
    const panel = bool.subtract(box(10, 0.2, 10), ...holes);
    expectSolid(panel);
    expect(panel.volume()).toBeCloseTo(20 - 64 * 0.6 * 0.6 * 0.2, 10);
    expect(panel.eulerCharacteristic()).toBe(2 - 2 * 64);   // 64 tunnels
  });

  it("two spheres of 100,000 triangles each: closed, and the volumes add up", () => {
    const a = MeshFactory.sphere(0.7, 320, 160), b = MeshFactory.sphere(0.7, 320, 160);
    b.translate(0.5, 0.03, 0.02);
    const [u, d, i] = [bool.union(a, b), bool.subtract(a, b), bool.intersect(a, b)];
    for (const m of [u, d, i]) expectSolid(m);
    expect(u.volume()).toBeCloseTo(2 * a.volume() - i.volume(), 9);
    expect(d.volume()).toBeCloseTo(a.volume() - i.volume(), 9);
  }, 30_000);

  it("agrees with BspTree", () => {
    const a = MeshFactory.sphere(0.7, 16, 10), b = box(0.9, 0.8, 0.7, 0.4, 0.1, 0.2);
    const tree = (m: Mesh) => { const { positions, indices } = m.toMeshData(); return BspTree.fromMesh(positions, indices); };
    const { positions, indices } = BspTree.subtract(tree(a), tree(b)).toMesh();
    expect(bool.subtract(a, b).volume()).toBeCloseTo(new Mesh(positions, indices).volume(), 5);
  });

  it("splits by a plane: front is the side its normal points to", () => {
    const { front, back } = bool.split(box(2, 1, 1), Plane.fromPointNormal(new Vec3(0.5, 0, 0), new Vec3(1, 0, 0)));
    expectSolid(front);
    expectSolid(back);
    expect(front.volume()).toBeCloseTo(0.5, 12);
    expect(front.bounds().min.x).toBeCloseTo(0.5, 12);
    expect(back.volume()).toBeCloseTo(1.5, 12);
  });

  it("nothing left is a mesh with no faces", () => {
    expect(bool.intersect(box(1, 1, 1), box(1, 1, 1, 5)).faceCount).toBe(0);
    expect(bool.subtract(box(1, 1, 1), box(2, 2, 2)).faceCount).toBe(0);
    expect(bool.union().faceCount).toBe(0);
  });

  it("joins faces that don't share their corners, as an STL has them", () => {
    const { positions, indices } = box(1, 1, 1).toMeshData();
    const soup = new Mesh(Array.from(indices).flatMap((i) => [...positions.slice(i * 3, i * 3 + 3)]), Array.from(indices, (_, i) => i));
    expect(soup.validate().closed).toBe(false);
    expect(bool.subtract(soup, box(1, 1, 1, 0.5)).volume()).toBeCloseTo(0.5, 6);
  });

  it("a mesh with removed parts", () => {
    const two = box(1, 1, 1).merge(box(1, 1, 1, 3));
    for (const f of [...two.faces()]) if (f.nodes.every((n) => two.node(n)!.position.x > 2)) two.removeFace(f.id);
    expect(bool.union(two, box(1, 1, 1, 1)).volume()).toBeCloseTo(2, 12);
  });

  it("says which mesh is not a solid, and why", () => {
    const open = box(1, 1, 1);
    open.removeFace(0);
    expect(() => bool.subtract(box(2, 2, 2), open)).toThrow(/MeshBool\.subtract: mesh 2 of 2 is not a solid: 4 open edges/);
    const flipped = box(1, 1, 1);
    MeshTransform.flipFaces(flipped);
    expect(() => bool.union(flipped)).toThrow(/mesh 1 of 1 is inside-out/);
  });

  it("does not run out of memory over many calls", () => {
    const a = MeshFactory.sphere(1, 48, 24), b = box(1, 1, 1);
    for (let i = 0; i < 400; i++) bool.subtract(a, b);
    expect(bool.subtract(a, b).faceCount).toBeGreaterThan(0);
  }, 30_000);
});
