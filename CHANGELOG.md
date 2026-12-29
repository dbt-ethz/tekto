# Changelog

All notable changes to tekto. Versions follow [semantic versioning](https://semver.org);
before 1.0, breaking changes bump the minor version. See
[CONTRIBUTING.md](CONTRIBUTING.md#releases-and-versions) for how releases are made.

## Unreleased

- **Tabs in the panel are an accordion.** Their names lie one under the other, the open one with
  its controls below, so any number of names of any length fit: eight tabs in the bar on top ran out
  of the panel. This is the new default, `tabs: "stack"`, so an app with tabs looks different;
  `tabs: "top"` brings the bar back, and `"side"` is as before. The object list is one more heading
  under the app's own sections.
- **The headings of the panel are larger**, bright, with a strong line under each and under what it
  holds, and an arrow at the right that says open or closed. A click on the open one closes it, also
  where one is open at a time. The `paper` style keeps its plain titles. The line's colour is
  `getTheme().rule`.
- The object list's heading says how many objects there are, also while it is closed. `panel.addTab`
  takes such a `note` for a tab of your own.
- The headings of an accordion stay in view while a long section or list scrolls between them.
- `tabs: "top"` puts names that do not fit on a further row, and `tabs: "side"` makes the panel wider
  by its list, so the values beside the sliders are no longer cut off.
- **Fixed:** two controls of the same kind and name in different tabs of a sketch ("Width" under
  Building and under Windows) were one control, shown in the first tab only. Each tab has its own now.
- **Fixed: a callout's leader ends on its element.** It could end on a point of the element's
  bounding box beside the element, in the air: past the cut corner of a slab, or for a wall
  wholly behind the building. It now ends only where the element itself is what is seen, and
  something wholly hidden gets no leader. A frame whose middle is a gap gets its end on a member.

## 0.14.0 — 2026-12-26

The interface, gone through as a whole: numbers can be typed, every command and control is found
with ⌘K, a right click opens a menu, the parts of a model are a tree in the panel, and apps work on
a phone and a tablet. IFC files come in with their own structure. Panels look different, so look at
your app once after upgrading; in code there is **one breaking change**: `onPick` no longer hears a
right or middle click.

- **Numbers can be typed.** The value beside every slider is a field: click it and type `2.735`,
  `2,735`, a sum (`3*0.625`), or, when the control has a length `unit`, another unit (`275 cm` in a
  field in metres). A typed value need not fit the slider's steps; it stays inside its range.
  Escape goes back, and what is no number is marked and changes nothing.
- **New: `lab.number("Width", 2.4, { min: 0, unit: "m" })`** in `sketch` and `sketch2d`, and
  `{ type: "number", … }` in a param schema: a number field with arrows, for an exact size or a
  value without a natural range. The arrow keys step it (Shift ten times as far, Alt a tenth),
  and it can be dragged sideways. The fields of a `vec3` work the same way.
- **New: `unit`** on `lab.slider` and on `float` and `int` params, shown behind the value and
  given to agents with the control.
- **Changed: the panels are set in the computer's own interface font**, larger and in normal case.
  They asked for a font that tekto never loaded, so most people saw Courier. A panel with
  `panelWidth: "auto"` may come out a little narrower or wider.
- **Changed: a value shows the decimals of its steps**: 0.625 in steps of 0.025 no longer reads 0.63.
- **Fixed: the keyboard shows which control it is on**, a control's label is tied to it (click it,
  or have it read out), and a param set to `NaN` keeps its value.
- **Changed: the `Persp` / `Ortho` caption** below the axes is larger and darker, and written so.
- **New: `renderer.onSection` and `renderer.onSun`** tell an app when the cut or the sun changes,
  from the shading bar, from code or from a saved view (#112).
- **New in `viewerTools`: `ao: false`** leaves out ambient occlusion alone, and `overlays` takes the
  names of the overlays to list: `["grid", "axes"]`.
- **Fixed: a saved view of a Y-up scene** brings a sun set by its direction back where it was, not
  from another side.
- **Fixed: hidden line no longer paints thin parts black** (#113). Seen from further away, a board
  or a shell thinner than a pixel was filled with ink, wholly or by triangles.
- **Changed: a curved surface's outline in hidden line** is a closed line, as fine as the other
  edges; it was a row of dots. Its lines are also built in about half the time.
- **New: find a command.** ⌘K (Ctrl+K), or the magnifier in the menu bar, searches the menus' commands
  and the panel's buttons and controls: "pitch" goes to the Roof pitch slider in whatever tab or
  section it is. In every app; one with a command of its own on these keys keeps it. On its own:
  `commandPalette(commands)`, `panel.reveal(key)`.
- **New: a right click on the view opens a menu**: Frame, Hide, Show only this, Show all, views. An
  app puts its own above: `app.contextMenu((hit) => hit?.key ? ["edit.duplicate", "edit.delete"] :
  ["edit.add"])`, and `lab.contextMenu` in a sketch. `contextMenu: false` switches it off;
  `renderer.onContextMenu` tells the click, `popupMenu(…)` opens any menu.
- **New: `renderer.setHidden(keys)`** hides records in the view only: the model, its files and the
  objects' style stay. In appShell also as commands (`view.hideSelected`, `view.showOnlySelected`,
  `view.showAll`).
- **New: a list of the objects** in a tab of the panel: `app.objectList({ selection })`. Every
  record shown, by name and under its layer; it shares the selection with the view, filters, hides
  with an eye, renames (with `rename`), and has the view's right-click menu. It draws only the rows
  in sight, so thousands are fine. On its own, over any rows: `new ObjectList({ rows, selection })`.
- **New: the object list is a tree** where the scene knows what is part of what: storey › walls ›
  wall › window. A click on a heading selects what is in it, its eye hides it and later gives back
  what was hidden before; `swatches: true` shows colours, `note` a few words at the end of a row.
  `bindBuilding` tells the scene by itself; your own records with **`scene.describe(key, { label,
  parent, group })`**. Hiding a record from the menu hides its parts too.
- **New: `addIfcModel(scene, model)`** shows an IFC file element by element, in its own structure,
  coloured by class. `wasmUrl` in `IfcModel.parse` and `IfcFile.parse` takes the wasm's address as
  a bundler gives it. New playground page: IFC Viewer.
- **Changed: a panel's section headings are tabs one under the other**, without triangles: the open
  one is bright and joined to its controls, a folded one lies a shade behind.
- **Fixed: a panel's menus keep their arrow beside the name**; five of them in a narrow panel broke
  each over two lines.
- **New: `panel.addTab({ name, render })`** adds a tab that stays when the panel is drawn again, and
  `panel.showTab(name)` goes to one.
- **New: `app.message` / `lab.message`** says something briefly, with a button if there is a way
  back (`{ action: { label: "Undo", run } }`). A command or an import that fails now says so in the
  window, not only in the console.
- **New: a drawing has the 3D view's zoom buttons.** `SheetCanvas` shows zoom in, zoom out and fit
  in its corner (`zoomButtons: false` leaves them out), zooms with two fingers, has `zoomBy(factor)`,
  and fits the drawing into the part of the window an app's header leaves free.
- **New: apps work on a phone and a tablet.** On a phone held upright the panel is a sheet under the
  view, as high as its controls need: drag its top row for more, tap it to fold. Controls, buttons
  and menus are larger where a finger is the pointer; a **finger held still** opens the right-click
  menu, in the view and in the object list. An app embedded in a frame narrower than 600 px, and
  taller than wide, gets the same layout. The page needs
  `<meta name="viewport" content="width=device-width, initial-scale=1">` (the starter has it).
- **Changed: in a narrow view the header's tools scroll sideways** instead of covering ✎ Markup.
- **New in the documentation**: [the parts of an app](docs/apps/parts.md), [the panel](docs/apps/panel.md),
  [menus and commands](docs/apps/menus.md); the interface pages and their pictures show today's look.
- **New: `confirmDialog` and `promptDialog`** in place of the browser's `confirm` and `prompt`.
- **Changed: menus work from the keyboard**: ↑ ↓, ← → along the bar, a letter, Enter, Escape.
- **Breaking: a right or middle click no longer selects** (`onPick` is not called for it; for a right
  click listen to `renderer.onContextMenu`). With `selectOnClick`, a right
  click selects what is under it if it was not selected, and the menu is about that.

## 0.13.1 — 2026-12-26

A panel with more sections than fit keeps all its headings in view and opens one section at a
time. Nothing is renamed or removed. **One default changed:** an app with a long control panel
now opens with one section open and the others shut; `sections: "all"` keeps it as it was.

- **Changed: a control panel that is too long for its height opens one section at a time.** Every
  heading stays in view; opening a section closes the other, Shift+click keeps it open. A panel
  whose sections all fit is as before, all open. `sections: "one"` or `"all"` on `sketch`,
  `sketch2d`, `appShell` and `ControlPanel` fixes it either way; `"auto"` is the default. Section
  headings can now be reached and pressed from the keyboard.
- **Fixed: a select with a long option no longer runs out of the panel's right edge.**

## 0.13.0 — 2026-12-23

tekto starts on today's three.js again, a new project is one line, and models go to and from
Rhino, STEP, DXF, STL, GLB and Python. New geometry: booleans that stay solid, a search tree for
meshes, remeshing, NURBS intersections. **Breaking:** `MarchingCubes.extract` turns its faces
outward (they pointed inward), and `Polygon2D.triangulateWithHoles` throws for rings that cross;
the first section says what to look at. Nothing is renamed or removed; an app that uses neither
needs no change. Three new *optional* peer dependencies, none installed by itself: `manifold-3d`
(booleans), `rhino3dm` 8 (.3dm), `occt-import-js` (reading STEP).

### What to check in an app you have

- **Fixed, and it can change existing apps: `MarchingCubes.extract` turns its faces outward** for a
  signed distance (negative inside). They pointed inward. An app that turned the result itself
  (`MeshTransform.flipFaces`, swapped indices) or negated its field for this has to stop doing so.
  A density grid (high inside), which came out right by accident, now comes out inside-out and
  needs `MeshTransform.flipFaces(mesh)`. Drawn double-sided nothing looks different, but normals,
  offsets, booleans and exports follow the new side.
- **Fixed: concave polygon faces are cut into triangles inside their outline.** `Mesh.indices`
  fanned every face from its first corner, so the cap of an L-shaped extrusion was drawn, measured
  and exported with triangles outside it (`surfaceArea()` of an L 0.5 thick: 20 instead of 16).
  Faces whose fan folds over are now cut by ear clipping. All other faces keep exactly their
  triangles, and the order and count (n − 2 per face) stay. On a mesh with polygon faces the index
  now also depends on the positions: read `indices` again after moving nodes. The same holds for
  `MeshFactory.triangulate`, `Curvature`, `StreamlineTracer`, the plotter's hidden lines, Doo–Sabin
  and the cloth's normals. 200,000 quads: 3 ms instead of 1 to build; triangle meshes cost nothing.
- **Fixed: `Polygon2D.triangulateWithHoles` covers the region exactly, or throws.** With several
  holes, or a spiky outline, the cut to a hole could run through another hole or a corner, and
  triangles were missing or lay over each other: slabs with two or more openings, DXF fills. Rings may
  now also touch. Rings that cross, or a hole that is not inside, throw instead of giving part
  of the triangles. `Slab.toMesh()` cuts openings that overlap as one hole, and
  `Sheet.toDXF()` fills crossing rings as the SVG does (even-odd).
- **`BspTree` booleans give closed solids.** The union of two spheres of 960
  triangles had 1,993 open edges, of 6,240 took 10 s, and of 9,024 overflowed the stack. Now all
  three are closed, and the last takes 0.4 s. The tree is balanced; a face the other solid does
  not touch comes back uncut (`toPolygons()` gives the surface's polygons, not the tree's pieces);
  and `toMesh()` puts a corner that lies on a neighbour's edge into that edge.
  A result can still have a few open edges where faces nearly coincide (one, for two spheres of
  25,000 triangles) or far from the origin: check one that goes on with `validate({ solid: true })`.
- **`BspTree.fromMesh` keeps a closed mesh's own winding.** It turned every triangle away from the
  mesh's centre, which is wrong for anything that is not roughly convex: the inside of a torus
  came out reversed, and a boolean with it. A closed mesh that is inside-out is turned as a whole.
- `MeshFactory.revolve`: a profile that encloses a solid faces outward whichever way it is drawn.
  Drawn from the top down it was inside out, with a negative volume.

### Starting, and working with Claude

- **A new project in one line: `npx github:dbt-ethz/tekto new my-project`.** Four apps to start
  from (a study, an editable model, a drawing, a view for a Python script), with what Claude
  Code needs: a `CLAUDE.md`, a tekto skill that looks names up in the installed version, and
  the MCP server. tekto is pinned to its release and three.js to the version it was tested
  on. In a project that has tekto,
  `npx tekto agent` adds the skill and the server; `npx tekto snap <url>` and `npx tekto mcp`
  run the tools. CI makes a new project from the package and looks at every app in it.
- The package carries `playground/pages/`: the examples `llms.txt` points at.
- `llms-full.txt` lists what `lab` and the app shell can do (`Lab`, `Lab2D`, `AppShellInstance`
  with their members), so an agent can look up `lab.slider` as it looks up `Mesh.volume`.
- **`snap` shows the whole page** (`page.png`, beside `view.png`), and `--press "Export DXF"`
  presses a button or runs a command first, and keeps the file it downloads.
- `Command.run` may return anything, so `run: () => doc.undo()` type-checks.
- **Docs:** *Getting started* says what `snap` needs in an app of your own.

### Files in and out

- **Rhino and STEP.** `RhinoFile.serialize` and `RhinoFile.parse` write and read .3dm: meshes,
  points, polylines, NURBS curves and surfaces (exact), nested layers, names, colours, units;
  blocks are placed, polysurfaces come as their saved render meshes, and what is left out is named
  in `warnings`. `StepFile.serialize` writes closed meshes as STEP solids (open ones as surfaces),
  with names, colours and layers, and throws where a mesh is no valid B-rep; `StepFile.parse` reads
  STEP as meshes. Two new **optional** peer dependencies, imported only when used: `rhino3dm` 8 (for
  .3dm) and `occt-import-js` (to read STEP); writing STEP needs neither. Playground page
  *CAD Files*, docs *Rhino and STEP*.
- **`readDxf`: DXF comes in, too.** Reads ASCII DXF from R12 to today's into polylines, lines,
  arcs, circles, splines (exact `NurbsCurve`s), points, texts, solids and meshes by layer, in
  metres. Blocks are placed (turned, scaled, mirrored, in rows, nested), bulges and tilted planes
  resolved, old code pages decoded; hatches, ACIS solids and paper space are left out and counted
  in `warnings`. What `writeDxf3D` wrote comes back, and `writeDxf3D` takes the result. No new
  dependency, in `tekto/core`. Playground *DXF 3D Writer* ▸ Import DXF, docs *DXF*.
- **STL and GLB, in and out.** `StlFile.parse` reads binary and ASCII STL into a `Mesh` with
  shared nodes, `StlFile.serialize` writes binary STL. `GlbFile.serialize` writes binary glTF 2.0
  for Blender, viewers and game engines, with names, layers (as nodes), colours, opacity,
  metalness, roughness, normals, uvs and vertex colours; `GlbFile.parse` reads such files back as
  parts and lists what it left out (textures, lines, animations); compressed files throw. Both GLB
  functions take `up`, your model's up axis, since glTF is Y-up. `scene.toMeshParts()` gives a
  scene's visible meshes one by one, as `MeshPart`s, for these writers. No new dependency, all in
  `tekto/core`. Playground page *Mesh Files*, docs *STL and GLB*.
- **DXF texts are ASCII, as R12 wants.** `Ø`, `±` and `°` are written as AutoCAD's `%%c`, `%%p`
  and `%%d`, every other character (`ä`, `²`, `é`) as `\U+00E4`. They went out as UTF-8, which
  AutoCAD reads in the computer's own code page: two wrong letters each.
- `sheet.toPNG()` has the signs `± Ø ⌀ ø ³ ≤ ≥ ≈ €`; they were empty boxes.

### Geometry

- **`MeshBool`: booleans of solids that stay solids.** `const bool = await MeshBool.load({ wasmUrl })`
  once, then `bool.union(…)`, `bool.subtract(slab, ...holes)`, `bool.intersect(…)` and
  `bool.split(mesh, plane)`: `Mesh` in, closed `Mesh` out, 0.3 s for two spheres of 100,000
  triangles each. A mesh that is not a solid throws, naming it and what is wrong. It wraps
  Manifold; an app that uses it installs `manifold-3d` (a new *optional* peer dependency), any
  other app is unchanged. New playground page *Solid Booleans*.
- **`MeshBvh`** (in `tekto/core`): a search tree over a mesh, for questions that would otherwise
  loop over every face. `closestPoint(p)`, `raycast(ray)` and `raycastAll(ray)` (a ray through
  an edge does not slip between the faces), `contains(p)` and `windingNumber(p)` (inside or
  outside, also for a mesh with small gaps), `signedDistance(p)`, `facesWithin(p, radius)` and
  `facesInBox(box)`. A million triangles: 0.8 s to build, 60 MB, then 3 to 30 µs a query.
  Playground page *Mesh Queries*, docs under *Mesh queries*.
- **`MeshRemesh`** (in `tekto/core`): new triangles for an old form. `isotropic(mesh, { length })`
  gives even triangles of one edge length, their nodes on the input, with creases, open rims and
  corners kept (`creaseAngleDeg`). `simplify(mesh, { faces })` or `{ maxError }` gives as few
  triangles as still show the form (quadric error). A closed solid stays a closed solid of the
  same genus; input that is not a manifold surface throws and names the place. 200,000 triangles:
  about 3 s to even out, 0.6 s to bring down to 20,000. Playground page *Remesh & Simplify*, docs
  under *Remesh and simplify*.
- **NURBS intersections, trims and nearest points** (in `tekto/core`). `NurbsIntersect` has
  `curvePlane`, `curveCurve`, `curveSurface` (points, with how they meet: crossing, touching or
  overlapping), `surfacePlane` and `surfaceSurface` (polylines whose points lie on the exact
  curve, with their parameters). `TrimmedSurface` keeps part of a surface, with holes, and meshes
  it along the exact cut. `NurbsCurve` and `NurbsSurface` get `closestPoint(p)` (the nearest of
  all, not the nearest to a guess), exact `derivatives` and `curvature`. Surfaces that only touch
  are found but not traced, and surfaces that lie on each other throw. Playground page *NURBS
  Intersections*, docs under *NURBS intersections*.
- **`mesh.validate({ solid: true })`** also lists open edges as an issue, for a mesh that must be a
  solid. `validate()` alone counts them (`counts.boundaryEdges`, `closed`) and passes, as before.

### Python, and slow geometry

- **From Python, live: the `tekto` package in `python/` and `bindScript(doc, app)`.** A script
  sends meshes, polylines and points to a view that is open in the browser and gets the sliders
  it asked for back: `view = tekto.connect()`, `view.mesh("roof", vertices, faces)`,
  `for values in view.changes(): …`. It takes lists, numpy arrays, COMPAS and trimesh meshes and
  `Rhino.Geometry.Mesh`; Python 3.9 or newer (Rhino 8's), no dependencies. Script and page share a
  document on the dev server (`tektoCollab()`), like two people do. Playground page *From
  Python*, docs under *From Python and Rhino*.
- `scriptMesh` makes a `Mesh` of such a record; `ControlPanel.controls` lists what a panel shows.
  The collab plugin's `/records` and `/events` take a `prefix`, to hear only some keys.
- **`WorkerTask` and `serveTask`: slow geometry off the page's main thread.** A function in its
  own file, wrapped in `serveTask`, runs in a Web Worker; the sketch asks for its result with
  `task.latest([…], () => lab.invalidate())` and gets the newest one at once, `pending` while
  the next is computed. One call runs and at most one waits, so a dragged slider never queues.
  `Mesh`, vectors, `Mat4`, `Plane` and plain data go both ways; `task.run(…)` gives a promise.
  Playground page *Worker*, docs under *Slow geometry in a worker*.

### three.js

- **tekto loads on three.js r188 again.** three.js took `GTAOPass` out of its examples in r188
  (2026-12-21), and tekto imported it: a new `npm install github:dbt-ethz/tekto three` gave an
  app that did not start. Ambient occlusion now runs on tekto's own copy of the pass, so it no
  longer depends on the three.js an app brings. Its noise is seeded: the same view gives the
  same picture. CI also runs the browser tests on the newest three.js, and every Monday. On
  0.12.2 or older, install `three@0.187`.

## 0.12.2 — 2026-12-22

A heavy sketch can wait for the release of a drag: `lab.onHandleDrag`. Additive: nothing is
renamed or removed, and no default changes; an existing app needs no change.

- **`lab.onHandleDrag(fn)`: a heavy sketch can wait for the release of a drag.** A dragged
  handle re-runs the whole `sketch()` at every move. The callback gets the handle's name and
  new position before that run; return `true` and the move passes without one: the handle
  follows the pointer by itself, and the sketch runs once, on release, with its last
  position (`lab.handles()` hands it to `onDrag` then). In the meantime show a quick preview
  of your own, or nothing. Anything else re-runs as before. Per run, like `onHandlePick`.
  From buchholz-stair, where a hand patch to tekto's built code did this for live NURBS
  editing. Playground page *Drag Handles*, docs under *sketch*.

## 0.12.1 — 2026-12-22

A camera with a lens for the 2D canvas, from the lecture's camera app (a house, trees and
people seen through a lens): `Perspective` beside `Axonometric`, `Photo` for the arithmetic of
a photograph, `DepthOrder` for an exact painter's order, and `LSystem` for growth. Additive:
nothing is renamed or removed, and no default changes; an existing app needs no change. In the
docs, the sidebar's groups start folded.

- **`Perspective`** (in `tekto/core` and `tekto/2d`): a camera with a lens for a 2D canvas, the counterpart of `Axonometric`. `new Perspective({ eye, target, focalLength, verticals })` projects onto a sensor (mm, y up); `verticals: "shift"` keeps the camera level and shifts the lens, so vertical edges stay parallel. `polygons(…)` returns the faces far first, culled, cut just in front of the lens; `fit(w, h)` places the sensor in the drawing area.
- **`Photo`**: the arithmetic of a photograph: `angleOfView`, `hyperfocal`, `depthOfField`, `blur` (the circle of confusion of a point out of focus), `exposureValue`, `iso`.
- **`DepthOrder`**: an exact painter's order for faces that overlap (a roof over a wall), where sorting by mean depth lets faces come and go as the view turns. Built once from convex polygons on a `BspTree`; `from(eye)` and `along(forward)` return the pieces far first, each marking which of its `edges` are the face's own, so the cuts are not outlined. `Perspective.polygons` and `Axonometric.polygons` take a `DepthOrder` in place of a list; an `AxoPolygon` then carries `edges`.
- **`LSystem`**: `LSystem.rewrite(axiom, rules, generations)` and `LSystem.turtle(string, options)`, a turtle in three dimensions (`F f + − & ^ \ / | [ ]`) with lengths and widths that shrink per branch, a tropism, seeded variation and branches left out at random. It returns segments and marks (points and widths), for a drawing or a mesh.

## 0.12.0 — 2026-12-22

The three.js objects under a view move behind one name, and a view becomes data you can save.
**Breaking:** what an app reached on the renderer as `threeScene`, `camera`, `renderer`,
`controls`, `getThreeObject`, `addExternalObject`, `removeExternalObject`,
`setEnvironmentSource` and `setSky(texture)` is now on `renderer.three` (and `sketch.three`);
`pick` and `screenToPlane` speak tekto's `Vec3` and `Plane`. The table below gives each rename;
an app that names none of these needs no change. Additive: `viewState()` / `setViewState()`
keep and restore a whole view as JSON. Inside the library, `src/` is now organised by domain;
the entries export the same names as before.

- **Breaking: the three.js objects under a view are in one place, `renderer.three`.** The
  rest of `ThreeRenderer` now takes and gives tekto's own types only, so the code that names
  three.js in an app is the code that reads `.three`. Rename:

  | Before | Now |
  |---|---|
  | `renderer.threeScene` | `renderer.three.scene` |
  | `renderer.camera` / `renderer.activeCamera` | `renderer.three.camera` / `renderer.three.activeCamera` |
  | `renderer.renderer` | `renderer.three.renderer` |
  | `renderer.controls` | `renderer.three.controls` |
  | `renderer.getThreeObject(id)` | `renderer.three.object(id)` |
  | `renderer.addExternalObject(obj, id)` / `removeExternalObject(id)` | `renderer.three.add(obj, id)` / `renderer.three.remove(id)` |
  | `renderer.setEnvironmentSource(texture)` | `renderer.three.setEnvironmentSource(texture)` |
  | `renderer.setSky(texture)` (a three.js texture) | `renderer.three.setSky(texture)` |

  `renderer.setSky` keeps a sample sky's name, an image or a canvas. On a sketch instance,
  `addExternalObject`, `removeExternalObject` and `setEnvironmentSource` are
  `sketch.three.add`, `sketch.three.remove` and `sketch.three.setEnvironmentSource`.
  `renderer.pick` gives its point as a tekto `Vec3`, and `renderer.screenToPlane` takes a
  tekto `Plane` and gives a `Vec3` (both were three.js types). The canvas is
  `renderer.canvasEl`, as before. New type: `ThreeAccess`.
- **A view as plain data: `renderer.viewState()` and `setViewState(state)`.** The camera,
  render mode, lighting, sun, daylight, sky, ambient occlusion, section and overlays as one
  JSON value, to keep with a document, share with another window or hand to an agent;
  `setViewState` puts it back, or changes only the parts a state names. The camera alone is
  `cameraState()` and the new `setCameraState(state, { animate })`. `cameraState()` now also
  gives `height` (how much of the world the view shows at its target: an orthographic view's
  zoom, so a plan comes back at the same size) and `inside` (after `walkTo`). New types
  `ViewState` and `CameraState`, in `tekto/core`. See the docs' *Saved views*.
- **Internal: `src/` is organised by domain, in layers, and CI checks it.** The folders are
  now `kernel` (was `core`: math, geometry, mesh, graph, voxel, sdf), `environment` (sun,
  skies, people), `analysis`, `simulation`, `fabrication` (3D printing), `drawing` (`Sheet`,
  the DXF and PDF writers), `io`, `scene`, `doc` (was `collab`, with `ParamStore` and the
  steps), `bim` (with all of IFC), `ui` (was `gui`), `viewer` (was `render`; three.js only
  in `viewer/three/`) and `app` (was `sketch`). A folder imports only from the folders
  below it; `tools/check-layers.mjs` reads every import and fails on one that points the
  wrong way, and `npm run lint` runs it. Nothing an app imports has changed: the entries
  (`tekto`, `tekto/core`, `tekto/2d`, `tekto/react`) export the same names. A branch made
  before this needs `main` merged in; git follows the moved files.

## 0.11.2 — 2026-12-22

People, skies and 3D printing: a walking figure shaped as a lay figure (men and women, told
apart by their build), its body as data you can save and exchange; sample skies that light a
model and stand behind it; a print's extrusion path as a mesh, and a slicer from a form to that
path. Additive: nothing is renamed or removed. What an existing app can notice: a Sky button in
every 3D view's header (`viewerTools: { sky: false }` leaves it out); a flat roof or a joisted
slab over a footprint that is not a rectangle now gets its full overhang and rim
(`Polygon2D.offset` fixed); `lab.log` values and titles show HTML as text; the dev server's
tekto endpoints refuse calls from other web pages; and the `three` range starts at 0.163.

- **3D printing: a slicer.** A form given as a mesh is cut into the layers a printer lays, and
  the layers turned into the nozzle's path. `sliceMesh(mesh, { layerHeight })` gives each
  layer's outlines at the centre of its bead: closed (counter-clockwise round material,
  clockwise round a hole) or open where the mesh ends. A mesh whose triangles don't share
  their corners (an STL) slices the same. `printSlices(layers, { spiral?, inset?, start?, join? })`
  gives the beads, ready for `beadMesh` and `printStats`. It prints one spiral where every
  layer has one outline, else layer by layer: the nearest outline next, a seam where it
  starts, a single wall back and forth, a new bead after a travel. `inset` puts the print's
  outside on the form's surface, and leaves out material too thin for a bead. Both are in
  `tekto/core`. The playground's *Slicer* page slices five forms, or an OBJ of your own. The
  3D-printing code lives in `src/core/print3d/`.

- **Fixed: `Polygon2D.offset` moves every side by the distance, at any corner.** It moved a
  corner by `d / sin` of half its turn instead of `d / cos`, which is right only at 90°: a
  hexagon's corners went 0.2 for 0.1. It also took the way out from each corner's turn, so an
  inner corner went the wrong way, as did a point where the outline runs straight on in a
  clockwise ring. Now the ring's winding says which way is out. Rectangles are unchanged.
  Corrected with it: a flat `Roof` over an L-shaped (or any non-rectangular) footprint, whose
  overhang was pulled in at the inner corner (an L of 56 m² with 0.5 m all round gave 70 m², not
  75), and the rim of a non-rectangular `JoistedSlab`.

- **Figure models: a body as data, on a skeleton that stays the same.** What a figure is built
  of is now a figure model, plain JSON: its solids placed on the joints (a ball `at` a point, or
  a capsule `from` one point `to` another; points are joints moved by offsets in the body's
  frames). `figureModels` holds the versions the figure has had: `layFigure` (the default),
  `layFigureHair`, `jointed` and `abstract`. `writeFigureModel(model)` gives a model as JSON, one
  part to a line, and `readFigureModel(text)` reads one back, checking it part by part. A figure
  takes one as `model` (`figureMesh`, `new Figure`, `figureBody(height, sex, model)`), and
  `figure.setModel(model)` rebuilds a figure as another. `FigureBody` gains `model`;
  `figureParts(joints, body)` builds what the body's model says. The playground's Figures page
  chooses a model, saves it and opens one from a file.
- **People: shaped as a Gliederpuppe, as women, and in plastic.** The figure now has the parts of
  the wooden artist's mannequin: limbs with round ends and a narrower ball at every joint, a
  ribcage wide at the shoulders that rounds in below like a shield, the shoulder balls beside it,
  a round waist, a pelvis widening to the seat, an egg of a head, pointed paddle hands and wedge
  feet. Its solids are balls and a new `"capsule"` (`FigurePart.solid`): a tapered round with domed
  ends, its domes given by `FigurePart.ends`; `capsuleOutline(part, steps)` gives its outline, for
  a renderer of your own (it replaces the flat-ended `"frustum"`). `figureMesh({ sex: "female" })` and
  `new Figure({ sex: "female" })` give a woman: 1.65 m unless a `height` is given, and, as a
  female lay figure, the same parts in another build: narrower shoulders, a ribcage narrowing
  more, a pinched waist, a pelvis nearly as wide as her shoulders, slimmer arms and smaller hands
  and feet, so she reads as a woman from any side and at a distance; she walks with her feet
  nearer one line and a little more roll of the hips. The default stays `"male"`.
  `figureBody(height, sex)` takes the sex as its second argument (type `FigureSex`);
  `figureParts` gives 29 solids for either. `new Figure({ finish: "plastic" })` makes a figure glossy and clear-coated,
  like a model maker's figure in a strong colour. The playground's "Figures" page shows women
  and men.
- **3D printing: the extrusion path, and the bead it leaves as a mesh.** A print is one long
  bead laid layer on layer, and can now be modelled as that. `printSpiral({ outline, height,
  layerHeight })` gives the path a nozzle travels round an outline: one spiral that climbs a
  layer per turn (vase mode), or with `spiral: false` a closed ring per layer and the step up
  between two, the seam. `beadMesh(path, { width, height })` turns any path into the bead as a
  closed mesh: flat where it lies on the layer below, round at its sides, mitred at corners,
  with a width and a colour per point (`width: (i) => …`, `color: (i, metres) => …`).
  `printStats(path, { width, height, density, speed })` gives metres of bead, volume, kilograms
  and print time. All three are in `tekto/core` (no three.js): they run in Node, for a check or
  an export. Playground page "Print Path", docs page Geometry ▸ Print paths.
- **Skies: sample skies that light a model and stand behind it.** `renderer.setSky("overcast")`
  puts up a sky made in code, with no image file: `overcast` (the CIE overcast sky, soft light
  without a direction), `clear` (blue, with the sun's glow where the view's sun stands: pale at
  noon, orange at a low sun, dark at night), `dusk`, `studio` (a softbox) and `white`. They are
  abstract and high dynamic range. A sky also says how much of the direct sun it leaves: all of
  it when clear, a faint shadow under cloud or a softbox, none in white light. `{ intensity, background }` set how strong a sky is and whether
  it shows behind the model; `SKIES` lists them and `renderer.sky` tells what is up. **Every 3D
  view's header has a new Sky button** (the dome, beside the sun): a tile per sky, a strength
  slider and "Behind the model"; picking one switches to Studio, whose materials a sky lights.
  An app that does not want it sets `viewerTools: { sky: false }`. `setSky(texture | image |
  canvas)` is unchanged. Playground page "Skies", docs under Viewer ▸ Lighting.
- **People: a figure that stands and walks.** `figureMesh({ at, heading, height })` gives a
  person as one closed mesh, standing or caught mid-stride (`speed`, `phase`), for scale in a
  scene, a drawing or an export. `new Figure({ color, height })` is the same person for a 3D
  view, walking: add `figure.root` to the renderer, place and turn it, and call
  `figure.advance(distance, speed)` and `figure.update({ speed })` each frame. The stride
  follows the distance covered, so a foot on the ground does not slide; stride length and
  cadence come from the speed and the leg, speed 0 stands, a negative speed walks backwards,
  `lookYaw` / `lookPitch` turn the head. One colour, abstract, jointed like a lay figure. The
  parts underneath are in `tekto/core`, without three.js: `figureBody`, `figureStride`,
  `figurePose` (joints) and `figureParts` (solids). Playground page "Figures", docs page
  Viewer ▸ Figures.
- **Fix: a step's code line is right in a checkout of any folder name.** The steps panel, and the
  source line a mark or the scene summary gives for an object, found the line by skipping stack
  frames from a folder called `tekto`. In a clone or fork under another name they pointed into the library
  (`AgentBridge.ts:555`), and an app of its own in a folder `tekto/src` got no line at all.
  tekto's files are now told by where the library itself was loaded from.
- **Development: the test tools are current, and `npm run test:coverage` works.** vitest 2 → 5,
  and `vite`, which the playground and the browser tests always ran on, is now named as a dev
  dependency (8). `npm audit` goes from 8 findings (3 critical) to 3: the ones left are in the
  Vite 5 that VitePress brings to build the docs. Working on tekto needs Node 22.12 or newer;
  nothing changes for an app that uses tekto.
- **Fix: the `three` peer range starts at 0.163, where tekto works, and CI runs it.** The range
  said `>=0.159.0`, but tekto does not load on 0.159 (`GTAOPass`, which ambient occlusion
  imports, arrived in 0.160), and on 0.160–0.162 `setSky` cannot stand a panorama upright in a
  Z-up app (`backgroundRotation` arrived in 0.163). From 0.163 every browser test passes, and
  CI now runs them a second time on the oldest three.js the range allows. No known app is
  below 0.169.
- **Fix (security): the dev server's tekto endpoints take calls only from its own pages.** The
  routes of `tekto/markup-vite` and `tekto/collab-vite` (`/__tekto/markup`, `/__tekto/agent`,
  `/__tekto/collab`) answered any request, so any web page open in the same browser could edit
  the model a person had open or write records to `.tekto/`. They now refuse (403) a request
  from another origin and a host name that is not the dev server's (Vite's own rule: localhost,
  an IP address, or a name in `server.allowedHosts`), and stop reading a body past 64 MB.
  Programs that are not a browser (an agent, `tools/mcp.mjs`, curl) are unaffected. A dev
  server reached through a proxy that rewrites the `Host` header is refused: let the proxy
  keep the host, and name it in `server.allowedHosts`. On an https dev server (HTTP/2) the
  host is read from `:authority`.
