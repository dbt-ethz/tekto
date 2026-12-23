# Booleans

<Live page="mesh-bool" label="Solid Booleans" />

Union, subtract and intersect closed meshes. There are two ways:

| | `MeshBool` | `BspTree` |
|---|---|---|
| Use it for | anything that goes on: to a printer, to IFC, to another boolean | shapes of up to some thousand triangles, and points inside or outside |
| Result | always a closed solid | closed in the ordinary case; a few open edges can be left where faces nearly coincide |
| Two spheres of 960 triangles each | 8 ms | 45 ms |
| Two spheres of 100,000 triangles each | 0.3 s | not measured (25,000: 1.4 s) |
| Needs | the package `manifold-3d` (0.6 MB of WebAssembly), loaded once | nothing |

For 2D outlines, use [`PolygonBool`](/2d/polygons), which handles holes.

## MeshBool

`MeshBool` wraps [Manifold](https://github.com/elalish/manifold). Install it in your app; tekto itself doesn't bring it:

```bash
npm install manifold-3d
```

```ts
import { MeshBool, MeshFactory, Plane, Vec3 } from "tekto/core";

const bool = await MeshBool.load();            // in a browser: load({ wasmUrl }), see below

const slab = MeshFactory.box(10, 0.3, 10);
const holes = [-3, 0, 3].map((x) => {
  const hole = MeshFactory.cylinder(0.5, 0.5, 1, 48);
  hole.translate(x, 0, 0);
  return hole;
});
const panel = bool.subtract(slab, ...holes);   // also bool.union(…), bool.intersect(…)
console.log(panel.volume(), panel.validate().closed);

// Cut in two along a plane: front is the side its normal points to.
const { front, back } = bool.split(panel, Plane.fromPointNormal(new Vec3(1, 0, 0), Vec3.unitX()));
console.log(front.volume() + back.volume());
```

Loading is asynchronous, once; every call after it is not, so it can be used inside a sketch. In a browser the module has to be told where its WebAssembly file is. With Vite:

```js
import wasmUrl from "manifold-3d/manifold.wasm?url";
const bool = await MeshBool.load({ wasmUrl });
```

- **Pass all the cutters in one call.** `subtract(slab, ...holes)` is much faster than one hole after another.
- **A mesh that is not a solid throws**, and the error says which mesh and why: open edges, or faces that point inward. Faces that touch but don't share their corners, as in an STL, are joined first.
- **The results are triangles**, with positions only: colours, UVs and polygon faces are not kept.

## BspTree

`BspTree` needs no package. Build a tree from a mesh's arrays, combine two trees into a new one (the inputs stay as they were), and read the result back as arrays. It can also tell whether a point is inside, outside or on the result.

```ts
import { BspTree, Mesh, MeshFactory, Vec3 } from "tekto/core";

const box = MeshFactory.box(1.3, 1.3, 1.3).toMeshData();
const ball = MeshFactory.sphere(0.8, 16, 10);
ball.translate(0.6, 0, 0);
const sphere = ball.toMeshData();

const a = BspTree.fromMesh(box.positions, box.indices);
const b = BspTree.fromMesh(sphere.positions, sphere.indices);
const cut = BspTree.subtract(a, b);            // also BspTree.union, BspTree.intersect

const { positions, indices } = cut.toMesh();
const result = new Mesh(positions, indices);   // back to a Mesh, to show or export
cut.classifyPoint(new Vec3(-0.5, 0, 0));       // "inside" | "outside" | "on"
console.log(result.faceCount, result.validate({ solid: true }).issues);   // [] : closed
```

- **Both meshes must be closed** and wound one way. `mesh.validate({ solid: true })` says if one is not.
- **Only the faces the other solid touches are cut.** Points a few micrometres apart (in a model in metres) count as one, so where faces nearly coincide a few open edges can be left; check a result that goes on, or use `MeshBool`.
- **Stay near the origin.** A mesh's arrays are 32-bit, so 100 m out a point is only good to 0.01 mm: move a model there back first.

::: tip Playground
[Solid Booleans](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/mesh-bool.ts): `?page=mesh-bool`, `MeshBool`. [BSP & CSG](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/bsp-csg.ts): `?page=bsp-csg`, `BspTree`.
:::
