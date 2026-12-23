/** The slow function of the Worker page: a ball filled with a gyroid lattice. Runs in a Web Worker. */
import { MarchingCubes, MeshCleanup, SdfIntersect, SdfLattice, SdfSphere, Vec3, VoxelGrid, serveTask } from "../../src/core";

const R = 2;

export default serveTask((cells: number, thickness: number, resolution: number) => {
  const lattice = new SdfLattice("gyroid", R / (cells * Math.PI), thickness, true);   // `cells` across the ball
  const grid = VoxelGrid.fromResolution(new Vec3(-R, -R, -R), new Vec3(R, R, R), resolution);
  grid.fillFromSdf(new SdfIntersect(new SdfSphere(R), lattice));
  const mesh = MarchingCubes.extract(grid);
  MeshCleanup.weldVertices(mesh, grid.cellSize * 0.05);     // marching cubes leaves slivers: the slow part
  mesh.smooth(3);
  return mesh;
});
