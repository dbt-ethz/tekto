import { describe, expect, it } from "vitest";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshCleanup } from "../src/kernel/geometry/mesh/MeshCleanup";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";
import { MeshRemesh } from "../src/kernel/geometry/mesh/MeshRemesh";
import { Projector } from "../src/kernel/geometry/mesh/remesh/Projector";
import { MeshTransform } from "../src/kernel/geometry/mesh/MeshTransform";
import { createRandom } from "../src/kernel/math/random";
import { Vec3 } from "../src/kernel/math/vectors";
import { MarchingCubes, VoxelGrid } from "../src/kernel/voxel";
import { SdfOps, SdfSphere, SdfTorus } from "../src/kernel/sdf";

const bumpy = (a = 120, b = 60) => {
  const m = MeshFactory.sphere(1, a, b);
  m.mapPositions((x, y, z) => { const k = 1 + 0.2 * Math.sin(5 * x) * Math.cos(4 * y); return [x * k, y * k, z * k]; });
  return m;
};
const ell = () => MeshFactory.extrude([[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]].map(([x, y]) => new Vec3(x, y, 0)), new Vec3(0, 0, 0.5));

/** Edge lengths, and the share of them within a third of `length`. */
function edges(m: Mesh, length: number) {
  const l = m.edgesArray().map((e) => m.getPosition(e.nodes[0]).distTo(m.getPosition(e.nodes[1])));
  return { near: l.filter((x) => x > length * 0.66 && x < length * 1.34).length / l.length, max: Math.max(...l), mean: l.reduce((a, b) => a + b, 0) / l.length };
}

/** The furthest a surface strays from another, sampled at its nodes, edge middles and face middles. */
function strays(m: Mesh, from: Mesh): number {
  const p = new Projector(from.positions, from.indices, new Uint8Array(from.triangleCount), 1);
  let worst = 0;
  for (let t = 0; t < m.triangleCount; t++) {
    const [a, b, c] = m.getTrianglePositions(t);
    for (const q of [a, a.lerp(b, 0.5), b.lerp(c, 0.5), c.lerp(a, 0.5), a.add(b).add(c).div(3)]) worst = Math.max(worst, p.nearest(0, q.x, q.y, q.z));
  }
  return Math.sqrt(worst);
}

/** A sound solid still, of the same genus. */
function expectSolid(out: Mesh, like: Mesh) {
  const v = out.validate();
  expect(v.issues).toEqual([]);
  expect(v.closed).toBe(true);
  expect(out.eulerCharacteristic()).toBe(like.eulerCharacteristic());
}

