# Remesh and simplify

<Live page="remesh" label="Remesh &amp; Simplify" />

`MeshRemesh` gives a form new triangles. `isotropic` makes them even, close to one edge length: for a simulation, for printing, for a smooth subdivision, or to be rid of the needles that marching cubes and booleans leave. `simplify` makes them few: for a scan, a preview or an export.

```ts
import { MeshFactory, MeshRemesh } from "tekto/core";

const mesh = MeshFactory.torus(1, 0.35, 64, 32);

const even = MeshRemesh.isotropic(mesh, { length: 0.08 });       // edges about 8 cm long
const light = MeshRemesh.simplify(mesh, { faces: 500 });         // 500 triangles
const close = MeshRemesh.simplify(mesh, { maxError: 0.005 });    // as few as stay within 5 mm

console.log(even.faceCount, light.faceCount, close.faceCount, even.validate().closed);
```

Both return a new `Mesh` of triangles and leave the input as it is. Uvs, colours and face data are not carried over.

## What to know

- **Input must be a manifold surface**, open or closed: at most two faces at an edge, wound the same way. Anything else throws and names the edge or node. Faces that only lie next to each other (an STL, some imports) need `MeshCleanup.weldVertices(mesh, 1e-5)` first; `mesh.validate()` lists what is wrong.
- **A closed solid stays a closed solid** with the same number of holes. `simplify` stops early rather than closing a hole, so it can end with more triangles than asked.
- **Creases.** `isotropic` keeps edges that turn by more than `creaseAngleDeg` (40 by default), open rims, and the corners of both: a box keeps its volume exactly. On a noisy scan every edge looks like a crease: raise the angle, up to 180, which keeps only the rims.
- **Volume.** The nodes are on the input, so a round form loses what lies between a triangle and the curve above it: on a sphere of radius *R*, about 0.4 · (*length* / *R*)² of its volume (0.3 % at a twelfth of the radius, 2 % at a fifth). `simplify` places its nodes by the planes of the faces they replace and loses less: a bumpy sphere taken from 40,000 to 2,000 triangles lost 0.25 %.
- **`maxError`** holds for the nodes. The faces between them can stray a little further, up to about three times as much in our tests.
- **Thin parts** narrower than `length` keep their thickness, with longer triangles across them. Neither function looks for parts of the surface that run into each other.
- **Speed**, on an Apple M4 Max: `isotropic` from 200,000 to 150,000 triangles in about 3 s, `simplify` from 200,000 to 20,000 in 0.6 s.

::: tip Playground
[Remesh & Simplify](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/remesh.ts): `?page=remesh`.
:::
