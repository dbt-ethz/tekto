/**
 * Remesh & Simplify — one form, three meshes: as it came, with even triangles of a chosen size, and
 * with as few triangles as still show it.
 *
 *   Blended field   marching cubes over a distance field: a needle at every grid corner
 *   Bracket         an extrusion with sharp edges: its creases and corners stay
 *   Bumpy sphere    a latitude-longitude mesh, crowded at the poles
 *
 * The slider values are in metres and triangles; the log gives what each mesh ended up with.
 */
import {
  sketch, SketchInstance, MarchingCubes, Mesh, MeshCleanup, MeshFactory, MeshRemesh, MeshTransform, SdfOps, SdfSphere, SdfTorus, Vec3, VoxelGrid,
} from "../../src";

const FORMS: Record<string, () => Mesh> = {
  "Blended field": () => {
    const grid = VoxelGrid.fromBounds(new Vec3(-1.5, -1, -1.5), new Vec3(1.8, 1, 1.5), 0.07);
    grid.fillFromSdf(SdfOps.blend(new SdfTorus(1, 0.28), new SdfSphere(0.55, new Vec3(1, 0, 0)), 0.3));
    const mesh = MarchingCubes.extract(grid, 0);
    MeshCleanup.weldVertices(mesh, 1e-5);
    MeshTransform.flipFaces(mesh);             // marching cubes winds them inward
    return mesh;
  },
  "Bracket": () => MeshFactory.extrude(
    [[-1.4, -1.2], [1.4, -1.2], [1.4, -0.4], [-0.6, -0.4], [-0.6, 1.4], [-1.4, 1.4]].map(([x, y]) => new Vec3(x, y, -0.5)), new Vec3(0, 0, 1)),
  "Bumpy sphere": () => {
    const mesh = MeshFactory.sphere(1.3, 120, 60);
    mesh.mapPositions((x, y, z) => { const k = 1 + 0.15 * Math.sin(4 * x) * Math.cos(3 * y); return [x * k, y * k, z * k]; });
    return mesh;
  },
};
const made = new Map<string, Mesh>();          // kept between runs: only the remeshing depends on the sliders
const GAP = 3.7;

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const form = lab.select("Form", Object.keys(FORMS), "Blended field").value;
    const length = lab.slider("Edge length", 0.05, 0.5, 0.13, { group: "Even triangles" });
    const crease = lab.slider("Crease angle °", 10, 180, 50, { step: 5, group: "Even triangles" });
    const faces = lab.slider("Triangles", 12, 3000, 400, { step: 4, group: "Few triangles" });

    if (!made.has(form)) made.set(form, FORMS[form]());
    const input = made.get(form)!;
    const timed = (make: () => Mesh) => { const t = performance.now(), mesh = make(); return { mesh, ms: performance.now() - t }; };
    const even = timed(() => MeshRemesh.isotropic(input, { length: length.value, creaseAngleDeg: crease.value }));
    const few = timed(() => MeshRemesh.simplify(input, { faces: faces.value }));

    const show = (mesh: Mesh, x: number, name: string) => {
      const placed = mesh.clone();             // a copy: the input is kept between runs
      placed.translate(x, 0, 0);
      lab.mesh(placed).color("#c9b79c");
      lab.mesh(placed).color("#3a3a3a").wireframe(true);
      lab.point(x, -1.9, 0).size(0.01).color("#888888").label(`${name}: ${mesh.triangleCount}`);
    };
    show(input, -GAP, "As it came");         // drawn as mesh.indices has it: a concave cap fans past its outline
    show(even.mesh, 0, "Even");
    show(few.mesh, GAP, "Few");

    const change = (m: Mesh) => `${((m.volume() / input.volume() - 1) * 100).toFixed(2)} %`;
    lab.log("Even: volume, time", `${change(even.mesh)}, ${even.ms.toFixed(0)} ms`);
    lab.log("Few: volume, time", `${change(few.mesh)}, ${few.ms.toFixed(0)} ms`);
    lab.log("Closed", [even.mesh, few.mesh].every((m) => m.validate().closed) ? "both" : "no");
  }, { container, title: "Remesh & Simplify", camera: [0, 4.5, 9.5], target: [0, -0.2, 0] });
}
