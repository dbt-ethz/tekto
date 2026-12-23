# Mesh queries

<Live page="mesh-queries" label="Mesh Queries" />

`MeshBvh` answers questions about a mesh in space: the nearest point on it, what a ray hits, whether a point is inside. It sorts the mesh's faces into a tree of boxes once, and every query after that looks at a few dozen faces instead of all of them.

```ts
import { AABB, MeshBvh, MeshFactory, Ray, Vec3 } from "tekto/core";

const mesh = MeshFactory.torus(2, 0.7, 320, 160);
const bvh = new MeshBvh(mesh);                      // once per mesh

const p = new Vec3(0.2, 0.1, 0.3);
const near = bvh.closestPoint(p);                   // { point, face, distance }, or null
bvh.closestPoint(p, 0.5);                           // null if nothing is within 0.5

const ray = new Ray(new Vec3(0, 5, 2), new Vec3(0, -1, 0));
const hit = bvh.raycast(ray);                       // the first hit: { point, face, distance, normal, entering }
const all = bvh.raycastAll(ray);                    // every crossing, nearest first

bvh.contains(p);                                    // inside the solid?
bvh.signedDistance(p);                              // distance to the surface, negative inside
bvh.facesWithin(p, 1.6);                            // ids of the faces that near
bvh.facesInBox(new AABB(new Vec3(0, 0, 0), new Vec3(1, 1, 3)));

if (near) console.log(mesh.faceNodes(near.face), hit?.distance, all.length);
```

Typical uses: laying a pattern onto a scan, clearances and collisions, visibility and sun on a façade, wall thickness (a ray inward from each face), filling a form with points or voxels, and sampling a mesh as a distance field.

## What to know

- **It is a snapshot.** Edit or move the mesh and the tree still answers for the old one: build a new one. In a `sketch()`, keep it in module scope or rebuild it only when the mesh changes.
- **Faces are named by id**, the ids of `mesh.face(id)`. A polygon, concave or not, is searched as the area it covers.
- **Distances are lengths**, whatever the length of the ray's direction.
- **A ray does not slip through** where faces share an edge or a corner. `raycastAll` counts such a point once.
- **Inside is meant for closed meshes** (`mesh.validate().closed`). A cavity whose faces point into it is outside. A mesh with small gaps still gets an answer, by `windingNumber(p)`: 1 inside, 0 outside, in between near a gap.
- **Speed**, on an Apple M4 Max: 200,000 triangles build in 0.15 s, a million in 0.8 s (60 MB). A query on the million takes about 3 µs for a ray or an inside test, and 4 to 30 µs for the nearest point, more the further away the point is.

::: tip Playground
[Mesh Queries](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/mesh-queries.ts): `?page=mesh-queries`. Drag the point through the form.
:::