describe("MeshRemesh.isotropic", () => {
  for (const [name, mesh, length, volume] of [
    ["a sphere, finer", MeshFactory.sphere(1, 64, 40), 0.08, 0.004],
    ["a sphere, coarser", MeshFactory.sphere(1, 200, 100), 0.2, 0.02],
    ["a bumpy form", bumpy(), 0.06, 0.004],
    ["a torus", MeshFactory.torus(1, 0.35, 64, 32), 0.06, 0.006],
  ] as const) {
    it(`${name}: closed, even triangles, volume within ${volume * 100} %`, () => {
      const out = MeshRemesh.isotropic(mesh, { length });
      expectSolid(out, mesh);
      expect(Math.abs(out.volume() / mesh.volume() - 1)).toBeLessThan(volume);
      expect(edges(out, length).near).toBeGreaterThan(0.98);
      let sharp = 0;
      for (let t = 0; t < out.triangleCount; t++) {
        const [a, b, c] = out.getTrianglePositions(t);
        const angle = (p: Vec3, q: Vec3, r: Vec3) => Math.acos(q.sub(p).normalize().dot(r.sub(p).normalize()));
        if (Math.min(angle(a, b, c), angle(b, c, a), angle(c, a, b)) < Math.PI / 9) sharp++;
      }
      expect(sharp).toBeLessThanOrEqual(out.triangleCount * 0.002);
    });
  }

  it("keeps creases and corners: flat-sided forms keep their volume and area exactly", () => {
    // The L's caps are concave faces: 5 each, with 12 × 0.5 of sides.
    for (const [mesh, length, area] of [[MeshFactory.box(2, 1, 0.05), 0.1, 4.3], [ell(), 0.15, 16], [MeshFactory.box(1, 1, 1), 0.4, 6]] as const) {
      const out = MeshRemesh.isotropic(mesh, { length });
      expectSolid(out, mesh);
      expect(out.volume()).toBeCloseTo(mesh.volume(), 9);
      expect(out.surfaceArea()).toBeCloseTo(area, 9);
      const nodes = out.nodesArray().map((n) => n.position);
      for (const n of mesh.nodesArray()) expect(nodes.some((p) => p.distTo(n.position) < 1e-12)).toBe(true);
    }
  });

  it("puts every node on the input, and leaves the input as it is", () => {
    const mesh = bumpy(), before = mesh.positions.slice(), out = MeshRemesh.isotropic(mesh, { length: 0.1 });
    const p = new Projector(mesh.positions, mesh.indices, new Uint8Array(mesh.triangleCount), 1);
    for (const n of out.nodesArray()) expect(p.nearest(0, n.position.x, n.position.y, n.position.z)).toBeLessThan(1e-20);
    expect(mesh.positions).toEqual(before);
  });

  it("an open surface keeps its rim, straight between its corners", () => {
    const mesh = MeshFactory.grid(4, 4, 20, 20, (x, z) => 0.3 * Math.sin(2 * x) * Math.cos(z)), out = MeshRemesh.isotropic(mesh, { length: 0.15 });
    const v = out.validate();
    expect([v.issues, v.closed, out.eulerCharacteristic()]).toEqual([[], false, 1]);
    for (const e of out.boundaryEdges()) for (const n of e.nodes) {
      const p = out.getPosition(n);
      expect(Math.max(Math.abs(p.x), Math.abs(p.z))).toBeCloseTo(2, 9);
    }
    expect(out.nodesArray().filter((n) => Math.abs(Math.abs(n.position.x) - 2) < 1e-9 && Math.abs(Math.abs(n.position.z) - 2) < 1e-9).length).toBe(4);
  });

  it("a creaseAngleDeg of 180 rounds a box over", () => {
    const soft = MeshRemesh.isotropic(MeshFactory.box(1, 1, 1), { length: 0.13, creaseAngleDeg: 180 });
    expectSolid(soft, MeshFactory.box(1, 1, 1));
    expect(soft.volume()).toBeLessThan(0.9999);
    expect(soft.volume()).toBeGreaterThan(0.95);
  });
});

describe("MeshRemesh.simplify", () => {
  it("takes a remeshed box back to its 12 triangles, exactly", () => {
    for (const box of [MeshFactory.box(2, 1, 0.05), MeshFactory.box(1, 1, 1)]) {
      box.translate(1000, -500, 20);                       // far from the origin, as site coordinates are
      const fine = MeshRemesh.isotropic(box, { length: 0.08 });
      for (const options of [{ faces: 12 }, { maxError: 1e-6 }]) {
        const out = MeshRemesh.simplify(fine, options);
        expectSolid(out, box);
        expect(out.faceCount).toBe(12);
        expect(out.volume()).toBeCloseTo(box.volume(), 6);
        expect(out.surfaceArea()).toBeCloseTo(box.surfaceArea(), 6);
      }
    }
  });

  it("a twentieth of the faces: closed, volume within half a percent", () => {
    const mesh = bumpy(200, 100), out = MeshRemesh.simplify(mesh, { faces: 2000 });
    expectSolid(out, mesh);
    expect(out.faceCount).toBe(2000);
    expect(Math.abs(out.volume() / mesh.volume() - 1)).toBeLessThan(0.005);
    expect(strays(out, mesh)).toBeLessThan(0.02);
  });

  it("maxError holds for the nodes, and nearly for the faces between", () => {
    const mesh = bumpy(200, 100);
    let last = Infinity;
    for (const maxError of [0.0005, 0.002, 0.01]) {
      const out = MeshRemesh.simplify(mesh, { maxError });
      expectSolid(out, mesh);
      const p = new Projector(mesh.positions, mesh.indices, new Uint8Array(mesh.triangleCount), 1);
      for (const n of out.nodesArray()) expect(Math.sqrt(p.nearest(0, n.position.x, n.position.y, n.position.z))).toBeLessThanOrEqual(maxError * 1.0001);
      expect(strays(out, mesh)).toBeLessThan(maxError * 3);
      expect(strays(mesh, out)).toBeLessThan(maxError * 3);
      expect(out.faceCount).toBeLessThan(last);
      last = out.faceCount;
    }
  });

  it("a flat grid becomes two triangles; an open wavy one keeps its rim", () => {
    expect(MeshRemesh.simplify(MeshFactory.grid(4, 4, 30, 30), { maxError: 1e-6 }).faceCount).toBe(2);
    const wavy = MeshFactory.grid(4, 4, 60, 60, (x, z) => 0.3 * Math.sin(2 * x) * Math.cos(z)), out = MeshRemesh.simplify(wavy, { faces: 500 });
    expect(out.eulerCharacteristic()).toBe(1);
    expect(out.validate().issues).toEqual([]);
    const { min, max } = out.bounds();
    for (const side of [-min.x, max.x, -min.z, max.z]) expect(Math.abs(side - 2)).toBeLessThan(0.002);
  });

  it("stops before it would close a hole or flatten a solid", () => {
    const torus = MeshFactory.torus(1, 0.35, 64, 32), ring = MeshRemesh.simplify(torus, { faces: 1 });
    expectSolid(ring, torus);
    expect(ring.faceCount).toBeGreaterThan(10);
    expect(MeshRemesh.simplify(bumpy(), { faces: 1 }).faceCount).toBe(4);      // a tetrahedron
  });
});

