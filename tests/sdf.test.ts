/** Signed distance fields: the radial array places rotated copies, not mirrored ones. */
import { describe, it, expect } from "vitest";
import { SdfSphere, SdfTorus, SdfRadialArray } from "../src/kernel/sdf";
import { Vec3 } from "../src/kernel/math/vectors";
import { MarchingCubes, VoxelGrid } from "../src/kernel/voxel";
import { MeshCleanup } from "../src/kernel/geometry/mesh/MeshCleanup";
import { MeshTransform } from "../src/kernel/geometry/mesh/MeshTransform";

describe("SdfRadialArray", () => {
  it("copies an off-axis shape by rotation, keeping its own position", () => {
    const array = new SdfRadialArray(new SdfSphere(0.3, new Vec3(2, 0.5, 0)), 4);
    expect(array.distance(new Vec3(2, 0.5, 0))).toBeCloseTo(-0.3, 9);        // the original, where it was
    expect(array.distance(new Vec3(-0.5, 2, 0))).toBeCloseTo(-0.3, 9);       // turned 90°
    expect(array.distance(new Vec3(2, -0.5, 0))).toBeGreaterThan(0.5);       // its mirror image is not a copy
  });
});

describe("MarchingCubes.extract", () => {
  const grid = (sign: 1 | -1) => {
    const g = VoxelGrid.fromBounds(new Vec3(-1.53, -1.54, -1.52), new Vec3(1.5, 1.5, 1.5), 0.0973);
    g.fillFromSdf(new SdfSphere(1));
    for (let i = 0; i < g.values.length; i++) g.values[i] *= sign;
    return g;
  };
  const ball = 4 / 3 * Math.PI;

  it("turns the faces outward for a signed distance, at any iso", () => {
    for (const [iso, r] of [[0, 1], [0.3, 1.3], [-0.3, 0.7]]) {
      const v = MarchingCubes.extract(grid(1), iso).validate();
      expect(v.closed).toBe(true);
      expect(v.issues).toEqual([]);
      expect(v.signedVolume! / (ball * r ** 3)).toBeCloseTo(1, 1);
    }
    const g = VoxelGrid.fromBounds(new Vec3(-1.63, -0.62, -1.61), new Vec3(1.6, 0.6, 1.6), 0.0787);
    g.fillFromSdf(new SdfTorus(1, 0.3));
    const torus = MarchingCubes.extract(g);
    MeshCleanup.weldVertices(torus, 1e-5);
    const v = torus.validate();
    expect(v.closed).toBe(true);
    expect(v.signedVolume! / (2 * Math.PI ** 2 * 0.09)).toBeCloseTo(1, 1);
  });

  it("turns them inward for a density, high inside; flipFaces puts that right", () => {
    const mesh = MarchingCubes.extract(grid(-1));
    expect(mesh.validate().signedVolume! / ball).toBeCloseTo(-1, 1);
    MeshTransform.flipFaces(mesh);
    expect(mesh.validate().signedVolume! / ball).toBeCloseTo(1, 1);
  });
});
