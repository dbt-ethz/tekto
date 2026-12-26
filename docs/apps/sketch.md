# sketch: a 3D study

<Live page="transforms" label="Transforms" poster="/shots/transforms.webp" alt="Translation, rotation and scale in a sketch" />

<Live page="mesh-factory" label="MeshFactory" />

`sketch(fn)` turns one function into an interactive 3D app. Each `lab.slider`, `lab.number`, `lab.toggle` or `lab.select` adds a control to the panel and returns its value. When a control changes, the whole function runs again and the scene is rebuilt from scratch. This is the fast way to a parametric study: the design is a function of its parameters.

```ts
import { sketch, MeshFactory } from "tekto";

sketch((lab) => {
  const levels = lab.slider("Subdivision", 0, 3, 1, { step: 1 });
  const wire = lab.toggle("Wireframe", false);

  let m = MeshFactory.box(1.5, 1.5, 1.5);
  for (let i = 0; i < levels.value; i++) m = MeshFactory.subdivide(m);   // Catmull-Clark

  lab.mesh(m).color("#c9b79c").wireframe(wire.value);
  lab.button("Smoothest", () => levels.set(3));                          // one-shot work goes in a button
  lab.log("Faces", m.faceCount);
}, { title: "Subdivision", camera: [4, 3, 5] });
```

## What to know

- **The function runs again on every change.** Put one-shot work in `lab.button` callbacks and caches in module scope, outside the function.
- **Ids are positional.** Objects are re-declared each run, so an id holds only while the run declares the same objects in the same order. For selection, undo and save, use [appShell](/apps/app-shell) and a [Doc](/buildings/doc).
- **Y-up by default.** Pass `{ up: "z" }` for CAD content, so plans, buildings and the sun agree.
- **Set a control from code** with `handle.set(value)`; save and restore all of them with `getParams()` / `setParams()` on the returned `SketchInstance`.
- **Commands are the menu bar.** `lab.command([{ id, label, keys, group, run }])` gives a person a menu item and a key, and an agent an id (`__tekto.run("…")`). `group` names the menu: File, Edit and View come first, then your own. `lab.registerExport` and `lab.registerImport` add to File.
- **⌘K finds any control or command, a right click opens a menu**, as in every tekto app; `lab.contextMenu((hit) => [{ label: "Remove", run }])` adds lines to it.
- **`lab.message("Saved")`** says something briefly, from a button or an event (the sketch's body runs again with every slider).
- **Undo is built in.** Edit ▸ Undo and Redo (⌘Z / Ctrl+Z) step back through changes to the controls, one step per finished change.

## Sliders and numbers

```ts
const span  = lab.slider("Span", 2, 12, 6, { step: 0.1, unit: "m" });
const width = lab.number("Width", 2.4, { min: 0, unit: "m" });
```

Take a **slider** to try a range out and a **number** for an exact size, or for a value without a natural range. Both can be typed, see [Numbers](/interface/editing#numbers): a slider's value is a field too, and a typed one may lie between its steps. `unit` is shown behind the value; with a length unit a person can type another (`275 cm`).

## Drag handles

<Live page="drag-handles" label="Drag Handles" />

`lab.dragHandle(x, y, z)` is a point the person drags; `lab.handles(items, { key, position, onDrag })` puts one on each item of a model and hands a moved one back to `onDrag`, so the model, kept outside the function, stays the source of truth. A drag re-runs the sketch at every move, as a slider does.

A sketch too heavy for that tells tekto to wait with `lab.onHandleDrag`: return `true` and the move passes without a run. The handle follows the pointer by itself, and the sketch runs once, on release, with the last position (`onDrag` gets it then). Show a quick preview of your own in the callback, or nothing.

```ts
const cps = [new Vec3(-4, 0, 1), new Vec3(0, 0, -2), new Vec3(4, 0, 1)];   // the model

sketch((lab) => {
  const live = lab.toggle("Rebuild while dragging", true);
  lab.handles(cps.map((p, i) => ({ p, i })), {
    key: (d) => `cp-${d.i}`,
    position: (d) => d.p,
    onDrag: (d, q) => { cps[d.i] = q; },
  });
  lab.onHandleDrag(() => !live.value);   // true: no run until the release
  // … build the heavy model from cps
});
```

Like `onHandlePick`, it belongs to the run: register it in every run that should have it. It gets the handle's name and its new position, so it can tell its handles from others and return `false` for those.

::: tip Playground
[Transforms](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/transforms.ts) and [MeshFactory](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/mesh-factory.ts): `npm run playground`, then `?page=transforms`.
:::