describe("MeshRemesh on rough input", () => {
  it("an implicit form from marching cubes, needles and all", () => {
    const grid = VoxelGrid.fromBounds(new Vec3(-1.6, -1.6, -1.6), new Vec3(1.8, 1.6, 1.6), 0.08);
    grid.fillFromSdf(SdfOps.blend(new SdfTorus(1, 0.3), new SdfSphere(0.5, new Vec3(1, 0, 0)), 0.2));
    const mesh = MarchingCubes.extract(grid, 0);
    MeshCleanup.weldVertices(mesh, 1e-5);
    if (mesh.validate().signedVolume! < 0) MeshTransform.flipFaces(mesh);
    expect(mesh.validate().closed).toBe(true);
    const even = MeshRemesh.isotropic(mesh, { length: 0.08, creaseAngleDeg: 80 });
    expectSolid(even, mesh);
    expect(Math.abs(even.volume() / mesh.volume() - 1)).toBeLessThan(0.02);
    expectSolid(MeshRemesh.simplify(mesh, { faces: 600 }), mesh);
  });

  it("noise: stays a solid of the same genus at any setting", () => {
    const { random } = createRandom(5);
    for (let i = 0; i < 12; i++) {
      const mesh = i % 2 ? MeshFactory.torus(1, 0.4, 24, 12) : MeshFactory.sphere(1, 24, 14), a = random(0, 0.08);
      mesh.mapPositions((x, y, z) => [x + random(-a, a), y + random(-a, a), z + random(-a, a)]);
      const even = MeshRemesh.isotropic(mesh, { length: random(0.05, 0.6), creaseAngleDeg: random(20, 180) });
      expectSolid(even, mesh);
      expectSolid(MeshRemesh.simplify(even, { faces: Math.round(random(20, 400)) }), mesh);
    }
  });

  it("says what is wrong with input it can't remesh", () => {
    const fan = new Mesh([0, 0, 0, 1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1], [0, 1, 2, 1, 0, 3, 0, 1, 4]);
    expect(() => MeshRemesh.isotropic(fan, { length: 0.1 })).toThrow(/isotropic: the edge 0–1 is used twice/);
    const wound = MeshFactory.box(1, 1, 1);
    wound.reverseFace(0);
    expect(() => MeshRemesh.simplify(wound, { faces: 4 })).toThrow(/simplify: the edge .* wound against/);
    const tips = new Mesh([0, 0, 0, 1, 0, 0, 0, 1, 0, -1, 0, 0, 0, -1, 0], [0, 1, 2, 0, 3, 4]);
    expect(() => MeshRemesh.simplify(tips, { faces: 1 })).toThrow(/node 0 joins parts/);
    expect(() => MeshRemesh.isotropic(new Mesh(), { length: 1 })).toThrow(/no faces/);
    expect(() => MeshRemesh.isotropic(bumpy(), { length: 0 })).toThrow(/length must be above 0/);
    expect(() => MeshRemesh.isotropic(bumpy(), { length: 1e-5 })).toThrow(/million triangles/);
    expect(() => MeshRemesh.simplify(bumpy(), {})).toThrow(/where to stop/);
  });
});