- **Fix (security): a log line or a title is shown as text, not run as HTML.** `lab.log(label,
  value)` in `sketch()` and `sketch2d()`, and the `title` of all three harnesses, were written
  into the page as markup, so a string from a shared document or an imported file (an IFC
  element's name) that contained a tag was executed. They are escaped now; a log that relied
  on HTML (`"12 m<sup>2</sup>"`) shows its tags: write the character (`"12 m²"`).

## 0.11.1 — 2026-11-23

Colour scales for analysis values, and what the lecture apps' upgrade to 0.11.0 asked for: the
agent docs reachable from a consuming project, Undo per app when several share a page, stable
panel styling hooks. Additive only: nothing breaks, and no default changes except the panel's
heading and label column below.

From the lecture apps' upgrade to 0.11.0 (29 `sketch2d` figures in one book):

- **Agents find the docs from a consuming project.** The README's first screen says to read `node_modules/tekto/llms.txt`; every entry's `.d.ts` starts with a pointer to `llms.txt`, `llms-full.txt` and `CHANGELOG.md`; the package now ships `CHANGELOG.md` and exports `tekto/llms.txt`, `tekto/llms-full.txt`, `tekto/CHANGELOG.md` and `tekto/package.json`. The llms.txt link to CLAUDE.md (rules for editing tekto itself) goes to GitHub, as the file is not shipped.
- **Start-here table:** rows for 3D booleans (`BspTree` → `Mesh.fromArrays`), contours (`MarchingSquares.contours`), distance fields (`Sdf*` → `VoxelGrid` → `MarchingCubes`) and hidden-line drawings.
- **`sketch2d({ keys: "app" | false })`**: keys only while the app has focus, or none, so several apps on one page each undo their own. `Commands.bindKeys(target)` takes any `EventTarget`.
- **Panel styling hooks, stable:** `[data-tekto-controls]` on the controls column, and the CSS variables `--tekto-panel-bg`, `--tekto-panel-border`, `--tekto-status-bg` beside the existing `data-tekto-panel*`, `data-tekto-status` and `--tekto-label-w` (docs: Sketch 2D → Several apps on one page).
- **Panel:** the first group, when it is the default "Parameters", has no heading under the panel's own "Parameters" row. In a narrow panel the label column gives way to the control (down to 40 % of the row), so a long label wraps instead of cutting the slider's value off; the value never shrinks.

Also new:

- **Colour ramps and a legend**: `ColorRamp` (in `tekto/core`) colours analysis values by the
  job the colour does — `sequential()` for magnitude (one blue, light → dark; the near-zero end
  recedes into the background, so on tekto's dark view low is the dark step), `diverging()` for
  polarity (blue and red arms of equal steps on the same lightness, meeting at a neutral grey),
  `categorical()` for identity (8 colours in a fixed order; past 8, fold into "other"). No
  rainbow; dark and light are each their own validated steps (`"dark"` is the default). Stops are
  interpolated in OKLab; `colors(values, range)` gives per-node RGBA for `Mesh.setColors` in the
  linear light the renderer reads, so the view shows the legend's colours. `colorLegend` draws
  the key — a bar with round-number ticks, or labelled swatches — in theme ink, over a corner of
  the view (in snapshots and ✎ Markup) or in a panel row. Lit faces darken their colour: the
  renderer config `flatLighting: "plain"` keeps them true to the legend. New page *Colour
  Ramps*; *Voxel Grid 2D*'s Blur scene uses the sequential ramp in place of its own rainbow.

## 0.11.0 — 2026-11-22

An agent on the live model and a person who decides: the MCP server joins a shared document with nobody's app open (or works on a file), looks at floor plans it draws itself, and proposes changes that wait for a person to accept or reject. One interface for every app: a shared panel frame, a paper style for 2D figures, a menu bar with Undo, the viewer header in every 3D view, a grey dark theme, the sun by date and place, hidden line on paper. Also: closed round meshes, contours as polylines, drag handles and axonometric views for 2D sketches, timber/steel/concrete stairs, drawings in an architectural graphic language, and the 28 lecture apps in the playground.

**Breaking:** `MeshFactory.sphere`, `torus`, `cylinder` and a full `revolve` have fewer vertices (seams, poles and axis points are shared): code that counts their vertices or reads them by index in the old layout must change. A sketch's Export ▾ / Import ▾ buttons are now File menu items (`lab.registerExport` / `registerImport` as before). **Changed defaults:** the dark theme is neutral grey (`getTheme()`; the view `#0b0b0b`, was `#0a0b14`); hidden line draws on white paper in a dark app (`hiddenLineInverse: true` keeps it dark); `sketch`, `sketch2d` and `appShell` show a menu bar and a panel top row, and an app without controls has no panel; `appShell` shows the viewer header; a 2D sketch redraws after its pointer handlers; drawings' annotation is smaller (text 2 mm, dimensions 1.8 mm) and view titles carry their scale.

- **The panel has a top row of its own, and an empty panel is not there.** The first row of
  the panel in `sketch`, `sketch2d` and `appShell` belongs to its frame: the panel's name on
  the left ("Parameters"; `panelTitle` changes it, `""` leaves it free; a paper figure shows
  its title there) and the fold chevron on the right. The controls start below it, so nothing
  sits beside the chevron any more, and the row is as high as the viewer header, one band
  across the app. An app that declares no control has no panel at all — no column, no rail,
  no chevron — and the view takes the whole width; the panel appears with its first content.
  A panel whose controls are all ungrouped lists them without the "Parameters" heading
  (the top row says it already).
  A folded panel takes no room either (it used to leave a rail down the whole height): the
  chevron that brings it back sits in the view's top left corner, where the viewer header
  moves its own content aside.

- **Hidden line is a drawing on white paper, in a dark app too.** It used to fill the faces
  with the view's background and draw the creases in a fixed dark grey: on a dark view, faint
  grey lines on black. Now the view turns white while the mode is on, with dark lines and a
  pale grid (an app whose background is light keeps it); a sunset no longer tints the page.
  Clicking the Hidden line button again, or View ▸ Hidden line: paper / inverse
  (`view.hiddenLineInverse`), draws it inverse: light lines on the dark view
  (`renderer.setHiddenLineInverse(on)`, `hiddenLineInverse` in the config). Lines, points,
  labels and edge colours that would vanish into the page (a white line on white paper) are
  drawn in the drawing's ink; others keep their colour. `hiddenLinePage` and `inkOn` are the
  rules, exported. An app that relied on hidden line staying dark sets `hiddenLineInverse: true`.

- **The sun by date and place is in the viewer's sun menu.** The sun button of the viewer
  header (and of the corner shading bar) has a fourth choice beside Morning, Noon and Sunset:
  Date, which opens a place (24 cities, or a latitude and longitude), the model's north, a
  day, an hour and Now under the row, with the sun's altitude and azimuth. North is CAD's
  "true north": degrees clockwise from the model's +Y axis (up on the plan) to north, 0 by
  default (`north` on the site). It lights the model as the named suns
  do (Studio, the light following the sun, so the evening and the night come with the hour),
  and it is in every 3D view: `sketch`, `appShell`, a bare `ThreeRenderer`. In code:
  `renderer.setSunAt({ latitude, longitude, date: "2026-06-21", hour: 17 })` and
  `renderer.sunSite`; `sunFor(site)`, `SUN_PLACES` and the `SunSite` type are exported. Hours
  are the place's standard time (no summer time). The place last chosen is remembered. The
  playground's own Sun dropdown in its top bar is gone, and with it the sun it pushed into
  every sketch page on load: a page starts with the renderer's default sun.

- **The dark theme is grey, not blue.** Panels, bars, menus and the viewer header are a neutral
  dark grey (`#1e1e1e`, as an editor's dark theme), with grey borders and text; the view behind
  them (a 3D view, a 2D canvas) is darker still, almost black (`#0b0b0b`, was the navy
  `#0a0b14`), and its grid lines are grey. `getTheme()` returns the new colours, so an app
  that reads the theme follows; an app that set `background: 0x0a0b14` itself keeps it. No
  chrome is green: the playground's name and hovers are white.

- **A menu bar, and Undo in every app.** `sketch`, `sketch2d` and `appShell` now show a menu
  bar drawn from the app's commands: File, Edit and View first, then the app's own menus, each
  command in the menu its `group` names (`app.commands.add({ id: "file.save", label: "Save
  JSON", keys: "Mod+S", group: "File", run })`, `lab.command(…)`), with its keys beside it and
  greyed while it cannot run. It sits in the title bar, or in the slot of a shell that has a
  bar of its own (an element marked `data-tekto-menu-slot`, as the playground's); `menuBar(
  commands)` and `menuSlot` are exported for an app with its own chrome. Exports and imports
  registered with `lab.registerExport` / `registerImport` are File items and commands
  (`file.export.ifc`); the sketch's own Export ▾ / Import ▾ buttons are gone. Edit ▸ Undo and
  Redo (Mod+Z, Shift+Mod+Z) work over the controls of every app (`ParamHistory`: one step per
  finished change, a slider drag is one); an app with a `Doc` declares `edit.undo` over its
  document as before, which replaces it. A 2D sketch has `commands` now. The paper style shows
  no menu bar; its keys work. The playground's House, Site Editor, Framed Floor, Roofs and
  Drawing Sheet pages moved their File and History buttons from the sidebar into the menus.

- **✎ Markup's bar says what it is for.** Its first line is a sentence on what to do next
  (draw, type what should change at the mark, where the marks go), and the buttons say what
  they act on: **Undo mark**, **Clear marks**, **Pin notes to the model** (was "Keep as
  notes") and **Save for Claude** (was "Save"). The box in the bar is the "general
  instruction, not tied to a mark", a mark's own box asks "what should change here?". The
  buttons that need a mark are greyed out until there is one. No API change.

- **The viewer's tools in every 3D view.** The viewer header (a strip across the top of the
  view with icons for the render style, lighting, ambient occlusion, sun, section, overlays and
  snapshot, ✎ Markup at its end) and the axis widget with the zoom column under it are now the
  default of `sketch()` and `appShell()`, also inside a shell such as the playground.
  `viewerTools: { sun: false, section: false, … }` drops single tools (`ViewerTools`: `modes`,
  `light`, `sun`, `section`, `overlays`, `snapshot`, `zoom`), and
  `renderer.setViewerToolsVisible(false)` hides them while the view shows something they do not
  apply to (a drawing laid over it). **Changed defaults:** `navGizmo` is on (`navGizmo: false`
  for an app with its own panels in that corner); `appShell`'s `shadingBar` is `"header"` (was
  off) and its text toolbar `topBar` is off (was on): `topBar: true` shows it as before, and it
  is the only place with the sun for a date and a site. An `appShell` inside a shell (`<div
  data-shell>`) drops its title bar (`showHeader: true` keeps it). The playground's own Render,
  Cut and Light dropdowns are gone: they repeated the header.
  `PresenceBar` (shared editing) now takes its place in the header's row by itself, between
  the view's tools and ✎ Markup, when the view has a header; a given `position` floats it as
  before.

- **One panel frame, a paper style, tabs down the side.** The control panel now behaves the
  same in `sketch`, `sketch2d` and `appShell`: drag its right edge to resize it (double-click to
  reset), fold it with the chevron at its top right corner (it used to sit in the header of a
  2D sketch, and an `appShell` had none), both remembered per app title. `panelWidth: "auto"`
  sizes the panel to its longest label and widest control, and the label column now fits its
  labels (56 to 170 px) instead of a fixed 80. `tabs: "side"` lists a panel's tabs down its left
  edge, each with its number of controls, for more and longer names than the bar on top holds;
  `lab.slider/toggle/select/colorPicker/button` of a 2D sketch take `tab`. `sketch2d(fn,
  { style: "paper" })` draws the app as a figure in a book: white, one ink, no title bar, section
  names without arrows, the panel as wide as it needs (`UiStyle`, `getTheme("paper")`). The
  playground's lecture apps use it. Changed for every app: labels are shown as written
  ("Width m" was shown as "Width M"; a control declared without a label gets one from its key,
  "floorHeight" reads "Floor height"); the status line of a 2D sketch (`lab.log`) is a row under
  the canvas and no longer a box over the drawing; a 2D sketch inside a shell (`<div
  data-shell>`) drops its own title bar, as a 3D sketch does (`showHeader: true` keeps it).

- **Round meshes are closed.** `MeshFactory.sphere`, `torus`, `cylinder` (and a cone, a top
  or bottom radius of 0) and a full `revolve` no longer repeat the seam, the poles, a cone's tip
  or a profile point on the axis: each is one vertex, so these meshes have no open edges and
  subdivision, curvature and booleans work on them without `weldVertices`. They have fewer
  vertices than before (a torus `segments × sides`, was `(segments + 1) × (sides + 1)`), and
  vertex normals are now smooth across the seam. Code that counted vertices or read them by
  index in the old layout needs updating.

- **Contours as polylines.** `MarchingSquares.contours(values, nx, ny, iso, …)` and
  `contoursFromGrid(grid, iso)` join the iso-lines into `{ points, closed }` polylines: closed
  loops (counter-clockwise around values above `iso`, clockwise around a hole) and open lines
  from border to border. The grid layout (`values[x * ny + y]`) is now documented.

- **2D sketches redraw after pointer input, and have drag handles.** After an
  `onPointerDown/Move/Up` handler runs, the canvas is drawn again, so a drag shows live without
  `lab.animate(() => {})`. `lab.redraw()` draws once more after other changes.
  `lab.dragHandle(x, y, { name, view, constrain })` is a point the person drags: drawn over the
  drawing, found under the pointer, its moves re-run the sketch; with `view` (`{ scale, x, y }`,
  what `fitSheet` returns) it works in model coordinates, y up.

- **Axonometric views for 2D drawings.** `Axonometric({ azimuth, elevation, up })` (and
  `Axonometric.isometric()`) projects 3D points for a canvas or a Sheet: `polygons` and
  `meshFaces` cull the faces turned away, sort the rest far to near and give each a light value;
  `fit` places them in an area; `sheetProjection()` is a Sheet view's `project`. In
  `tekto/core` and `tekto/2d`. New playground page: Axonometric.
- **Proposals: an agent's change waits for a person.** `tekto_propose` (in every mode of the
  MCP server) stores a patch in the document as an open proposal instead of applying it, with a
  label and a note saying why, and answers with what the check would say if it were applied:
  the issues it would cause and the ones it would settle. `ProposalBar` shows each open proposal
  over the view (who, why, the records added, changed field by field, removed) with Accept and
  Reject: accepting is one undo step, and undoing it reopens the proposal; a rejection keeps the
  reason for the agent, which reads it with `tekto_proposals`. `tools/mcp.mjs --propose` offers
  no `tekto_apply` and no `tekto_undo`: the way to run an agent in the background on a shared
  model. Proposals are records in the document's `proposals` collection, so they are shared
  live, saved with a file and kept as history. In code: `propose`, `listProposals`,
  `acceptProposal`, `rejectProposal`, `patchedCollections`; `BuildingSession.propose`,
  `.proposals`, `.accept`, `.reject`, `.preview`, and `snapshot({ proposal })`, which draws the
  plans as the proposal would leave them, its changes in red (`buildingPlan({ highlight })`);
  `applyPatch(…, { dryRun: true })`; `agentDoc({ preview })`. The House page has the bar.

- **An agent on the live model, with nobody's app open.** `tools/mcp.mjs --doc house` makes the
  MCP server join a shared document as one more participant instead of reaching into an open
  tab: people who have the app open see the agent's edits arrive, it sees theirs, and there is
  one model, not copies of a file. `--file house.json` does the same on a file when there is no
  server (the document the House app saves and opens, created with the first edit). Both offer
  `tekto_info`, `tekto_records`, `tekto_apply`, `tekto_check`, `tekto_undo`, `tekto_snapshot`
  (a floor plan per storey as an image, every part labelled with its record id, the model's
  coordinates along the edges) and the new `tekto_export` (IFC, or the plans as SVG or DXF).
  In code: `BuildingSession` (in `tekto/core`, no three.js) holds a `Doc`, saved JSON or plain
  records and gives `info`, `records`, `apply`, `check`, `undo`, `snapshot`, `toJSON`, `toIfc`.
  `devServerAdapter({ endpoint, user })` now also runs in Node (a fixed `user`, the event
  stream read with fetch). The page mode of the server is unchanged.

- **Floor plans of a building, and drawings as PNG.** `buildingPlan(building, { storey })`
  draws a building's plans as a `Sheet`: walls solid between their openings, windows with their
  glass line, rooms in their colour with name and area, stairs, each part keyed by its record.
  `sheet.toPNG({ width })` (and `rasterizeSheet`, `encodePNG`) draws any sheet into pixels with
  no browser, text in a built-in stroke font, so an agent in Node can look at what it drew.

- **Stairs built as timber, steel or concrete.** `new Stair({ structure })`, and `structure` on
  a building's stair record, choose how the flights are built: `"concrete"` puts the steps on a
  160 mm waist slab, `"timber"` sets 50 mm treads between two 60 × 300 mm stringers with open
  risers, `"steel"` folds an 8 mm plate into treads and risers on two flat stringers. The default
  stays `"solid"` (each step a block down to the floor, the massing), so existing stairs are
  unchanged. The landing defaults to the structure's thickness (0.2 m, 0.12 timber, 0.08 steel).
  `stair.parts()` gives each flight's parts as side profiles (`StairPart`: the outline along the
  flight and its height, and where it runs across), for sections and elevations drawn from the
  same stair; the Sketch + drawing page draws a section through it. The House page's stair is
  timber; Framed Floor chooses the structure.

- **Drawings that read as architectural plans.** A `Sheet` now draws in a minimal graphic
  language, the way an office's plans do. Annotation is smaller: text 2 mm on paper (was 2.5),
  dimensions, levels and leaders 1.8 mm. View titles sit above the view on the left, at 3.5 mm,
  and say their scale: `{ title: "Plan" }` on a 1:50 sheet reads "Plan 1:50", a detail enlarged
  five times "Column head 1:10". A title that already gives a scale keeps it as written, and
  `titleScale: false` leaves it off. `sheet.titleBlock({ office, project, title, phase, number,
  date, drawn, checked, format, revisions, notes })` adds the plan head (Plankopf) beside the
  drawing, level with its top: who and what, the plan number in a ruled box with its date, scale
  and format, a revisions table and notes. `DRAWING_PALETTE` gives the colours to draw with:
  ink and greys for lines and annotation, pale fills for what is cut (steel, concrete, timber,
  poche) and one accent to use sparingly. The view titles and annotation sizes are visible
  changes: apps that set `size` or give titles with a scale ("Plan 1:50") draw as before,
  except that titles now sit above-left rather than centred below.
- **Labels line up in drawings.** A level mark's text stands on a level line through the
  triangle's tip (it was centred beside the triangle, floating), and a leader that does not end
  level gets a 3 mm level shoulder, so its text always continues a level line.

## 0.10.1 — 2026-11-15

Callouts as a key beside the model: one label with a leader to each thing it names, curved leaders, labels as a list, and leader ends for an app's own column (BuildGraph's products view).

- **One callout, many leaders.** `CalloutItem.leaders: "each"` draws a leader from one label to
  each entry of `objects` (an object id, or a record key and everything drawn for it), and the
  label sits level with the middle of their ends. For a label that names what many elements
  share, a product or a material: the margin holds one label per thing rather than one per
  element, and every element still has its line. Only the entries the reader can see get one;
  an entry behind another, even one of the same label, gets none. `CalloutItem.side` keeps a
  label to one margin whichever half its anchors are in, so a column of products down the left
  reads as a key. The default is unchanged: one leader to the centre of everything in
  `objects`, in the nearer margin. Leaders are SVG paths now (`leaderPath`), a fan sharing one
  knee, or with `leaderShape: "curve"` a curve to each end, level where it leaves the label and
  level where it arrives, as a diagram's edges are drawn. `setCalloutHighlight(ids, colour)`
  shows labels and their leaders as the ones meant, the one naming what the pointer is over
  in the model, say, without touching the layout. `setCallouts(items, { stack: "list", title })`
  lists the labels from the top of their margin in the order given, on a column headed by
  `title`, like a key: they stay put while the model turns, only the leaders move, and a label
  whose things are all behind others stays listed without a leader; what lies under the column
  counts as out of sight. With `labels: false` it draws no
  labels and reports, after every frame, where each callout's leaders would end (`onEnds`): for
  an app that lists the labels in a column of its own, outside the view, and draws the leaders
  into it, with the same rule for what the reader can see.
## 0.10.0 — 2026-11-15

A building as data that an agent can write, read and correct in the app a person has open: building records with checks, roofs, stairs with landings and filled openings; an MCP server over the open tab; notes as the agent's to-do list; a program read as its steps. Also the viewer header and shading bar in every sketch, Rhino-style layers, Voronoi and particle relaxation in 2D.

**Breaking:** a `Stair` flight draws `risers − 1` treads (see below). **Changed defaults:** `sketch()` shows the viewer header; `IfcWriter` writes doors and windows with their frame, glass and leaves (`openingFills: false` keeps the box).

- **Notes are how a person tells an agent what to change**: a `Note` has a `status` (open
  until done) and `replies`; `NotesLayer` gains `reply`, `resolve`, `reopen` and `describe`
  (the notes as a list), and its card shows the replies with a reply box and Done / Reopen; a
  done note keeps a grey pin. In an app with notes, ✎ Markup's **Save** keeps the marks as
  notes too (the bundle names each mark's `noteKey`). Agents: `__tekto.notes`, relay calls
  `notes` / `noteReply` / `noteResolve`, MCP tools **`tekto_notes`**, **`tekto_note_reply`**,
  **`tekto_note_resolve`**; `tekto_info` reports how many notes are open. `appShell({ notes })`
  shares its notes by itself; other apps pass `agentDoc(doc, { notes: layer })`.
- **The agent is visible**: while it works through a window, a chip at the top of the page
  names it and what it is doing, and on a shared document `PresenceBar` shows its badge beside
  that person (presence `state.agent`). The MCP server sends the client's name (`TEKTO_AGENT`
  overrides it).
- **A relay call can name its page**: `"page": "house"` (MCP: `TEKTO_PAGE`) picks the newest
  tab whose URL or title contains it; without it the newest tab takes the call, as before.
- The House page keeps notes with the building and, shared (`?shared=1`), shows who is online
  and what they have selected.
- **A program as its steps**: `lab.step(name, inputs, fn)` (and `app.step` in an `appShell`)
  records a part of a program as it runs — its inputs, output, time, error, the line that
  called it and the objects it drew — and which step fed which, read off the values. The
  **steps panel** draws the run as a graph (time and share per step, errors red, unused
  outputs dashed): click a step for its details and its geometry, click geometry for its step,
  and leave a note on a step for the agent; a snapshot carries the steps (`markup.json`
  `steps`) and the notes (`stepMarks`). Agents: `__tekto.steps()`, the relay's `steps`, the MCP
  tool `tekto_steps`. `StepTrace` / `describeValue` in `tekto/core`; `StepsPanel` in `tekto`.
  Playground: **Steps**, a generated site plan written as steps.

- **`Voronoi2D`: clipped Voronoi and power diagrams with neighbour labels.** The dual of
  `Delaunay2D`: `Voronoi2D.cells(sites, { clip, radii })` gives each site the part of the clip
  region nearer to it than to any other site, as a counter-clockwise polygon whose every edge
  names the site across it (`neighbors[k]`, `-1` along the clip). The clip is any simple ring,
  convex or not (default: the sites' bounds grown by half their larger side). `cells[i].site ===
  i` and holds the piece with the site in it; where a concave clip cuts a cell in two, the further
  pieces follow the first `sites.length` entries. With `radii` it is a power (Laguerre) diagram,
  whose boundary between two touching circles runs through their contact point, for relaxed
  circle packings. `Voronoi2D.neighbors(cells, n)` lists each site's neighbours. Exact half-plane
  clipping over a uniform grid with a security radius, independent of `Delaunay2D`: 5,000 sites
  in 15–40 ms in Node. Coincident and collinear sites each get their cell (or an empty one). The
  **Voronoi** playground page shows it on four clips.
- **`Particles2D`**: circles in the plane relaxed step by step — overlapping circles push
  apart, springs (`addSpring`) pull pairs toward a rest length, pinned circles stay put, and a
  `boundary` ring (any simple polygon, concave too) keeps every circle its radius inside. A
  step gathers the overlap and spring corrections and moves all circles at once, so the
  result does not depend on their order and a given input always relaxes the same way.
  `Particles2D.pack(ring, r, { seed })` is the packing of a 2008 office-building applet:
  area/(2√3 r²) seeded points, 200 steps inside the ring, centres left outside dropped.
  Overlaps are found with a spatial hash: a step over 3,000 circles takes about 1 ms. The
  *Circle Packing* page animates a packing in a square, an L or a site, and a bubble
  diagram of rooms linked by springs.
- **`studioLighting: "plain"`** (renderer config): Studio's sun and shadows under a white sky
  without tone mapping, the balance the old `Viewport` drew shadows with
  (`lightBalance("shaded", true)`: sun 2.6, sky 1.1). The default, `"filmic"`, tone-maps with
  ACES under a dim blue sky, and on a model of saturated colours the side turned from the sun
  goes nearly black: BuildGraph's evidence colours there no longer matched their legend, so
  it kept its sun off. With `"plain"` a face toward the sun and sky shows about its own
  colour and one turned away a darker tone of it. The Studio counterpart of
  `flatLighting: "plain"`; `studioLights(style)` is the rule. Daylight still retints either.

- **The status line folds away**: the info box `app.status(…)` shows over an `appShell`'s view
  has a button that folds it to an ⓘ in the corner (its text in the tooltip) and back; the
  choice is remembered per app. `appShell({ statusCollapsed: true })` starts folded. The box
  still lets clicks through to the view.

- **Fix: a `Mesh` with node colours is drawn in them.** `scene.addMesh` / `lab.mesh` ignored
  `Mesh.setColors` and drew the style colour; only `addFlatMesh` drew node colours. Now both do.
  A mesh without node colours draws as before.
- **The viewer header**, as Blender has one: `shadingBar: "header"` — now the default of `sketch()`
  outside the testbench — is a strip across the top of the view. On its left the app's own
  controls (`lab.viewerHeader.left` / `.right`, `renderer.viewerHeader`: view tabs, tools, who is
  here); on its right the render style, lighting, sun, section, overlays, snapshot and ✎ Markup.
  The axis widget sits top right under it, and zoom in / out / to bounds in a column below that;
  in a strict-2D view the header keeps the snapshot and ✎ Markup and the column moves up. The
  header is above ✎ Markup's drawing layer (its Done stays in reach) and above `lab.overlay()`
  layers. A corner (`shadingBar: true` / `"top-left"` …) is the compact bar as before. New:
  `ShadingBarPlacement`, `renderer.navGizmoEl`; `MarkupHost.buttonHost` / `.top`.
- **The 2D palette has a hand.** In a strict-2D view the palette (the header's nav column) has a
  hand above the zoom buttons. On, a left drag (one finger) moves the view along under a grab
  cursor — before, a plain left drag did nothing in 2D — over drag handles too; a click still
  picks. It turns off when the view turns 3D. New: `renderer.setHandMode(on)` / `renderer.handMode`.
- **A sketch's Info tab can hold controls.** Controls declared with `tab: "Info"` show in the Info
  tab above the log; before, the tab drew only the log and they were lost. In general an extra
  tab of a `ControlPanel` shows the controls declared in it above its own content.
- **The shading bar is on in every `sketch()`, and has a 2D palette.** `sketch()` shows the
  shading bar (render style, lighting, sun, section, overlays, frame, snapshot as icons in the
  view) unless the page passes `shadingBar: false`, or it runs inside a shell with its own bar
  (the testbench's `data-shell`); `shadingBar` also takes a corner (`"bottom-left"` …), as in
  `appShell`. In a strict-2D view — orbit rotation off (`lab.setOrbitRotateEnabled(false)`,
  `renderer.setOrbitRotateEnabled(false)`) — the bar is the 2D palette instead: zoom in, zoom
  out and zoom to bounds (the selection, or everything); with rotation on again it is the 3D
  bar. The axis widget (`navGizmo`) hides in a strict-2D view too. What Frame / zoom to bounds
  frames with nothing selected can be set: `lab.frameBounds(min, max)` (per run) or
  `renderer.setFrameBounds(box)`, say the model without its site. New: `renderer.zoomBy(factor)` (animated; closer in perspective, a larger zoom in
  orthographic) and `renderer.orbitRotateEnabled`.
- **A sketch can follow the view's style.** `lab.renderMode` and `lab.lightingMode` read the
  render style and the lighting, however they were chosen (the shading bar, a shell, code). A
  sketch that reads one is re-run when it changes, so its build can follow the style, as the
  Buchholz stair leaves its line work out when shaded; a sketch that never reads them is not.
- **A Rhino-style layer panel.** `LayerPanel` (and so `lab.layerTree`) shows per layer, after
  its name, an active-layer check, an on/off bulb, a padlock and a square colour swatch (a flat
  12 px chip instead of the browser's rounded picker), like Rhino's layer panel.
  - **Active layer** (Rhino: current), the one new objects go on: `lab.layerTree(…).active` and
    `.setActive(id)`, `opts.active` for the initial one (default: the first layer that is on).
    It and its parents are always on and unlocked: making a layer active turns them on and
    unlocks them (`activateLayer`), and their bulb and lock are disabled.
  - **Lock**: `LayerState.locked`, `LayerNode.defaultLocked`, `computeEffectiveLock` (a locked
    parent masks its children, like visibility). In a sketch, objects tagged `.layer(id)` or drawn
    in `lab.viewLayer(id, …)` on a locked layer are drawn but can't be picked or hovered — the
    click goes through to what is behind — and a selection on one is dropped.
    `ThreeRenderer.setPickFilter` is the hook underneath, for apps with their own selection.
  - `opts.columns` hides the active, lock or colour column. Without the active column the tree
    has no active layer (`.active` is ""), so nothing is kept on — a viewer's tree, with just the
    bulb and the swatch.
  - `lab.layerTree(…).value` now holds every layer's state from the start (`layerDefaults`);
    before, only the layers someone had changed were in it, so a sketch saw no colour for an
    untouched layer even though the panel showed one. `.set` on an untouched layer no longer
    loses its colour.
  - The on/off control is a bulb button (`role="checkbox"`, named `On: <label>`) instead of a
    checkbox before the name; scripts that clicked `input[type=checkbox]` in the layer panel
    should use the role instead. Each row carries its layer id (`data-layer="<id>"`), so a script
    finds a layer by id rather than by its label. A new playground page, *Layers*, shows all of it.
- **`Building.check()` scales to generated buildings.** It compared every room with every
  room (`spaces-overlap`), every wall end with every wall (`wall-end-free`) and every room
  with every opening (`space-no-door`, `space-no-window`), so a storey of square 5 m cells
  took 146 ms with 400 rooms, 0.7 s with 900 and 5.4 s with 2500. It now finds the pairs
  whose bounding boxes touch first (a sweep along x) and measures only those, and builds
  each room's polygon once: 2, 4 and 13 ms. On irregular cells that tile, like a Voronoi
  plan, with a wall on every edge and a door or window in each, 900 rooms and 1860 walls
  check in 42 ms instead of 949 ms, 2500 rooms and 5100 walls in 147 ms instead of 7 s.
  The issues are the same, in the same order.
- **Space types: a room's use carries its colour and what it needs.** `BuildingTypes.spaces`
  maps a lower-cased `SpaceRecord.use` to a `BuildingSpaceType`: the `colour` `bindBuilding`
  draws the room in, `daylight` (it wants a window on its outline, else `space-no-window`) and
  `door` (false for a room you walk into without one, such as an open-plan office cell: no
  `space-no-door`). An office app can now add a canteen or a foyer and say its cells need no
  door, which the house's colours and checks were hard-coded against. `defaultBuildingTypes()`
  lists the house's rooms as before, and `spaces` is optional: types without it check and draw
  as they did. `buildingSchema(types)` lists the known uses and what each needs in the `use`
  description; `use` stays free text.
- **OBJ keeps groups and materials.** `ObjFile.parse` read `g` groups but `ObjFile.serialize`
  silently dropped them, and neither knew `usemtl`, so an export could not stay separable by
  element type with its colours. `serialize` now writes the groups (faces in no group first, then
  each group's run) and both ways carry a group's `material` (a `usemtl` change starts a new run
  under the same name; `mtllib` is skipped on read). `serialize(data, { mtllib })` names the .mtl
  and `ObjFile.serializeMtl(materials)` writes it (`Kd`, a small `Ka`, `d` for opacity;
  `ObjMaterial`). `scene.toMeshData({ groupBy: "object" | "layer" })` groups a scene for Rhino or
  Cinema 4D: one group per object (named by its `key`, else its id) or per `style.layer`, each
  layer's faces together, with materials named by colour (`c_rrggbb`) and listed in `materials`;
  without options the output is unchanged. The House page has an **Export OBJ** button: the house
  by layer, with its .mtl.


- **Fix: callouts on a large model fill the margins.** On BuildGraph's 446-element IFC with
  every element labelled, 4 labels showed and the rest never did: the visibility check
  restarted every few seconds and got through one element per frame.
  - The camera key printed an element at zero as `"0.000000"` or `"-0.000000"` by the sign
    of its noise, so a still camera "moved" and restarted the check (`cameraKey`).
  - Rays tested every child of every object: crease lines, which three.js picks within a
    whole unit of the ray, and the solid wire overlay, the same triangles again. They test
    the surfaces now, gathered once per check (`rayTargets`), three times cheaper.
- **`flatLighting: "plain"`** (renderer config): Flat lighting under a white sky, bright enough
  that a face toward the sky shows its own colour, which is the balance the old `Viewport`
  drew with (`lightBalance("shaded", false)`). For an app whose colours are a key beside the
  model: BuildGraph's evidence colours rendered at about a third of their brightness under
  the default, and a colour that does not match its legend states something false. The
  default stays `"sketch"` (the dim blue sky tuned for a dark page); Studio is unaffected.
  `flatLights(style)` is the rule.
- **Roofs and stairs in a building's records**: `roofs` (flat, shed, gable, hip; the eaves sit
  on the storey's walls, gable walls as thick as its outside walls) and `stairs` (straight, L, U;
  climbing the storey's height and cutting their own well in the floor above). Checks add
  `stair-step` (2 risers + going outside 590–650 mm, risers over 200 mm) and `stair-well` (a well
  that leaves the floor). `bindBuilding` draws doors and windows with their fill (`openingFill`),
  the roof and the stair; `toIfc()` writes them. The House example has a gable roof and a
  half-turn stair; an **Empty site** button (or `&empty`) starts a house from nothing.
- **Agents choose types and check rooms**: `buildingSchema(types)` is the schema with each
  record's `type` listed (`enum`) and described (thicknesses), so a wrong name is rejected with
  the right ones; the descriptions say how ids, room outlines and stairs work. Checks add
  `space-no-door` and `space-no-window` (living, kitchen, dining, bedroom, office, study). An
  agent can cut the view (`__tekto.section`, relay `section`, MCP `tekto_section`).

- **Doors and windows are filled**: `openingFill(wall, opening)` builds what fills a wall
  opening from its `OpeningType` — a window's frame with mullions or a transom by its
  partitioning and a pane in each panel, a door's frame and one leaf (two for a double door) —
  or returns the parts an app made itself (`WallOpening.fill`, e.g. a supplier's window). New
  `OpeningType` options: `frame` (section) and `offset` (across the wall). `IfcWriter` writes
  the fill as the IfcWindow's / IfcDoor's body (tessellated) where it wrote the opening's box;
  `new IfcWriter({ openingFills: false })` keeps the box. The Framed Wall page shows the window.
- **`Roof`**: a roof element for a house — `flat` (any polygon footprint), `shed`, `gable` or
  `hip` (a rectangular footprint, whose first edge is an eave), from plain data: footprint
  (the outside face of the walls), pitch in degrees, `eavesElevation` (the top of the walls),
  `overhang` / `gableOverhang`, build-up `thickness`, name and properties; `JSON.stringify(roof)`
  is the record that builds it again. `planes()` gives each plane's top surface as a 3D polygon
  with its area, normal and slab (a closed `Mesh`, cut plumb at eaves, verges, ridge and hips);
  `toMesh()` the whole build-up; `ridge()` / `ridgeHeight()` the top of the roof; and
  `gables(wallThickness)` the wall infill above the end walls (triangles under a gable; under a
  shed a right triangle each side and a strip over the high side; none under flat or hip), each
  a closed mesh with its centreline in plan. Bad input throws an error that names it. The
  *Roofs* playground page shows the four kinds.
- **`IfcWriter.addRoof(roof, { storey, gableThickness })`** also takes a `Roof`: an `IfcRoof`
  (FLAT_ / SHED_ / GABLE_ / HIP_ROOF) gathering one tessellated `IfcSlab` .ROOF. per plane,
  `Pset_RoofCommon` from its properties, and with `gableThickness` its gables as tessellated,
  external `IfcWall`s of the same storey. `addRoof(parts, …)` is unchanged.
- **Stairs with a landing**: `Stair` builds the shape it names (`shape`, default the type's,
  else `"straight_run"`): `"two_straight_run"` (two flights in line), `"quarter_turn"` (L) and
  `"half_turn"` (U), each with a landing after riser `landingAfter` (default half the risers),
  turning `turn` `"left"` or `"right"`, `landingDepth` long (default the width) and
  `landingThickness` thick, a U's flights `gap` apart (default 0.1 m). `landing()` gives the
  landing as a `Slab`, `footprint()` the plan outline, and `slabOpening(floor, { clearance })`
  the `SlabOpening` the floor above needs: over every tread with less than 2 m of headroom under
  that floor, laid out in its opening frame. `IfcWriter.addStair` gathers the landing under the
  `IfcStair` as an `IfcSlab` LANDING beside the flights, and puts the type's material on every
  part. A bad input throws naming it: a rise ≤ 0, a quarter-turn landing shallower than the
  flight is wide, a `landingAfter` that leaves a flight without a riser. Playground: **Framed
  Floor** has a stair under the floor, and its well is the stair's `slabOpening`.
- **Breaking: a flight draws `risers − 1` treads**, as its `treads` count said. A straight
  `Stair` drew one step per riser, the last level with the floor above, where that floor's slab
  is; now its last riser meets the slab's edge, so the run is one going shorter. To migrate,
  end the floor above (or its stair well) at the last riser: `footprint()` and `slabOpening()`
  give both.
- **Fix: a straight stair's IFC type is `.STRAIGHT_RUN_STAIR.`**; the writer wrote
  `.STRAIGHT_RUN.`, which `IfcStairTypeEnum` does not have.
- **An agent in the open app**: `agentDoc(doc, { schema, check })` shares an app's document
  with agents. `window.__tekto.doc` lists collections and their schema, returns records, and
  applies a patch (`{ set, update, remove }` by `"collection/id"`) as one undo step — rejected
  whole, with the reasons by record, when a record breaks the schema — answered with the app's
  issues. `tekto/markup-vite` relays the same calls into the open tab from outside
  (`POST /__tekto/agent/call`), and **`tools/mcp.mjs`** is an MCP server over them (no
  dependencies): `claude mcp add tekto -- node node_modules/tekto/tools/mcp.mjs`. The House
  page shares its building. `applyPatch(doc, patch, { schema, label })` is the rule, in `tekto/core`.

- **A building as data**: `realizeBuilding(data)` builds storeys, walls, openings, slabs and
  spaces from plain JSON records that reference each other by id: the walls of a storey as one
  `WallSystem` (Holzrahmenbau by default), standing on the storey and running up to the floor
  above; slabs with stair wells; spaces. `building.check()` reports what is wrong by record key
  (openings past a wall's end, overlapping or above it; free wall ends; storeys that don't stack;
  rooms that overlap); `building.toIfc()` writes it. `bindBuilding(doc, scene)` keeps a scene in
  step with a `Doc` holding the records, each object keyed by its record. `BUILDING_SCHEMA` is
  the JSON Schema of each collection, `defaultBuildingTypes()` the wall, slab and opening types
  records name. New playground page: House.
- **`checkRecord(value, schema)`**: checks a record against a JSON Schema (the part tekto uses:
  types, required, unknown properties, enums, ranges, array sizes) and names each bad value.
- **Fix: a polyline wall's IFC segments are each a whole wall.** `IfcWriter` writes a wall
  with more than two centreline points as one `IfcWallStandardCase` per segment, but only
  the first was typed and had the material layers, every opening voided the first, and
  every framed member was aggregated under it. Now every segment is typed and layered, an
  opening voids the segment its `centerlinePosition` falls on, a member goes under the
  segment it stands on, and a joint relates the segment at the joint. For a wall of two
  points none of this changes anything.

- **Fix: mitred corners are mitred in the IFC export.** Only butt joints were trimmed: at
  a mitred L the two walls' boxes stopped at the axes (a notch outside the corner, an
  overlap inside), and so did each corner of a polyline wall. A mitred end is now an
  `IfcArbitraryClosedProfileDef` with the footprint the 3D mesh has, cut by the joint's own
  trim lines (and the stem of a mitred T stops at the through wall's face).

- **Fix: a wall's `uValue` is written as `ThermalTransmittance`**, as `PropertyMap`
  documents; it was written as `uValue`, which no reader of `Pset_WallCommon` (or
  `Pset_WindowCommon`, `Pset_DoorCommon`, `Pset_SlabCommon`) looks for.

- **Fix: a wall's custom properties go in their own set.** Every key went into
  `Pset_WallCommon`; now only the standard ones do, and the rest go in a set named after
  the wall type (`Tekto_Wall` without one), as src/bim/walls/README.md says — on the
  occurrence and on the `IfcWallType`.

## 0.9.5 — 2026-10-14

Drawings as PDF: `writePdf2D` writes the same 2D content as `writeDxf2D` as a vector PDF at a true scale.

- **`writePdf2D`**: a 2D drawing as a vector PDF at a true scale — the same content as
  `writeDxf2D` (polylines, lines, circles, arcs, texts, solids, line types) on one page sized
  to the drawing, with an optional title and scale bar; colours darkened for white paper by
  default. No dependency (Helvetica, one content stream). The 2D types and `DxfLayerDef` gain an
  optional `rgb` (CSS hex) true colour, which the PDF uses; DXF R12 keeps writing `color` (ACI).
  `download` knows the `.pdf` MIME type.

## 0.9.4 — 2026-10-14

Two wall fixes from 7DHouse: a window to the slab gets no header through the top plate, and the walls of a system meet at their corners when realized one by one.

- **Fix: a realized wall's envelope meets its neighbours at the corners.**
  `WallSystem.realize()` gave each wall `envelopeMesh = wall.toMesh()`, untrimmed, so at
  every joint the envelopes stopped at the axes: a notch outside each corner, an overlap
  inside. Now each is cut at its joints, as `WallSystem.buildMesh()` draws them (7DHouse's
  massing model). A wall realized on its own is unchanged.

- **A window to the slab**: in `HolzrahmenBau` and `BalloonFrame`, an opening whose head
  reaches the top plate (`headHeight ≥ height − top plates`) gets no header and no cripples
  above it; before, the header ran up through the top plate. The load over it is carried
  above the wall, by an upstand beam (Überzug) in a parapet or by the storey above. From
  7DHouse, whose windows go up to the slab where a parapet or a solid wall above can carry it.

## 0.9.3 — 2026-10-14

Overlays, Frame and Snapshot in the shading bar, as in Blender's viewport header.

- **Overlays, Frame and Snapshot in the shading bar**, as in Blender's viewport header.
  `renderer.setOverlays({ grid, axes, wireframe, labels })` (and `renderer.overlays`) shows
  or hides what is drawn over the model; `registerOverlay(name, apply)` adds an app's own,
  and a notes layer registers "notes". The bar's overlays popover lists them all.
  `renderer.frame()` frames the selection, or everything when nothing is selected;
  `renderer.saveSnapshot()` saves the view as a PNG with its notes and drawings.
## 0.9.2 — 2026-10-14

Units are the app's to declare (the section reads relative to the content by default, metres where an app says so), and ambient occlusion in the shading bar.

- **Ambient occlusion in the shading bar**: an AO toggle beside Flat / Studio
  (`renderer.setAmbientOcclusion`); it follows AO switched on or off in code.
- **`units`** (renderer, `sketch()`, `appShell()`): the scene's unit as a label (`"m"`,
  `"mm"`, `"ft"`). Without it (the default) the shading bar's section is relative to the
  content: the cut is a share of its extent (`at`, kept as the content changes) and reads
  `35 %`; with it, the cut is a coordinate and reads `7.35 m`. Metres only where an app
  declares them (the Site Editor and Framed Floor do). In 0.9.1 the section always read
  metres.
## 0.9.1 — 2026-10-14

The section in the shading bar: Off / Plan / X / Y, a slider in metres with a frame showing the plane, flip, and a chip per storey that cuts its plan above the floor.

- **Section levels**: `renderer.setSectionLevels([{ name, elevation }], { cutHeight })` gives
  the shading bar's section a chip per storey, cutting its plan `cutHeight` above the floor
  (default 1.2 m, where walls, doors and windows read); the plan slider shows the levels as
  ticks and snaps to a storey's cut height near it. The Site Editor has levels every 3 m.
- **The section in the shading bar**: a cut icon opens Off / Plan / X / Y, a slider over the
  content's extent in metres, and "keep the other side". While the slider moves, a thin
  frame shows where the plane is; the icon lights while a cut is on, set from anywhere. The
  fading grid now sits behind faces lying on the ground (it showed through a poché floor).
## 0.9.0 — 2026-10-14

The viewer in the view and notes with the model: the shading bar (render style, lighting and a morning / noon / sunset sun as icons in the 3D view), lights as scene objects, ✎ Markup in any app, and sketched notes kept in the document, pinned in the view. Breaking: `renderer.setLamps` is removed (use `scene.addLight`).

- **Notes that live with the model.** Markup's marks can be kept as notes: each mark's
  strokes laid on the model (or the ground) in world space, its text, the author and time,
  the records it touched and the view it was drawn from, as a plain record in a `Doc`
  collection, so notes are saved and opened with the document, undone like any edit and
  shared with everyone on it. `notesLayer(renderer, doc)` draws them over the view from any
  camera with a numbered pin each; a pin opens the note (Go to view, Delete). `appShell({
  notes: doc })` wires it all (`app.notes`); `markup(renderer, scene, { notes })` and
  `<Markup notes />` offer "Keep as notes". `renderer.onDraw(cb)` runs after every frame.
  The Site Editor page keeps notes.
- **✎ Markup in any app**: `markup(renderer, scene, { title, context })` mounts the Markup
  button and overlay that `sketch()` and `appShell()` have over a renderer an app built
  itself, and `tekto/react`'s `<Markup scene renderer />` does the same while mounted. Marks
  resolve to the objects and record keys under them; Save writes view.png, clean.png and
  markup.json. New playground page **Custom Viewer**: an app with its own UI, composed of
  the viewer toolbar, the shading bar, the axis widget and Markup.
- Ambient occlusion applies in Solid only: a hidden-line drawing stays black and white, and
  wireframe and ghost go without (7DHouse saw grey shading in hidden line).
- **Lights are scene objects**: `scene.addLight(position, { kind: "point" | "spot",
  intensity, range, target, angle }, style)` (and `lab.light(...)` in a sketch). A light is
  model content like a mesh: keyed, made again by a sketch re-run, bound to records,
  hidden by `style.visible`, listed in snapshots; colour is `style.color` (white by
  default); drawn in both lighting modes, without shadows. The App Shell page has a Lamps
  toggle.
  **Breaking:** `renderer.setLamps(...)` (0.8.3) is removed. Migrate
  `renderer.setLamps([{ at, colour, intensity, distance }])` to one
  `scene.addLight(at, { intensity, range: distance }, { color: colour ?? "#ffd2a0" })` per
  lamp (setLamps' default was warm white; addLight's is white).
- **The shading bar**, `shadingBar: true` on a renderer, `sketch()` or `appShell()`: minimal
  icons in a corner of the 3D view (top left by default), as Blender has in its viewport
  header. The render style (solid, wireframe, hidden line, ghost), the lighting (Flat,
  Studio) and the sun (Morning, Noon, Sunset). The renderer draws it, so an app needs no room
  for it; it follows changes made in code. `renderer.setSunPreset("sunset")` sets a named
  sun (Studio, light following the sun). A low sun's shadows are softer (no stepped edges).
## 0.8.3 — 2026-10-14

The viewer 7DHouse asked for (#66): ambient occlusion, Studio light that follows the hour, a sky in one call, lamps, an inside camera, and the shell's top bar as one element any app (React included) mounts. With two fixes 7DHouse found in 0.8.2: poché through thin uncut parts, and a three r180+ deprecation warning.

- Studio no longer logs "PCFSoftShadowMap has been deprecated" with three r180+: it asks
  for `PCFShadowMap` there (which three draws soft from r180) and `PCFSoftShadowMap` before.
- **Fix: a thin part the section doesn't reach no longer turns the poché colour** at a
  glancing view (7DHouse's 27 mm deck boards under a plan cut). The poché takes the
  surfaces' slope offset now; a real cut still fills. In Flat since 0.8.0, in Studio since
  0.8.2 (when Studio got its polygon offset back).
- **`viewerToolbar(scene, renderer, options)`**: the shell's top bar as one element any app
  mounts (`{ el, dispose }`), and `tekto/react`'s `ViewerToolbar` mounts the same, so React
  apps stop copying it. It gains an **AO** toggle beside the lighting and, in the Sun
  popover, **Light follows the sun (Studio)**. `TopBarOptions` gains `ao`. (#66)
- **`renderer.setSky(image | canvas | texture | null, { background, intensity })`**: a sky
  in one call, lighting the scene (Studio's PBR materials) and behind it, stood upright in a
  Z-up scene; `intensity` turns it down inside. An .hdr comes from the app's own
  `HDRLoader` / `RGBELoader`; a plain panorama can be an image or a canvas. (#66)
  Fix on the way: turning the environment background off left the image up.
- **`renderer.setAmbientOcclusion(true | { radius, intensity })`**: three's GTAO multiplied
  over the drawn frame (tone mapping, background, grid and section as they are), following
  the section; perspective views only. Ported from 7DHouse. (#66)
  **Note:** the `three` peer range now starts at 0.159 (for `GTAOPass`); every known app is
  on 0.169 or later.
- **`renderer.setDaylight(true)`**: Studio's sun colour and strength, sky, exposure and
  background follow the sun's altitude, so dusk follows from the hour (the shell's Sun
  popover drives it): Studio's own balance above 35°, a warm evening, a blue dusk, night.
  A low sun gets more shadow normal bias. Off by default. `renderer.sunAltitude` reads it.
  (#66)
- **`renderer.setLamps([{ at, colour, intensity, distance }])`**: a warm point light at each
  point, without shadows; one per room at pendant height carries an interior at dusk.
  Replaces the lamps there were; `[]` removes them. (#66)
- **`renderer.walkTo(eye, target, { fov })`** stands inside with a wider lens (default 75°);
  the next `setView`, `orbitTo`, `fitTo` or `fitAll` gives the lens back, and a view stands
  back to see the content instead of keeping the walker's distance. `renderer.inside` says
  which. (#66)

## 0.8.2 — 2026-10-14

The issues 7DHouse filed (#62–#65) and what BuildGraph needed from the old Viewport, on the one renderer: IFC storeys at their height, roofs, slab openings framed and voided, Studio's poché and shadows, callouts that see more and cost less, hidden objects hidden from everything, view-mode icons, a fading grid ground, and appShell drawing on demand.

- `buildCutList` takes slab parts (any part with a material, profile, length and role), so
  a joisted floor's joists go on the same cut list as the walls' studs without a cast.
  From BuildGraph.
- **A fading grid ground**, `gridStyle: "fading"` (BuildGraph's grid ground, now on the one
  renderer, either up axis, any background): the ground ruled in round metres for the size
  of the content (1 m under a house, 10 m under a block, every fifth line stronger), fading
  out with distance so it has no edge, and refitted when the content changes. Opt-in; the
  default stays the fixed `"lines"` grid. The Site Editor page uses it.
- `AccordionColumn`: a section that appears after the first render opens per its own
  `defaultOpen` (it opened collapsed: the open state was seeded once). From BuildGraph.
- **View-mode icons** (BuildGraph's #22, now keyed by render mode): a cube drawn the way
  each mode draws, solid, ghost, hidden line and wireframe. `viewModeIconSvg(mode, size)`
  for a DOM app, `viewModeIconShapes(mode)` as data, and `ViewModeIcon` in `tekto/react`.
  The appShell top bar's Mode buttons show them.
- **Renderer fixes from 7DHouse** (#64, #65):
  - Studio lighting no longer logs five three.js warnings per object: materials get only
    the parameters that are set.
  - In Studio a section shows its poché on double-sided meshes (the default style). The
    Studio material had dropped the surface's polygon offset, so a surface's own back faces
    painted over the poché.
  - A section clips shadows too: the part it removes no longer shades what is left.
  - Flat lighting in a Z-up scene takes its sky from +Z, not from the side. Facades facing
    −Y had the ground colour.
- **`IfcWriter`: an element on an upper storey is written at its height**, not a storey
  higher (#62). Heights stay absolute in the API; the writer subtracts the storey's
  elevation where it places an element inside the storey. Members (world-coordinate meshes)
  are placed under the building, as stairs are, so a wall and its studs agree. Files made
  with an upper storey before this need re-exporting.
- **`IfcWriter.addRoof(parts, { storey, predefinedType })`** writes an `IfcRoof` that
  gathers slabs and members already written and is contained in the storey in their place.
  **`addMember(…, { storey })`** contains a free-standing element (a railing, a column) in
  its storey. (#63)
- **Slab openings cut the slab** (#63). `Slab.toMesh()` leaves each `SlabOpening` out and
  walls it, and `IfcWriter.addSlab` voids the slab with an `IfcOpeningElement` per opening.
  `Slab.openingRings(direction?)` gives their outlines, and fails loudly for one outside the
  slab. `Polygon2D.triangulateWithHoles(outer, holes)` (the drawing sheet's, now shared)
  triangulates a polygon with holes. A clockwise slab boundary no longer gives inward faces.
- **`JoistedSlab` frames its openings** (#63): a trimmer along each long side, in place of
  the joists there; a header across each end, between the trimmers; the joists in between
  stop at the headers with the bearing gap. The sheathing and ceiling leave the opening
  out. New part role `"trimmer"`. Playground: **Framed Floor** (a stair well, Export IFC).
- **Callouts, from BuildGraph's fixes to the old Viewport**: an element counts as
  in sight if its centre or one of eight points toward its corners is, and only surfaces
  that write depth hide it, so ghost and see-through parts hide no label. A label whose
  text, detail or colour changed is redrawn. Visibility is worked out only once the camera
  has been still for 120 ms, a 6 ms slice per frame, and stops once both margins are full
  ("up to N more not labelled").
- **`appShell()` draws on demand**: an idle app no longer redraws every frame (render on
  demand had only reached `sketch()`). An app with `onAnimate` still draws every frame.
  Changed three.js objects yourself outside `onAnimate`? Call `app.renderer.requestRender()`.
- **A hidden object is hidden from everything** (BuildGraph's `Viewport.setHidden`, #21,
  now on the one renderer): with `style.visible: false` it can't be picked or hovered
  (`pickAt`, `pick`; `hitAt` already skipped it), shows no selection or presence outline,
  and has no callout. Fix on the way: a callout whose element left the view (hidden, out of
  sight) stayed on screen without its leader; it is hidden now.
- `AccordionColumn` and `InfoHint` (and their props types) are no longer marked
  experimental: BuildGraph uses them. 47 exports keep the tag.

## 0.8.1 — 2026-10-13

The review's last items: the renderer and the sketch split into parts, commands and shortcuts, drawings over a sketch, every export documented (51 marked experimental), a shared selection, and seven bugs fixed that the documentation pass found.

- **Fixes found while documenting every export** (each with a test that failed before):
  - `CurveUtils.arcFromPointTangentPoint` returned its arc turned half a turn about the
    centre: it measured angles from +X, but `ArcCurve` measures them from its `forward`
    (−X for a +Z normal).
  - `SdfRadialArray` folded by reflection, so its copies came out mirrored. They are
    rotated now.
  - `BspTree.traverseFrontToBack` visited back to front and `traverseBackToFront` front to
    back.
  - `SpringSystem3D`'s default floor was the plane z = 10 facing +Z, under gravity along −Y,
    so the first step pushed everything to z = 10. It is now y = −10 (Y-up); a Z-up model
    sets both.
  - `polylinesToSVG`'s default stroke was 0.5 model units (half a metre). It is now 0.2 % of
    the drawing's larger side.
  - `vec3` params ignored their `min` / `max`; each component is clamped now.
  - `SVGRenderer` drew no polylines.
  - Docs: `DxfWriteOptions.precision` defaults to 6 below scale 100, and `depthBias` is
    ignored. CLAUDE.md wrongly said `BspTree.toMesh()` builds a `Mesh`; it returns typed arrays.

- **Shared selection.** `shareSelection(selection, doc.store, renderer, scene)` puts this
  client's selected record keys into its presence. Each window outlines what the others have
  selected, in their presence colour, so people (and agents) see who is on what before they
  collide.
  - The outlines follow their records through rebuilds and are clipped by a section.
  - Withdrawing the share clears this client's selection everywhere.
  - New on `ThreeRenderer`: `setPresenceHighlight(entries)`. `PresenceView` is the
    structural type `shareSelection` draws with.
  - The Site Editor shares its selection and, with `?shared=1`, shows a presence bar.

- **Unused exports are marked `@experimental`, and kept.**
  - 51 exports had no user in the library, the playground, the tests, tekto-apps or
    buchholz-stair. They are 46 values (most of the SDF family, the React components,
    `SVGRenderer`, `Intersections`, `SpringSystem3D`, `MarchingSquares`, `createParams` …)
    and 5 types that only those values use.
  - Option types of used functions don't count as unused, even if no app names them.
  - The tag says "no app uses this yet; it may still change", and `llms-full.txt` shows it,
    so an agent prefers the established API. Drop the tag when an app adopts one.

- **Every export is documented.**
  - The 219 exports without JSDoc have it now, including `Mesh`, `Vec3`, `ThreeRenderer`, the
    Scene types, the BIM and IO types, the SDF family and the React components.
  - Each doc was checked against the code for units, axes, angles and defaults. Where the code
    surprises (`ArcCurve` measures from −X, `Mat4()` is all zeros), the doc says so.
  - `llms-full.txt` now gives every export's first sentence.
  - `tools/gen-llms.mjs --check` (CI) fails on an export without JSDoc, so it stays this way.

- **`lab.overlay(name?)` in `sketch()`**: a layer over the 3D view, kept across re-runs, for
  a 2D view such as a `SheetCanvas` showing the drawing of what the sketch builds. This is
  what an app like the stair needs. Snapshots and ✎ Markup include visible overlay canvases,
  as in `appShell()`; the overlay and snapshot helpers are now shared. The sketch's 3D
  viewport has its own stacking context, so the axis widget stays under an overlay.
  New playground page: **Sketch + drawing** (a stair with a Drawing toggle and Export DXF).

- **New: commands and shortcuts.** `Commands` is one list of what an app can do: id, label,
  keys (`"Mod+Z"`: ⌘ on a Mac, Ctrl elsewhere), `run`, and `enabled`.
  - It runs commands from their keys, but not while typing in a field, and lists them.
  - `appShell()` has `app.commands`; `sketch()` has `lab.command(…)`, declared per run.
  - Both start with the view commands (`viewCommands`: frame all, plan, the elevations, iso,
    perspective/ortho), without keys.
  - Agents get `window.__tekto.commands()` and `__tekto.run(id)`, and snapshots
    (`markup.json`) list the commands.
  - `keyMatches` / `formatKeys` are exported for apps with their own UI.
  - The Site Editor's keys are now commands. The MeshFactory page shows `lab.command` (`]` / `[`).

- **`SketchInstance` sheds its frame and its handles** (internal; nothing changes for a
  sketch). The chainable handles `lab.mesh(…)` / `lab.point(…)` / `lab.line(…)` return move to
  `sketch/handles.ts` as functions of the scene. The sketch's frame moves to
  `sketch/sketchLayout.ts`: title bar, resizable and collapsible panel, viewport, log
  overlay, and the Export / Import menus. `Sketch.ts`: 1851 → 1431 lines.

- **`ThreeRenderer` is split into parts** (internal; the public API is unchanged). The class
  keeps the scene sync, the draw loop and its public methods, which delegate to:
  `ObjectBuilder` (scene objects → three.js objects), `Lighting`, `CameraRig` (projection,
  views, fitTo, the axis widget), `Pointer` (picking, hover, drag handles, transform gizmo)
  and `Marks` (selection, section, callouts). The parts share a `RendererCore`. 2477 lines
  became 885 + five files of 280–500 lines.

## 0.8.0 — 2026-10-13

One renderer. `ThreeRenderer` gains the separate `Viewport`'s features: ghost, section cuts, named views and the axis widget, progressive creases, a framed sun, outlines, hover, callouts and `fitTo`. Each is opt-in where it shows up on screen, and `Viewport` is removed (**breaking**, see the first entry).

- **Breaking: `Viewport` is removed. tekto has one renderer.** Everything the separate
  `Viewport` did is on `ThreeRenderer` (#48–#50 and this release). So every `sketch()` and
  `appShell()` app has it, along with picking, selection, Markup and snapshots, which
  `Viewport` never had. Migration:
  - **Content:** `new Viewport(host, { up: "z" })` + `setContent(meshes)` → an
    `appShell({ container, navGizmo: true })` (or `new ThreeRenderer(scene, host, { up: "z",
    navGizmo: true })`), with each mesh as `scene.addMesh(new Mesh(positions, indices),
    { color })`. `Viewport.meshFrom(buffers)` → `new Mesh(buffers.positions, buffers.indices)`.
  - **Modes:** `setViewMode("shaded" | "ghost" | "hidden-line")` →
    `scene.setRenderMode("solid" | "ghost" | "hiddenline")`.
  - **Same names on the renderer:** `setView`, `orbitTo`, `setProjection`, `setSection` /
    `setSectionColour`, `fitTo`, `setCallouts`. Objects are now scene ids or record keys
    instead of three.js objects.
  - **Picking and hover:** `onPick` / `onHover` options → `renderer.onPick` / `renderer.onHover`.
  - **Highlighting:** `setOutlined(meshes)` → `setSelectionStyle("outline")` +
    `setSelectionHighlight(ids)`.
  - **Colours:** `appearanceOf` → the object's style (`scene.setStyle`).
  - **Sun:** `setSun(date, lat, lon)` / `setShadows` → Studio lighting +
    `setSunDirection(SunPosition.compute({ date, latitude, longitude }).direction)`.
  - `ViewportOptions` and `ContentOptions` are gone. `CalloutItem.objects` holds scene ids
    or record keys (it held `THREE.Object3D[]`). The view rules (`edgeStyle`,
    `standardOrbit`, …) stay exported.
- **New on `ThreeRenderer`:**
  - `setCallouts(items, { onPick, onHover })`: labels in the margins with leaders to what
    they name. They never overlap. Ones whose subject is hidden are left out, and what
    doesn't fit is counted. A record key follows its record through rebuilds.
  - `fitTo(objects, { margin, animate })`: frames a selection or a part. It glides there
    keeping the viewing direction; in orthographic it sets the zoom.
- appShell top bar: **Light** and **Mode** now follow changes made in code, as Cam does.
- Playground: **Framed Wall** replaces the Viewport page. It shows a framed wall with every
  mode, Cut, views, the axis widget, callouts, outline selection, hover and Frame selection.

- **One renderer, part 3: render quality on `ThreeRenderer`** (from `Viewport`).
  - Hidden-line and ghost creases are built a frame at a time (8 ms budget), so a mode
    switch on a large model no longer stalls. `pendingEdges` counts what is left;
    `snapshotPng` (and so `snap` and Markup) waits for all of them.
  - In Studio the sun is aimed at the content and its shadow camera is fitted around it,
    instead of a fixed 30 m box at the origin. A normal bias scaled to the content keeps lit
    faces clean. `setSunDirection`'s `distance` is now a minimum.
  - `setSelectionStyle("outline")`: the selection is drawn as outlines on top of everything,
    leaving the fill colour alone. Outlines are clipped by a section and go away with their
    object.
  - `onHover(listener)`: the object under the pointer, when it changes (throttled, not while
    orbiting).

- **One renderer, part 2: named views and the axis widget on `ThreeRenderer`** (from
  `Viewport`).
  - `setView("top" | "front" | "back" | "left" | "right" | "bottom" | "iso")`: a plan (north
    up) or an elevation at the same distance. The camera turns there unless
    `{ animate: false }`; an orbit cancels the turn.
  - `orbitTo(direction)`, `projection`, and `onProjection(listener)`, so every control that
    shows the projection stays true.
  - In a sketch: `lab.setView`. New `viewDirection(view, up)` in the view rules.
  - `navGizmo`: the axis widget. Click an axis, drag to orbit, double-click to square up,
    persp/ortho toggle. Opt-in with `navGizmo: true` (or a corner) in `appShell()`,
    `sketch()` or the renderer config; off by default, because an app may have its own
    panels in that corner. It stays under an `app.overlay()`.
  - appShell top bar: Cam is now **Persp | Ortho**, kept in step with the widget, plus an
    **Iso** button (orthographic from the diagonal, as before).
  - `Projection` and `StandardView` move to the Scene types, which keeps `tekto/2d` free of
    three.js.

- **One renderer, part 1: section cuts and ghost on `ThreeRenderer`** (from `Viewport`), so
  every `sketch()` and `appShell()` app has them.
  - `renderer.setSection({ axis, coordinate | at, flip })` cuts the model with a plane and
    fills the cut (poché on opaque surfaces). A pick skips what the cut removed. The cut
    stays while the scene is rebuilt. `setSectionColour`, `section`. In a sketch:
    `lab.setSection`; `SketchInstance.setSection`.
  - New render mode **`"ghost"`**: surfaces faint in their own colour, with creases. A
    selection is drawn solid. Ghosts cast no shadows. Creases turn dark on a light background.
  - appShell top bar: **Ghost** in Mode and a **Cut ▾** popover (axis, position, flip).
    `topBar` also takes `{ light, mode, camera, cut, sun }`, so an app can switch off
    controls it has no use for. The testbench has Ghost and a Cut control too.
  - `SectionRequest` gains `coordinate` (a cut at a model position; `at` stays a fraction)
    and moves to the Scene types. The view rules `Viewport` and `ThreeRenderer` share
    (`edgeStyle`, `surfaceAppearance`, `standardOrbit`, … and new `sectionPlane`) live in
    their own module. They are exported under the same names. With `flip`, a fraction cut
    stays where it was and only the kept side changes.

## 0.7.2 — 2026-10-13

Drawings: a `Sheet` shown on screen and exported to SVG and DXF from the same primitives.

- **New `SheetCanvas` — a `Sheet` on screen** (`tekto/2d`, `tekto`). It fills a container,
  fits the drawing, zooms with the wheel about the cursor, pans by dragging and fits on
  double-click. Pens, dashes and text are drawn at their paper size for the current zoom.
  A click picks the primitive under it (`onPick`, with a pixel tolerance), and its `key`
  names the record. `setHighlight(keys)` shows a selection. `onDraw` paints in screen
  pixels on top. `toScreen` / `toSheet` convert. A sheet rebuilt on every edit keeps the
  zoom. Also new: `drawSheet(ctx, sheet, transform)` draws into any canvas (a `sketch2d`),
  `fitSheet(bounds, w, h)` fits it, and `pickPrim(prims, p, tolerance)` is the hit test
  (`tekto/core`).
- **`appShell()`: `app.overlay()`** — a layer over the 3D view, under the status line and ✎
  Markup, for a 2D view such as a `SheetCanvas`. Snapshots (`npm run snap`, Markup) now
  include visible overlay canvases, so an agent sees the drawing a person sees.
- **`Selection.click(key, mods)`** — the click rule every view shares (select; Shift/⌘/Ctrl
  toggles; a plain click on nothing clears). `selectOnClick` uses it.
- **Playground: Drawing Sheet.** A parametric pavilion in 3D and as a drawing: plan 1:100
  with grid and dimensions, two elevations projected from the model, a 1:20 detail, and
  Export SVG / DXF. A column clicked in any view is selected in all of them.
- `LevelOptions` is now exported.

- **New `Sheet` — drawings that look the same on screen, in SVG and in DXF** (`tekto/core`).
  Views placed on a sheet at a scale (`new Sheet({ scale: 50 })` = 1:50; `sheet.view("east",
  { at, rotation, scale, project })`), where `project` projects 3D points into an elevation or
  section — by two axes, or by a function for an unrolled strip. Entities: `polyline` / `line` /
  `rect` (with `fill` for poché), `circle`, `arc`, `fill` (with holes), `text`, `dim` (aligned,
  horizontal, vertical: extension lines, ticks, the length in mm, text upright and above),
  `radius`, `leader`, `level` ("+2.450"), and `segments` from `DxfExporter.toSegments`. Geometry
  is in model metres; annotation is in paper mm, so 2.5 mm text stays 2.5 mm in a 1:10 detail.
  Layers carry colour, pen weight and dash. `explode()` gives the primitives every output draws;
  `toSVG()` writes them sized in mm with `data-layer` / `data-key`, `toDXF()` as R12 with
  dashed line types scaled for paper, colours, aligned text and fills as SOLIDs.
- **`writeDxf2D`**: per-entity colour and line type, `solids`, text alignment (`align`,
  `valign`), layers' `lineType` written with a pattern (`linetypeScale` sizes it), and
  `aciFromHex` (CSS colour → nearest AutoCAD colour index).

## 0.7.1 — 2026-10-13

The retained CAD model: a document, a scene that follows it, selection, Markup, and an example.

- **New `Doc` — the document of a retained app** (`tekto/core`). Typed records in named
  collections, each with a stable id (`doc.add("walls", {...})` → the object's handle through
  edits, undo, saving and reopening); `update` merges or maps, `remove`; `transact(label, fn)`
  makes many writes one undo step and one notification; `undo` / `redo` with labels, and
  `coalesce` keys that turn a drag into one step; `onChange(changes, "local" | "remote" |
  "history")`; `toJSON` / `load` for Save and Open. Built on `SharedStore`, so the adapters give
  persistence and shared editing: new `localAdapter()` (this browser), `devServerAdapter()`,
  `supabaseAdapter()`, `memoryAdapter()`. Records are plain JSON; geometry is derived from them.
- **New `bindScene(doc, collection, scene, render)`** — keeps a scene in step with one
  collection: `render(record, id)` adds the objects that show a record; a changed record
  rebuilds only its objects (once per transaction), a removed one's go; undo shows up like any
  edit; a record whose render throws is reported and skipped. `binding.recordOf(sceneId)` maps a
  pick to its record, `objectsOf(id)` a record to what to highlight.
- **`SceneObject.key`** — the record an object shows (`"blocks/k3f9x2"`), set by
  `scene.withKey(key, fn)` from the moment it is added; `scene.byKey(key)`. Snapshots and ✎
  Markup report it, so a mark on the viewport names a document record.
- **New `Selection` and `selectOnClick(renderer, scene, selection)`** — selection by record
  key, not scene object, so it survives re-renders, undo and reload. A click selects the record
  an object shows, Shift/⌘/Ctrl-click toggles, a background click clears; every object of a
  selected record is highlighted, again after `bindScene` rebuilds it. `ThreeRenderer`:
  `setSelectionHighlight` takes a list of ids, and `onPick` listeners get the modifier keys
  (`PickInfo`).
- **✎ Markup in `appShell()`** — the same overlay as in `sketch()` (opt out with
  `markup: false`). Marks resolve to the objects they touch and, through `key`, to the document
  records they show; `window.__tekto.snapshot()` (and so `snap`) includes the marks.
- **New playground page "Site Editor (Doc + undo)"** — the retained model end to end and the
  example to copy: blocks in a `Doc` (kept in this browser, or `?shared=1` through the dev
  server), `bindScene`, click/Shift-click selection with highlight, sliders that edit the
  selection (a drag is one undo step), Add / Duplicate / Delete, ⌘Z / ⇧⌘Z, arrow keys,
  Save JSON / Open JSON.

## 0.7.0 — 2026-10-13

- **Export pipeline.** New `writeDxf2D` (in `tekto/core` and `tekto/2d`): plans, sections and
  cut sheets as AutoCAD-safe R12 — closed/open polylines, lines, circles, arcs, single-line
  text — with `scale: 1000` writing metres as millimetres (and saying so in the header). New
  `download(data, fileName, { stamp })` (browser): a string, bytes or Blob as a file, the URL
  kept alive past the click (revoking at once truncates large files — the testbench's own menu
  did that; fixed). `stampName` dates a file name. A standalone `sketch()` now shows
  **Export ▾ / Import ▾** in its header for `lab.registerExport/registerImport` (only the
  testbench shell showed them, so no app used them); export handlers may return a string.

- **Controls can be set from code.** Every control handle (`lab.slider`, `toggle`, `select`,
  `colorPicker`, `layerTree`, `dragHandle`; `sketch2d` too) gains `.set(value)`: the panel
  moves and the sketch re-runs (during a run it only stores the value). `layerTree().set`
  takes partial updates per layer (`{ beams: { visible: false } }`). `SketchInstance` and
  `Sketch2DInstance` gain `getParams()` / `setParams(values)` — save a design and reopen it
  without reloading the page (`setParams` takes labels, `"Group:Label"` or keys and reports
  what it couldn't apply).
- **Breaking (types only) — `ParamStore` values are typed from the schema.** `get("radius")`
  returns `number` for a float param, `boolean` for a bool, and so on (it returned `any`);
  `getAll()` is typed the same way. Casts like `params.get("radius") as number` still compile.
  A store declared as `ParamSchema` (e.g. `const schema: ParamSchema = {…}`) yields a union:
  write `{…} satisfies ParamSchema` to keep exact types, or cast where a dynamic key is read.

- **Changed — certain bugs now throw where they happen** instead of producing quiet garbage
  (each message names the call and the value): `Mesh.addNode`/`setPosition` with a non-finite
  position; `Mesh.addFace` with fewer than 3 nodes or a node that doesn't exist (it went into
  the index buffer); `MeshFactory` generators with impossible arguments (`grid` with 0
  divisions, `sphere` with 2 segments, `loft` over profiles of different lengths — it used the
  shorter one —, a 1-point `pipe` …); `writeDxf3D` with a NaN coordinate (it wrote `0`; arcs and
  circles with a degenerate radius are still dropped). Loading an old Map-based mesh JSON skips
  its degenerate faces. Eight apps in tekto-apps run unchanged on it.
- **New `Mesh.validate()`** — non-finite positions, faces with missing or repeated nodes,
  degenerate faces, non-manifold edges, faces wound against their neighbours, and a closed
  mesh that is inside-out; open edges are counted, not flagged. Every snapshot runs it on the
  scene's meshes: `markup.json` → `scene.meshIssues`, and `snap` prints them.
- **Fix — `Polygon2D.offset`:** a ring that repeats its first point no longer gets a notch
  (and comes back closed); insetting past the polygon returns `[]` instead of an inverted
  shape; a non-finite distance throws.

- **The agent loop works on every app.** `sketch2d()` and `appShell()` now install
  `window.__tekto` too (it was `sketch()` only), so `snap` captures all three. New
  `__tekto.schema()` lists every control with type, range, default and value. `markup.json`
  now carries the app's `lab.log` lines (`appShell`: its status) and the errors the page hit
  (window errors, rejected promises, `console.error`). `snap` prints the log lines and exits 1
  when the page reported an error (`--allow-errors` to accept); `--camera` on a 2D app fails
  clearly. New playground page **App Shell (retained)** — the first `appShell` example.

- **New entry points `tekto/core` and `tekto/2d`.** `tekto/core` is the geometry and data
  layer — meshes, curves, NURBS, polygons, BIM, IFC/OBJ writers, `writeDxf3D`, `Scene`,
  `ParamStore`, `SharedStore` — with no three.js and no DOM: it runs in Node scripts, workers
  and tests. `tekto/2d` is `sketch2d` with the 2D geometry a first sketch needs. The main
  `tekto` entry is unchanged (it re-exports `tekto/core`). CI walks both entries and runs them
  in Node with three and React blocked.
- `writeDxf3D` and the DXF layer types moved into a three-free module (`DxfExporter`, which
  renders hidden lines on the GPU, keeps its API and re-exports them); output is byte-identical.

## 0.6.1 — 2026-10-13

- **Fix — `NurbsCurve` now uses its weights.** Evaluation ignored them, so every rational
  curve came out as a plain B-spline (a quarter circle bulged to radius 1.06 at its midpoint)
  and disagreed with `NurbsSurface`, which did use them. Curves built with weights change
  shape — to the shape they were meant to have; check anything that compensated (e.g. a
  workaround for "getPoint ignores weights"). A weights array of the wrong length now throws.
- **Fix — generators face outward.** `MeshFactory.extrude` wound its caps against its sides
  (a unit square extruded by 1 had volume 1/3); it now reorients the outline so every face
  points outward whichever way the polygon winds. `MeshFactory.cylinder` (and `lab.cylinder`)
  was built inside-out; flipped. Double-sided rendering hid both; volumes, back-face culling,
  hidden-line views, offsets and IFC/DXF solids did not. `MeshFactory.pipe` with a radius array
  that doesn't match the path now throws instead of producing NaN positions.
- **Fix — `import "tekto"` works in plain Node** (ESM and CommonJS), so scripts, agents and
  test runners other than Vite can use the geometry. The three.js addon imports lacked their
  `.js` extension, which bundlers forgive and Node does not. Fixing the path also made
  TypeScript see `OrbitControls`/`TransformControls` for the first time (they were silently
  `any`); `@types/three` is now aligned with the runtime (0.160 → 0.183). CI checks that the
  build loads in Node.
- **Fix — `snap --params` applies what it is given, or says why not.** The documented
  `--params '{"Radius":2}'` did nothing: sketch keys read `slider::Radius` and unknown keys were
  dropped silently, so an agent photographed the unchanged design. Controls are now named by
  label (case-insensitive) or `"Group:Label"`; a name that matches nothing fails the run and
  lists the page's controls. New `ParamStore.findKeys` / `setByName` / `names` (also behind
  `window.__tekto.setParams` / `paramNames`). `snap` no longer crashes on exit while Chrome is
  still writing its temp profile.
- **Docs:** README "For LLMs" matches the code again (two coordinate conventions, one `Mesh`,
  no claims of a demo or JSDoc for every export, no stale test counts).
- **Build:** `dist/` is cleaned before each build (stale chunks from earlier releases were
  shipped), and `"sideEffects": false` lets app bundlers tree-shake the barrel.
- **Tests:** a flaky render-on-demand browser test (exact float comparison of the camera)
  compares within 1e-9.

## 0.6.0 — 2026-10-05

- **Breaking — render on demand.** The `sketch()` viewport draws a frame only when something
  changed: a re-run, a scene or style change, the camera (orbit, damping, `lab.camera` …),
  lights and sun, drag handles, the gizmo, a resize, a restored WebGL context — and on every
  frame while a sketch animates (a `{ retain: true }` animate callback draws on the frames where
  it changes something through the Lab or the scene). Orbit damping is drawn to the end and then
  stopped, so the camera rests exactly where it was last drawn. An idle sketch no longer redraws 60 times a second (11.5k objects: 60 → 0 draws/s,
  the main thread no longer ~100% busy). Migration: a sketch that changes three.js objects
  directly (e.g. moves an object added with `addExternalObject`) calls the new
  `lab.requestRender()` (also `SketchInstance.requestRender()`, `ThreeRenderer.requestRender()`
  / `renderIfNeeded()`). `appShell()` and `ThreeRenderer.startLoop()` still draw every frame.
- **Cheaper restyles.** Colour, opacity, visibility and `layer` style changes on lines, tube
  segments and unlabelled points, and `pickTag` / `pickable` on any object, patch the existing
  three.js object instead of removing and rebuilding it (other changes still rebuild). Chained
  calls like `lab.line(…).color(c).layer(l).pickTag(t)` used to build the object four times: a
  run of 11.5k such objects now builds 11.5k three.js objects instead of 46.5k and re-runs about
  1.9× faster.
- **Shared editing.** `SharedStore` — a document of keyed records several people (and agents)
  edit together: writes apply locally at once, the backend stores them and sends them live;
  last write wins per key; presence and broadcasts. Backends are adapters: `memoryAdapter`,
  `devServerAdapter` (Vite dev server; plugin `tekto/collab-vite`, records in
  `.tekto/collab/<doc>.json`), `supabaseAdapter` (the app passes its supabase-js client — no
  new dependency). `PresenceBar` shows who is online. Playground page "Shared Editing".

## 0.5.0 — 2026-09-26

- **Breaking — `HPlane` is `Plane`.** The class was always exported as `Plane` as well; the
  `HPlane` name and the deep path `core/geometry/HPlane` are gone. Last of the aliases.
- Docs: CLAUDE.md and CONTRIBUTING.md checked against the code — two coordinate
  conventions (Y-up sketch/MeshFactory, Z-up appShell/BIM/DXF), `three` scope, no
  backward-compat aliases, apps pin a tag or vendor a release.

## 0.4.0 — 2026-09-26

- **Breaking — one `Mesh` class.** `ConnectedMesh` (Map per element) and the flat
  `Mesh`/`FlatMesh` (typed arrays, triangles only) are now a single `Mesh`: typed-array
  storage, polygon faces, and full connectivity (edges, node↔edge↔face links) kept
  incrementally by every edit. Both APIs survive on the one class — `addNode`/`addFace`/
  `node(id)`/`splitEdge`… and `positions`/`indices`/`normals`/`smooth`… — so most code
  compiles unchanged. Same 200k-triangle grid: 31 ms / 45 MB instead of 238 ms / 232 MB;
  1M triangles load from arrays in 83 ms. Migration:
  - `ConnectedMesh`, `FlatMesh`, `RenderMesh`, `MeshGen`, `FlatMeshGen` are gone: write `Mesh`
    and `MeshFactory` (which gained `midpointSubdivide`, and `grid(...).update(fn)`). The deep
    paths `core/geometry/mesh/ConnectedMesh` and `core/mesh/FlatMesh` no longer exist.
  - Ids are indices; removing an element leaves a tombstone until `compact()`, which
    renumbers. `nodeCount` counts live nodes, `vertexCount` counts slots.
  - `face.nodes` (and `node.edges`, `node.faces`, `face.edges`) are snapshots; reversing a
    face is `mesh.reverseFace(id)`. `node.position = p` still writes through.
  - `toIndexedTriangles()` → `toMeshData()`; `FlatMesh.fromConnectedMesh(m)` /
    `m.toConnectedMesh()` are gone — there is nothing to convert, use the mesh.
  - `mesh.positions` is `Float64Array` (the analysis code needs the precision); the
    `MeshData` handed to the renderer/IO stays `Float32Array`. A flat mesh no longer
    satisfies `FlatMeshData` structurally — pass `mesh.toMeshData()`.
  - `toJSON()` writes `{positions, faces}`; `fromJSON()` also reads both old formats.
  - `lab.MeshGen` is `lab.MeshFactory`; `edgeFaces(id)` returns face ids, not objects.

## 0.3.0 — 2026-09-23

- **Changed — scene ids are per scene and restart at `clear()`.** Rebuilding the
  same content gives the same ids, so a selection (highlight + transform gizmo)
  now survives the sketch re-run that a pick triggers; before, the gizmo was left
  stranded at the origin. The stability is positional: a run that adds, removes
  or reorders objects shifts the ids after it. Ids are no longer unique across
  scenes or across clears — don't store them beyond a scene's lifetime.
- New playground page **Pick & Gizmo**, covering picking + TransformControls.
- Browser tests (Playwright): every playground page must render a live canvas
  with no console errors. `npm run test:ui`; runs in CI as a second job.
- Docs: **Two scene models — rebuilt vs retained** (README + CLAUDE.md): which
  model gives objects a lasting identity, and how to choose before writing code.

## 0.2.2 — 2026-09-22

- Fix: the move / rotate / scale gizmo never appeared with three.js r169 or newer
  (`TransformControls` is no longer an `Object3D`; its visible part is `getHelper()`).

## 0.2.1 — 2026-09-22

- **✎ Markup:** every 3D `sketch()` has a Markup button. Draw on the view and
  each mark is resolved to the objects it touches (layer, label, source line)
  and world points, saved as a bundle an agent can read. New exports:
  `MarkupBundle`, `MarkupCaptureOptions`, `MarkupObjectRef`, `MarkKind`;
  `SketchConfig.markup`; dev-server plugin `tekto/markup-vite`.
- **`npm run snap`** (`tools/snap.mjs`): capture a running sketch in headless
  Chrome, so an agent can check its own change.
- Descriptions: tekto is an AI-first platform for online CAD experiments.
- CI: every PR runs lint, tests and a build on a clean install; PRs outside
  `release/*` may not change `dist/`.
- Team process: `CONTRIBUTING.md`, `CODEOWNERS`, PR template.
- `package-lock.json` synced with `package.json` (`polygon-clipping`,
  `poly-decomp` were missing, so `npm ci` failed).

## 0.2.0

First tagged release: the baseline apps can pin (`github:modellstadt/tekto#v0.2.0`).
