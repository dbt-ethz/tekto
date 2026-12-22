# Print paths

<Live page="print-path" label="Print path" />

A 3D print made by extrusion is not a surface with stripes on it. It is one long bead of material, laid layer on layer. tekto can model it as that: the **path** the nozzle travels, and the **bead** it leaves, as a mesh. This gives what a texture cannot: the scalloped outline, the seam where a layer starts, a wall that weaves, and the numbers a print is judged by (metres of bead, kilograms, hours).

```ts
import { beadMesh, printSpiral, printStats } from "tekto/core";

const LAYER = 0.02, BEAD = 0.032;   // metres: large-scale printing

// 1. The path: round an outline, a layer higher each turn
const path = printSpiral({
  outline: (t, z) => {                      // t: 0 to 1 once round, z: height
    const r = 0.3 + 0.05 * Math.sin(z * 3);
    return [r * Math.cos(t * 2 * Math.PI), r * Math.sin(t * 2 * Math.PI)];
  },
  height: 1,
  layerHeight: LAYER,
});

// 2. The bead along it, as a mesh
const mesh = beadMesh(path, { width: BEAD, height: LAYER });

// 3. What it costs
const { length, mass, time } = printStats(path, { width: BEAD, height: LAYER, density: 1270, speed: 0.06 });
// 107 m of bead, 75 kg of PETG, 30 minutes at 60 mm/s
```

The mesh goes into a scene like any other (`scene.addMesh(mesh)`), and into a file (`ObjFile`, `writeDxf3D`).

## The path

A path is the bead's **centreline**, in the order it is printed: x, y, z per point as a flat array, or a list of `Vec3`. It lies half a layer above what the bead rests on. Metres, Z up, as on a printer.

`printSpiral` makes the common one, round an outline you give as a function:

- **`spiral: true`** (default) is vase mode: one bead that climbs a layer per turn, with a level first and last turn so the object stands flat and ends flat. No seam.
- **`spiral: false`** prints layer by layer: a closed ring per layer and a step up between two, all at `t = 0`. That step is the seam a real print shows.
- **`outline(t, z)`** may change with the height: a belly, a twist, flutes. Make every second layer swing the other way and the wall weaves.
- **`segments`** is the number of points per turn (default 96). A weave needs about 8 per swing.

Any other path works the same way: infill, a lattice, a path read from G-code. `beadMesh` takes points, not a spiral.

## Slicing a form

<Live page="slicer" label="Slicer" />

When the form is a mesh (modelled elsewhere, opened from a file), the slicer finds the path. `sliceMesh` cuts the form into layers, and `printSlices` turns their outlines into beads:

```ts
import { beadMesh, printSlices, printStats, sliceMesh } from "tekto/core";

const LAYER = 0.02, BEAD = 0.032;

const layers = sliceMesh(form, { layerHeight: LAYER });           // the outlines, layer by layer
const beads = printSlices(layers, { inset: BEAD / 2 });          // the nozzle's path, as beads
const meshes = beads.map((b) => beadMesh(b, { width: BEAD, height: LAYER }));
const kg = beads.reduce((n, b) => n + printStats(b, { width: BEAD, height: LAYER, density: 1270 }).mass!, 0);
```

**The layers.** `sliceMesh(mesh, { layerHeight })` cuts at the centre of each bead, half a layer above the one below, from the bottom of the form up. Each layer is `{ z, loops }`. A loop is an outline, x, y, z per point. It is **closed** where it comes round (every outline of a closed form), running counter-clockwise round material and clockwise round a hole. It is **open** where the mesh ends, as on a single wall modelled as a surface.
- A mesh whose triangles don't share their corners, as an STL has them, slices the same: points at one place are taken as one.
- Where the outline runs straight on through a point, as where a cut crosses a flat quad's diagonal, the point is left out.
- The form must be Z up, as on a printer. Turn a Y-up mesh first, by a rotation (`mesh.mapPositions((x, y, z) => [x, -z, y])`).

**The path.** `printSlices(layers, options)` gives an array of beads, each a path the nozzle prints without stopping. Between two beads it travels without printing.
- **`spiral`**: one bead that climbs a layer each turn (vase mode). It needs one closed outline in every layer. The default is a spiral where that holds, else layer by layer. `true` insists on a spiral, and throws where there can't be one; `false` prints layer by layer.
- **Layer by layer**, the nozzle goes to the nearest outline next and starts at its nearest point. A closed outline is printed round and back to that point (the seam); an open one end to end, so a single wall goes back and forth. A step up to the next layer is short, so the bead runs on. A longer move than `join` (default: two layers) is a travel, and starts a new bead.
- **`inset`** puts the bead's centre that far inside the material. Half the bead's width puts the outside of the print on the form's surface. The default 0 puts the bead's centre on the surface, for a form drawn as the wall's middle. Where the material is thinner than twice the inset, no bead fits and it is left out, as slicers do.
- **`start: [x, y]`** is where the nozzle comes from (default: behind the form).

Each outline is printed once, a wall one bead thick, as large prints are. There is no infill yet, and no G-code: the beads are the path, ready for both.

## The bead

`beadMesh(path, { width, height })` sweeps the bead's section along the path. The section is flat where the bead lies on the layer below and under the one above, and round at its two sides, as a squeezed bead is.

- **`width`** is a number, or a function of the point's index for a bead that swells and thins.
- **`color: (index, metres) => [r, g, b]`** colours the bead along the print, by the metres printed before each point: a material that changes, a gradient, a layer marked.
- **`closed: true`** joins the last point to the first (one ring). An open path gets its two ends closed (`caps`), so the result is a closed solid (`mesh.validate().closed`).
- **Corners are mitred**, so the bead keeps its width round a turn. A very sharp corner is cut short instead of growing a spike.
- **`sides`** is the number of points round the section: 6, 10 (default) or 14.
- **`up`** is the axis layers stack along: `[0, 1, 0]` in a Y-up `sketch()`.

## How big it gets

The mesh has `sides` vertices per point of the path. A 2 m object with 2 cm layers and 270 points per turn is 300 000 vertices, built in about 0.1 s: fine for one object. A whole wall of panels with 1 cm layers would be tens of millions, and there a surface with drawn layers is the better model. Model the beads where people look closely, and where the path itself is the subject.

## Numbers

`printStats(path, { width, height, density?, speed? })` gives `length` (m) and `volume` (m³) of the bead, `mass` (kg) with a density (PETG 1270, PLA 1240, in kg/m³) and `time` (s) with a nozzle speed in m/s. It reads the path only, so it is fast enough to run on every change of a slider. The volume is that of the true section with its round sides; the mesh, with its faceted sides, holds a few percent less.
