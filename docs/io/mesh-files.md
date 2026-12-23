# STL and GLB

<Live page="mesh-files" label="Mesh Files" />

`StlFile` is for 3D printers: one nameless solid. `GlbFile` (binary glTF 2.0) is for Blender, game engines, viewers and phones: every part keeps its name, layer, colour and material. Neither needs a package, and both run in Node (`tekto/core`).

```ts
import { download, GlbFile, MeshFactory, Scene, StlFile } from "tekto";

const scene = new Scene();
scene.addMesh(MeshFactory.box(4, 3, 0.2), { color: "#e4e1da", layer: "slabs", label: "ground floor" });
scene.addMesh(MeshFactory.sphere(0.4, 32, 16), { color: "#9cc8e8", opacity: 0.4, layer: "glass" });

// Write: the visible meshes of a scene, one part each
const parts = scene.toMeshParts();
download(GlbFile.serialize(parts, { up: "z" }), "model.glb");
download(StlFile.serialize(parts, { scale: 1000 }), "model.stl");   // metres → millimetres

// Read
async function open(file: File) {
  if (file.name.endsWith(".stl")) return scene.addMesh(StlFile.parse(await file.arrayBuffer(), { scale: 0.001 }));
  const glb = GlbFile.parse(await file.arrayBuffer(), { up: "z" });
  for (const w of glb.warnings) console.warn(w);
  for (const { mesh, name, layer, color, opacity } of glb.parts) scene.addMesh(mesh, { label: name, layer, color, opacity });
}
void open;
```

The writers also take a plain `Mesh`, or parts you put together yourself: `{ mesh, name, layer, color, opacity, metalness, roughness }`.

## Up axis and units

- **GLB** is Y-up and in metres. `up` says which way is up in *your* model, `"y"` for a `sketch()` and `MeshFactory`, `"z"` for an `appShell()`, buildings and CAD, and the coordinates are turned for you. A model in millimetres is written with `scale: 0.001`.
- **STL** has no unit and no up axis; slicers read millimetres with Z up. `scale: 1000` writes metres as millimetres, `up: "y"` stands a Y-up model on the bed.

Both store 32-bit numbers: move a model with site coordinates near the origin before writing it.

## What is not read

`GlbFile.parse` reads triangles, strips and fans with their transforms. It leaves out textures (the plain colour stays), points and lines, skins, morph targets and animations, and names each in `warnings`. It throws on Draco or meshopt compression, sparse accessors, and a `.gltf` with its data in a second file: export those as an uncompressed `.glb`. Scene lines and points are not written.

A mesh from GLB has two nodes per corner at every hard edge, as the file does. Join them with `MeshCleanup.mergeIdenticalVertices(mesh)` before editing it or checking that it is closed. `StlFile.parse` does this itself.
