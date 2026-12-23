# Slow geometry in a worker

<Live page="worker" label="Worker" />

A sketch runs its whole function on every change, on the same thread that draws the view and moves the sliders. That is fine up to some 50 ms. A function that takes half a second makes the slider stick and the camera stop. `WorkerTask` runs that one function in a Web Worker instead: the page stays live, and the result is drawn when it comes.

It takes two files. The function goes in its own, wrapped in `serveTask`:

```ts
// lattice.worker.ts
import { MarchingCubes, SdfIntersect, SdfLattice, SdfSphere, Vec3, VoxelGrid, serveTask } from "tekto/core";

export default serveTask((cell: number, resolution: number) => {
  const grid = VoxelGrid.fromResolution(new Vec3(-2, -2, -2), new Vec3(2, 2, 2), resolution);
  grid.fillFromSdf(new SdfIntersect(new SdfSphere(2), new SdfLattice("gyroid", cell, 0.4, true)));
  return MarchingCubes.extract(grid);          // a Mesh
});
```

The sketch asks for its result with `latest`:

```ts
// main.ts
import { sketch, WorkerTask } from "tekto";
import type lattice from "./lattice.worker";

const task = new WorkerTask<typeof lattice>(
  () => new Worker(new URL("./lattice.worker.ts", import.meta.url), { type: "module" }));

sketch((lab) => {
  const cell = lab.slider("Cell", 0.1, 0.5, 0.2);
  const resolution = lab.slider("Resolution", 40, 160, 80, { step: 10 });

  const { value, pending, error } = task.latest([cell.value, resolution.value], () => lab.invalidate());
  if (value) lab.mesh(value).color(pending ? "#888888" : "#d8c9a8");
  lab.log("Lattice", error ?? (pending ? "computing…" : "done"));
});
```

`latest` returns at once. `value` is the newest result there is, undefined until the first one; while `pending`, it is still the one of earlier arguments, so the view keeps showing something. When the new one arrives, the callback runs the sketch again.

## What to know

- **The last value wins.** One call runs, and at most one waits. While a slider is dragged, a newer call takes the place of the waiting one, so the queue never grows. A call that has begun is not cut short.
- **Import from `tekto/core` in the worker's file.** It has no three.js and needs no page. A worker has no `document`, so nothing that draws belongs there.
- **`import type` on the page.** The page needs only the function's type; a plain import would bundle its code a second time. (Imported plainly, it is simply the function, which is handy in a test.)
- **Write `new Worker(new URL("…", import.meta.url), { type: "module" })` in full**, inside the arrow function. Vite looks for exactly this text to bundle the worker's file.
- **Make the task outside the sketch.** One made inside would start a new worker on every run.
- **What can be sent:** `Mesh`, `Vec2`, `Vec3`, `Vec4`, `Mat4`, `Plane`, numbers, strings, arrays, typed arrays, and plain objects of these, both ways. A mesh keeps its polygon faces, normals, uvs and colours; `data` on its nodes and faces stays behind. Another class (a curve, a `Polygon2D`) is refused with an error that names it: send the points it is made from.
- **An error in the function** arrives as `error`, and its stack is in the console.

## Outside a sketch

`run` gives a promise, for a button or an [appShell](/apps/app-shell) app:

```ts
const mesh = await task.run(0.2, 160);
if (mesh) scene.add(mesh);         // null: a newer call took this one's place before it began
```

`task.busy` says whether a call is running. `task.dispose()` stops the worker, also in the middle of a call.

::: tip Playground
[Worker](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/worker.ts) with [its worker file](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/lattice.worker.ts): `npm run playground`, then `?page=worker`. Switch *In a worker* off to feel the difference.
:::
