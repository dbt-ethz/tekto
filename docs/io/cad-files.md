# Rhino and STEP

<Live page="cad-files" label="CAD Files" />

`RhinoFile` reads and writes .3dm: meshes, points, polylines, NURBS curves and surfaces, with names, nested layers, colours and units. Curves and surfaces stay exact. `StepFile` writes meshes as STEP solids for mechanical CAD and fabricators, and reads STEP files as meshes.

| | writes | reads | needs |
|---|---|---|---|
| `RhinoFile` | yes | yes | `npm install rhino3dm@8` (McNeel's openNURBS, MIT) |
| `StepFile` | yes, with no package | yes | to read: `npm install occt-import-js` (OpenCascade, LGPL-2.1) |

Both packages are optional: tekto loads one only when you call a function that needs it. `rhino3dm` must be version 8 (8.32.2 or later); version 9 has a different API.

## Rhino

```ts
import { clampedUniformKnots, download, NurbsCurve, RhinoFile, Scene, Vec3 } from "tekto";

const scene = new Scene();
const points = [new Vec3(0, 0, 0), new Vec3(1, 2, 0), new Vec3(3, 2, 1), new Vec3(4, 0, 0)];
const rail = new NurbsCurve(points, 3, clampedUniformKnots(4, 3));

async function save() {
  const bytes = await RhinoFile.serialize({
    layers: [{ name: "drawing::axes", color: "#c0603a" }],          // a layer inside a layer
    meshes: scene.toMeshParts(),
    curves: [{ curve: rail, name: "rail", layer: "structure" }],
    polylines: [{ points: [new Vec3(0, 0, 0), new Vec3(4, 0, 0)], layer: "drawing::axes" }],
  }, { unit: "mm" });
  download(bytes, "model.3dm");
}

async function open(file: File) {
  const { meshes, curves, surfaces, layers, warnings } = await RhinoFile.parse(await file.arrayBuffer());
  for (const { mesh, name, layer, color } of meshes) scene.addMesh(mesh, { label: name, layer, color });
  for (const { surface, color } of surfaces) scene.addMesh(surface.toMesh(48, 48), { color });
  console.log(curves.length, layers, warnings);
}
void [save, open];
```

An object without a `color` shows its layer's. Rhino 7 and later open the file; `version: 6` goes back one more.

**What comes in.** Meshes, points and point clouds, lines, polylines, all curves and untrimmed surfaces come exact; blocks are placed, nested ones too. tekto has no trimmed surfaces, so polysurfaces and extrusions come as the *render meshes* Rhino saved with them: shade the view once, and save without "Save Small". What is left out is named in `warnings`: those without a render mesh, texts, dimensions, hatches, lights. A SubD comes as its control net.

## STEP

```ts
import { download, MeshFactory, StepFile } from "tekto";
import type { MeshPart } from "tekto";

const parts: MeshPart[] = [{ mesh: MeshFactory.box(0.4, 0.2, 0.02), name: "base plate", color: "#8c8880" }];
download(StepFile.serialize(parts), "node.step");               // metres → millimetres

async function open(file: File) {
  const { parts, warnings } = await StepFile.parse(await file.arrayBuffer(), { deflection: 0.0005 });
  return { parts, warnings };
}
void open;
```

Every closed mesh becomes a solid that CAD can cut, measure and join. Its faces are the mesh's faces: a planar polygon is one face, a bent one is written as triangles, and a sphere is as many flat faces as its mesh has. This suits plates, nodes, timber and folded forms. For something smooth, give the NURBS to Rhino instead. Files are large, about 1 kB per triangle: keep a mesh below some ten thousand faces.

A solid needs a sound mesh, so `serialize` checks it:

- faces that look inwards are turned, a closed piece inside another becomes a hollow, several closed pieces become several solids;
- a mesh with **open edges** is written as a surface; `open: "throw"` refuses it, for a file that must hold solids only;
- an edge with three faces, or neighbours wound against each other, throws with the place. `mesh.validate()` lists such edges.

`parse` cuts curved faces into triangles, no further than `deflection` from the true surface and with at most `angle` degrees between neighbours. It gives names and colours, but no layers.

## Units and up axis

Your numbers in tekto are metres unless you say otherwise with `modelUnit`; `unit` is the unit of the file written (`"m"` for Rhino, `"mm"` for STEP by default). Reading converts from the file's own unit. Both formats are Z-up; `up: "y"` turns a Y-up model (a `sketch()` by default) on the way out, and back on the way in.

## In the browser

The packages come with a `.wasm` file that your app must serve. Either copy `node_modules/rhino3dm/rhino3dm.wasm` (or `node_modules/occt-import-js/dist/occt-import-js.wasm`) into `public/`, another folder goes in `wasmPath`; or load the module yourself, with the address your bundler gives the file:

```ts
// Vite
// @ts-expect-error: the browser build has no types of its own (the main file is for Node)
import rhino3dm from "rhino3dm/rhino3dm.module.js";
import wasm from "rhino3dm/rhino3dm.wasm?url";

const rh = await rhino3dm({ locateFile: () => wasm });
const model = await RhinoFile.parse(bytes, { rhino3dm: rh });   // StepFile takes `occt`
```

In Node (20.19 or later) both packages find their wasm themselves.
