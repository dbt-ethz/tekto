/**
 * Mesh Queries — questions a `MeshBvh` answers fast enough to ask while dragging.
 *
 * Drag the orange point. The mesh (about 100,000 triangles) is searched for the nearest point
 * (white line), the first hit of a fan of rays (what the point can see of the form), the faces
 * within a radius (orange), and whether the point is inside. The floor is the signed distance on
 * the point's level: blue inside, red outside, grey at the surface.
 */
import { sketch, SketchInstance, ColorRamp, Mesh, MeshBvh, MeshFactory, Ray, Vec3 } from "../../src";

const RAYS = 72;
const RANGE = 6;                    // metres a ray looks
const FIELD = { size: 7, cells: 90 };

// Built once: a sketch re-runs at every move of the handle, and the tree is good until the mesh changes.
const form = MeshFactory.torus(2, 0.7, 320, 160);
form.mapPositions((x, y, z) => { const k = 1 + 0.12 * Math.sin(3 * x) * Math.cos(4 * z); return [x * k, y * (1.2 + 0.4 * Math.sin(2 * x)), z * k]; });
form.computeVertexNormals();
const t0 = performance.now();
const bvh = new MeshBvh(form);
const buildMs = performance.now() - t0;

let at = new Vec3(0.2, 0, 0.3);      // where the point was dragged to

export default function (container: HTMLElement): SketchInstance {
  return sketch((lab) => {
    const level = lab.slider("Level", -1.5, 1.5, 0);
    const radius = lab.slider("Radius", 0.1, 2, 1.1);
    const rays = lab.toggle("Rays", true);
    const field = lab.toggle("Distance field", true);

    const p = new Vec3(at.x, level.value, at.z);
    lab.handles([p], {
      key: () => "point",
      position: (q) => q,
      space: (q) => ({ kind: "plane", origin: q, normal: new Vec3(0, 1, 0) }),
      color: "#ff8c42",
      onDrag: (_, q) => { at = q; },
    });

    const start = performance.now();
    const nearest = bvh.closestPoint(p)!;
    const inside = bvh.contains(p);
    const close = new Set(bvh.facesWithin(p, radius.value));
    const seen: Vec3[] = [];
    if (rays.value) for (let i = 0; i < RAYS; i++) {
      const a = (i / RAYS) * 2 * Math.PI;
      const hit = bvh.raycast(new Ray(p, new Vec3(Math.cos(a), 0, Math.sin(a))), RANGE);
      if (hit) seen.push(hit.point);
    }
    const queryMs = performance.now() - start;

    lab.mesh(form).color("#c9b79c").opacity(field.value || inside ? 0.35 : 1);
    if (close.size) lab.mesh(patch(form, close)).color("#ff8c42").doubleSided(true);
    lab.line(p.x, p.y, p.z, nearest.point.x, nearest.point.y, nearest.point.z).color("#ffffff").radius(0.025);
    lab.point(nearest.point.x, nearest.point.y, nearest.point.z).color("#ffffff").size(0.06);
    for (const q of seen) lab.line(p.x, p.y, p.z, q.x, q.y, q.z).color("#8a8a8a");
    if (field.value) lab.mesh(distances(p.y)).doubleSided(true);

    lab.log("Triangles", bvh.triangleCount);
    lab.log("Tree built in", `${buildMs.toFixed(0)} ms`);
    lab.log("Point", inside ? "inside" : "outside");
    lab.log("Distance", `${nearest.distance.toFixed(3)} (face ${nearest.face})`);
    lab.log("Faces within radius", close.size);
    lab.log("Rays that hit", `${seen.length} of ${rays.value ? RAYS : 0}`);
    lab.log("Queries", `${queryMs.toFixed(1)} ms`);
  }, { container, title: "Mesh Queries", camera: [3.5, 5.5, 6], target: [0, 0, 0] });
}

/** The faces of a set as a mesh of their own, just off the surface. */
function patch(mesh: Mesh, faces: Set<number>): Mesh {
  const out = new Mesh(), id = new Map<number, number>();
  for (const f of faces) {
    out.addFace(mesh.faceNodes(f).map((n) => {
      if (!id.has(n)) id.set(n, out.addNode(mesh.getPosition(n).add(mesh.getNormal(n).mul(0.006))));
      return id.get(n)!;
    }));
  }
  return out;
}

/** The signed distance to the form on a level, as a coloured grid. */
function distances(y: number): Mesh {
  const grid = MeshFactory.grid(FIELD.size, FIELD.size, FIELD.cells, FIELD.cells, () => y);
  const pos = grid.positions, d = new Float64Array(grid.nodeCount);
  for (let i = 0; i < d.length; i++) d[i] = bvh.signedDistance(new Vec3(pos[i * 3], y, pos[i * 3 + 2]));
  grid.setColors(ColorRamp.diverging("dark").colors(d, { min: -1.2, max: 1.2 }));
  return grid;
}
