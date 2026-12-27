# Agent rules for editing this repo

Read this before you make changes. The companion document is [README.md](README.md), which is the canonical map of the library; this file is just the *editing rules* on top of it.

## Mission

This repo is the **public library**. It ships the library plus the playground/testbench.

Stand-alone applications that *consume* the library live in their own separate, independent repos and pin a release — a tag (`"tekto": "github:dbt-ethz/tekto#vX.Y.Z"`) or a vendored copy of a release (`"tekto": "file:vendor/tekto"`, as buchholz-stair does); only the maintainer's local workspace links `"file:../tekto"`. Keep this repo to the library and its playground — if you find yourself wanting to add an `apps/` directory here, stop: an app belongs in its own consumer repo, not in the library.

Tekto is an **AI-first platform for online CAD experiments**: people and agents iterate on the same browser-based model (sketch apps, Markup, `snap`). Keeping the library easy for an agent to read, drive and check is part of the job, not a side concern. It is a teaching/research platform, not a shipping product. The maintainer is iterating quickly on architectural-geometry experiments. Optimise for:
- **Readable diffs** over clever refactors.
- **One concrete change per request** — do not bundle unrelated cleanups unless asked.
- **Reading the surrounding code before editing.** One name per concept (`Mesh`, `MeshFactory`, `Plane` …). Never add a backward-compat alias — rename the callers instead. See [README.md → One mesh](README.md#one-mesh).
- **Anything an outside consumer needs must be re-exported from an entry file** (`src/core.ts`, else `src/index.ts`). Deep imports like `from "tekto/src/scene/Scene"` are forbidden — apps can only see the public surface. If you add a new module that an app will use, also add the export here. **Exception — the React layer:** React components/hooks are exported from `src/react.ts` (the separate `tekto/react` entry), *not* `src/index.ts`. This keeps the core `tekto` barrel React-free so non-React apps don't need react installed. Anything that imports `react` belongs in `src/react.ts`, never in the core barrel.

## Rebuilt vs retained scenes

Two ways an app produces a scene — get this right before writing code, and see [README → Two scene models](README.md#two-scene-models-rebuilt-vs-retained):

- **Rebuilt** — `sketch()` / `sketch2d()`: the function re-runs on every param change and re-creates every object. Ids are positional (per-scene counter, reset by `Scene.clear()`), so a selection holds only while the run declares the same objects in the same order. Never store an id beyond a run, and don't hang app state off one.
- **Retained** — the app owns a `Doc` (plain-JSON records with stable ids; undo, save/open, persistence via adapters) and `bindScene` derives a long-lived `Scene` from it (`appShell()` or a custom/React UI). The record id is the CAD "handle": selection (`Selection`, `selectOnClick`), Markup and snapshots name it via `SceneObject.key`. Copy the shape of [playground/pages/site-editor.ts](playground/pages/site-editor.ts). Store decisions in the document, never meshes — geometry is derived.

Asked for something with selection, an outliner, undo or save/load? That is the retained model — do not build it on `sketch()`, and don't hand-roll an undo stack, a save format or a tree of the parts: use `Doc` and `app.objectList` (a tree once `scene.describe` says what is part of what; `bindBuilding` and `addIfcModel` do).

## Where things live

The public surface is three entry files — **read them first**; they are the authoritative export map: [src/core.ts](src/core.ts) (`tekto/core`: geometry and data, no three.js, no DOM — runs in Node), [src/index.ts](src/index.ts) (`tekto`: re-exports core plus the browser layer — renderers, panels, `sketch()`, `appShell()`), and [src/2d.ts](src/2d.ts) (`tekto/2d`: `sketch2d` and 2D geometry). A new export that doesn't need three.js or the DOM goes in `core.ts`; `tools/check-entries.mjs` (CI) fails if `tekto/core` or `tekto/2d` ever reaches three or React. The [README Architecture tree](README.md#architecture) matches the folders today; if they ever diverge, the folders win and the tree gets fixed. Layout:

- math → `src/kernel/math/`
- geometry primitives (Ray, Plane, Triangle, AABB, Sphere), 2D polygon ops, curves, surfaces → `src/kernel/geometry/` (**not** `core/primitives/` — that dir was removed, and `src/core/` is now `src/kernel/`)
- the mesh → `src/kernel/geometry/mesh/Mesh.ts` (one class: id-based editing + typed arrays + connectivity), its generators in `MeshFactory.ts` next to it, and the operations (`MeshTransform`, `MeshSubdivide`, `MeshCleanup`, `MeshAnalysis`, `MeshOffset`) in the same folder. (`ConnectedMesh.ts` and `src/core/mesh/` are gone.)
- BIM → `src/bim/` (the wall envelope `Wall` in `walls/envelope.ts`, the IFC writer in `IfcWriter.ts`), IO → `src/io/` (OBJ, download), drawings → `src/drawing/` (`Sheet`, the DXF and PDF writers), the views → `src/viewer/` (the three.js renderer and its parts in `src/viewer/three/`), panels → `src/ui/`, `sketch()` / `appShell()` → `src/app/`
- what a new project gets (`npx github:dbt-ethz/tekto new`) → `starter/`, and the command itself → `tools/cli.mjs`; `starter/.claude/skills/tekto/SKILL.md` is what agents read in *apps*, this file is for editing the library
- what is around a model (sun, skies, people) → `src/environment/`; curvature, streamlines, visibility → `src/analysis/`; springs and particles → `src/simulation/`; 3D printing → `src/fabrication/print3d/`; `Doc`, `SharedStore`, proposals, `ParamStore`, steps → `src/doc/`
- the Python package (`import tekto` in a script; sends geometry to a live view) → `python/`, the browser side of it → `src/app/scriptView.ts`. Standard library only, Python 3.9 (Rhino 8). Its tests: `cd python && python3 -m unittest discover -s tests -t .`
- **The folders are layers**: `kernel` → `environment`, `analysis`, `simulation`, `fabrication`, `drawing` → `io` → `scene` → `doc` → `bim`, `ui` → `viewer` → `app` → `react`. A folder imports only from ones before it (the exact table is `LAYERS` in [tools/check-layers.mjs](tools/check-layers.mjs)); `npm run lint` fails on an import that points the wrong way. When it does, the code is usually in the wrong folder: move it instead of adding the dependency. A writer that knows a domain lives with that domain (`IfcWriter` in `bim/`, the sheet's DXF in `drawing/`), not in `io/`. `src/core.ts` is the `tekto/core` entry file, not a folder: three-free code from any folder is exported there.

## What catches agents out most

1. **There is one `Mesh`.** It is edited by id (`addNode`/`addFace`/`node(id)`/`splitEdge` …) *and* read as arrays (`positions`/`indices`/`normals`, `toMeshData()`); ids are indices, removal leaves a tombstone until `compact()`. `face.nodes` is a snapshot — reversing it does nothing; use `mesh.reverseFace(id)`. `node.position = p` writes through. `ConnectedMesh`, `FlatMesh`, `MeshGen`, `FlatMeshGen`, `RenderMesh` no longer exist — write `Mesh` and `MeshFactory`. There is no conversion step: `fromConnectedMesh`/`toConnectedMesh`/`toIndexedTriangles` are gone; `toMeshData()` gives the Float32 arrays for GPU/IO. **Also removed — don't reference them:** `src/core/primitives/primitives.ts` (primitives live directly in `src/kernel/geometry/` — `Ray.ts`, `Triangle.ts`, `AABB.ts`, `Sphere.ts`, etc.) and the `src/core/geometry/mesh/MeshData.ts` stub. (`Wall`, `Slab`, `ExtrudedRibbon`, `NurbsSurface` still legitimately have their own `toMesh()` that builds a `Mesh`; `BspTree.toMesh()` returns indexed typed arrays.)
2. **The Sketch function re-runs end-to-end on every parameter change.** No memoisation, no diffing. If you put expensive work inside the function body, every slider drag re-runs it. One-shot work goes in button callbacks; cached state goes into module-scope variables.
3. **Lint = `tsconfig.lint.json`, not the default tsconfig.json.** The default config scopes to `src/` (for clean tsup declarations); the lint config widens the scope to `src + playground + tests`. Type errors in demos surface at `npm run lint`, *not* only at runtime in the browser. Always re-run `npm run lint` after touching anything under `playground/`.
4. **A couple of recent additions/omissions.** `Polygon2D` gained `openRing` / `closeRing` / `polylineLength` ([src/kernel/geometry/Polygon2D.ts](src/kernel/geometry/Polygon2D.ts):83,95,67) — also reachable via `Algo.*`, since `Algo` spreads `Polygon2D`; don't re-implement them. `MeshOffset` ([src/kernel/geometry/mesh/MeshOffset.ts](src/kernel/geometry/mesh/MeshOffset.ts)) exists but is intentionally **not** re-exported from `src/index.ts` — leave it internal unless the maintainer asks.

## Vec immutability

`Vec2`/`Vec3`/`Vec4`/`Mat4` use `readonly` fields. All ops return new instances; never mutate `.x`/`.y`/`.z`. To move a mesh node, assign a new vector — `node.position = p` (a write-through accessor on the `MeshNode` view) or `mesh.setPosition(id, p)` — and for whole-mesh passes use the array methods (`mesh.translate`, `mapPositions`, `MeshTransform.*`). No `as any` is needed for any of this. The dozen left in `src/` are type-system escapes (typed-array generics, `ParamStore` keys, `Error.stackTraceLimit`, three.js internals), none of them mutate geometry, and a new one needs a reason in a comment.

## Coordinate convention — there are two, know which one you're in

- **Y-up (three.js):** `sketch()` defaults to `up: "y"`, and `MeshFactory` primitives are built Y-up (a grid's height is y, a sphere's poles are on y, a cylinder stands along y). Almost every playground page lives here.
- **Z-up (CAD):** `appShell()` defaults to `up: "z"`, and BIM (walls, slabs, stairs), DXF, sun position and the `Top` camera preset ("looking down −Z, up = +Y") all assume XY is the ground plane. When emitting DXF or screen-space SVG, drop the Z.

Mixing them is the classic mistake: a Y-up primitive in a Z-up app lies on its side. Pass `up: "z"` to `sketch()` when the content is CAD, and rotate `MeshFactory` output (`MeshTransform.swapAxes`) rather than "fixing" the generators.

## What to use, what to avoid

- **Use `MeshFactory`** for procedural meshes; `Mesh` carries connectivity at every size, so there is no separate "big mesh" path. For data that arrives as arrays (a scan, an IFC), `new Mesh(positions, indices)` — 1M triangles load in under 100 ms.
- **Hot loops read arrays, not views.** `mesh.faceVerts(id)`, `mesh.positions`, `mesh.indices` cost nothing; `mesh.node(id).position` allocates a view and a `Vec3`. Fine for a pass over a few thousand nodes, not for an inner loop over a million.
- **Use `sketch(...)`** to build a runnable demo. Don't reach for the React app shell unless you specifically need persistent state, multiple panels, or routing.
- **`three` is allowed only in `src/viewer/three/`** (`ThreeRenderer` and its parts, `viewRules`, `NavGizmo`, the GPU-assisted exporters `DxfExporter`, `IdBufferHiddenLine`, `PolylineVisibility`); `tools/check-layers.mjs` checks it. Never in `kernel/`, `scene/`, `app/`, `ui/`, `bim/` or the files directly in `viewer/` — those must run without WebGL (tests, workers, the 2D sketch). It's an externalised peer dep; a sketch reaches the renderer through the `Lab` / `SketchInstance` API, not by importing three itself. The three.js objects under a view are reached in one place, `renderer.three` (`sketch.three`): a new `ThreeRenderer` method takes and gives tekto's types (`Vec3`, `Plane`, plain data), and anything that must name a three.js type goes on `ThreeAccess`.
- **`@experimental` exports** (47 of them: much of the SDF family, most of the React components, `SVGRenderer`, a few helpers) have no known app using them yet — prefer the others when both would do. They are kept, not deprecated; when an app starts using one, drop its tag. `llms-full.txt` shows the tag.
- **Avoid** adding new files when an existing file is a good home. The library prefers a handful of larger, well-organised modules over many tiny ones.

## Editing checklist

Before writing the edit:

- [ ] I've located the canonical file via `src/index.ts` (the authoritative export map).
- [ ] I've read the surrounding 50–100 lines, not just the symbol I'm changing.
- [ ] I'm using the canonical name (`Mesh`, `MeshFactory`), not a deprecated alias, and not adding one.
- [ ] If touching a fragile function (see [src/index.ts](src/index.ts) and [README.md → One mesh](README.md#one-mesh)), I'm either avoiding it or actually fixing it.

After the edit:

- [ ] `npm run lint` (which is `tsc --noEmit -p tsconfig.lint.json`, covering `src/` + `playground/` + `tests/`) is clean.
- [ ] Changed an export or its JSDoc? `node tools/gen-llms.mjs` regenerates `llms.txt` / `llms-full.txt` (CI fails if they're stale).
- [ ] Affected tests pass (`npm test`). Add a test if the change is non-trivial *and* the rest of the module has tests; otherwise don't pad the suite.
- [ ] If the change touches the public API (anything exported from `src/index.ts`), I've updated the README's [What's available from `tekto`](README.md#whats-available-from-tekto) list. (Sanity-check exact names against `src/index.ts` — that bucket list paraphrases.)

## Team workflow

Several people and their agents work on this repo. The full rules are in [CONTRIBUTING.md](CONTRIBUTING.md); the ones agents break most:

- **Work on a branch, deliver a PR.** `main` is protected; nothing lands without a PR and green CI (lint, tests, build on `npm ci`).
- **Never commit `dist/`** outside a `release/vX.Y.Z` branch. CI rejects it. If a build touched it: `git checkout origin/main -- dist`.
- **Changed the public API** (`src/index.ts`, `src/react.ts`)? Add a line under **Unreleased** in [CHANGELOG.md](CHANGELOG.md); mark renames/removals **Breaking** with how to migrate.
- **Added or removed a dependency?** Commit the updated `package-lock.json` in the same PR, or `npm ci` fails in CI.

## What to *never* do without asking

- **Push to `main`, force-push, `git reset --hard`, `git checkout .`** — none of these. Pushing the feature branch to open the PR you were asked for *is* the workflow, not an exception; pushing anything else, or merging, is not yours to decide.
- **Bypass hooks** (`--no-verify`, `--no-gpg-sign`). If a hook is wrong, fix the hook.
- **Reformat / re-style code that's not part of the diff.** The repo has no Prettier/ESLint config; the maintainer's existing style is the style.
- **Delete files** without listing them first and getting approval. Even removing dead exports.
- **Add a new dependency** without checking if the existing ones cover the use case. The library is deliberately small; growing the dependency footprint is a cost.

## Playground

The playground ([playground/pages/](playground/pages/)) is the canonical place to validate new library code. When you add a public API, add or update a playground page that exercises it. `npm run playground` boots the testbench.

### The shell pattern

The testbench ([playground/testbench.html](playground/testbench.html) + [.ts](playground/testbench.ts)) provides a top-bar shell that *every* sketch mounted into it inherits:

- **Brand · Page chooser · Docs · Source**, then a slot for the running app's menu bar (`data-tekto-menu-slot`: File, Edit, View and the app's own, from its commands).
- Nothing about the view: render style, lighting, sun (named, or by date and place), section, overlays and snapshot are in each 3D view's own header (the viewer tools), the same in every app.

A sketch participates in the shell by:

- Letting the shell auto-detect a `data-shell="…"` container and suppress the sketch's own 44 px title bar. No code change needed if you mount via `sketch({ container })`.
- Calling `lab.registerExport({name, fileName, handler})` / `lab.registerImport({name, accept, handler})`: they become File menu items.
- The sun is the viewer's: sketches don't need their own sun controls. They CAN call `lab.setSunDirection(dir)` inside the sketch fn to override per-frame (animated daily cycles); `renderer.setSunAt({ latitude, longitude, date, hour })` sets it by date and place.

When you build a new custom app outside the testbench: use `appShell()` from [src/app/AppShell.ts](src/app/AppShell.ts) — it provides the panel (via the shared `ControlPanel`), the Scene + ThreeRenderer harness, and the top bar (`viewerToolbar` in [src/app/ViewerToolbar.ts](src/app/ViewerToolbar.ts): lighting and AO / render mode / camera / Cut / Sun; a React app mounts the same bar as `tekto/react`'s `ViewerToolbar`). Do NOT copy panel/top-bar code into an app; if the shell lacks something, extend `AppShell.ts` or `ViewerToolbar.ts` in the library.

### Lighting + shadows

Two presets toggled from the top bar:

- **Flat** (default) — `MeshPhongMaterial`, 3 cheap lights, no shadows, no tonemapping. Fast. Use for inspection.
- **Studio** — `MeshStandardMaterial` (PBR), one sun-style directional light with PCF-soft 2048² shadows on a 30 m frustum, ACES filmic tonemapping, sRGB output, an invisible `ShadowMaterial` ground plane that catches the contact shadows. ~2-3× slower per frame.

Shadow flags are applied in `addToThree` based on the current lighting mode, so sketch re-runs preserve shadow behaviour. `makeMaterial(opts)` in `ObjectBuilder.ts` picks Phong vs Standard; if you add a new material site, route it through this helper.

`ThreeRenderer` is the public class; its work is split into parts that share a `RendererCore` — `ObjectBuilder` (scene objects → three.js), `Lighting`, `CameraRig` (projection, views, fitTo, the axis widget), `Pointer` (picking, hover, drag handles, transform gizmo) and `Marks` (selection, section, callouts). Add a feature to the part it belongs to, and expose it on `ThreeRenderer` with a one-line delegate that carries the JSDoc.

## When you're stuck

- Run `npm run lint` to see what TypeScript thinks of your change.
- Geometry that looks wrong: `mesh.validate()` says why (NaN, bad faces, winding, inside-out). An error thrown from `Mesh`/`MeshFactory`/`writeDxf3D` names the call and the bad value — fix the input that produced it rather than catching it.
- Look before you claim. With the dev server running, `npm run snap -- <page url>` captures the sketch the way a person sees it (`.tekto/markup/latest/view.png` + `markup.json`); read it before saying a visual change works. It works on `sketch()`, `sketch2d()` and `appShell()` pages, prints the app's log lines, and exits 1 if the page logged an error — treat that as a failed change, not a flaky tool. A user's ✎ Markup lands in the same folder — "see the markup" means read that.
- Search for prior art: most APIs in `src/` are exercised by at least one playground page. Find one and pattern-match.
- If you're working through an assistant that keeps cross-conversation memory, read what's already there before re-deriving context.
- Open a clarifying question rather than guess; when exploring, give a 2-3-sentence recommendation, not a decided plan.

## Style

Imports grouped by source (lib first, then local), then a blank line. Prefer named imports. Trailing commas on multi-line. Two-space indent. No semicolons-required policy — the repo mixes both because TypeScript's ASI is forgiving; match the file you're in.

No JSDoc preamble on small helpers; keep blocks short. Use JSDoc on public exports — those go into the `.dts` bundle.

When you need a constant for tuning (e.g., "this taper margin should be ~0.5 m"), make it a named `const` near the top of the function, not a magic number.

## GUI defaults (sketch2d / lab panels)

The dark theme is neutral GREY, as an editor's (VS Code): chrome (panels, bars,
the viewer header) `#1e1e1e`, its menus and popovers a step lighter `#252526`, the view
behind it almost black `#0b0b0b`,
borders and text grey — no blue-black, no navy. Never write those hex values in a
harness or an app: read `getTheme()`. Panel chrome is WHITE on it: white slider accents and value
labels, white toggle tracks (dark knob when ON), plain white title — NO green
anywhere in chrome (#38d9a9: not the name "Tekto", not a hover) and NO gradient text in labels/titles. This is the intended
default for every tekto app; if you build a new control type for the lab
panel, style it white-on-dark to match. (The `colorPicker` DEFAULT COLOR VALUE
is content, not chrome — it may stay whatever the sketch wants.)

Since the GUI unification, panel colors come from [src/ui/theme.ts](src/ui/theme.ts)
and ALL controls are rendered by [src/ui/ControlPanel.ts](src/ui/ControlPanel.ts)
(shared by `sketch`, `sketch2d`, and `appShell`; values live in `ParamStore`).
Add or restyle a control type THERE, never inline in Sketch.ts / Sketch2D.ts /
AppShell.ts — those files only declare params and mount the panel.

The panels' type is `getTheme().font` (the system's interface font), 11 px and up; do not name a
font that is not loaded. A number is always typed as well as dragged: use `numberField`
([src/ui/numberField.ts](src/ui/numberField.ts)) for any new numeric control. `slider` is for trying
a range out, `number` for an exact size or a value without a range.

Menus come from [src/ui/menu.ts](src/ui/menu.ts) (`popupMenu`), what is said to a person from
[src/ui/messages.ts](src/ui/messages.ts) (`message`, `confirmDialog`, `promptDialog`): never
`alert`, `confirm` or `prompt`, and no menu or toast of one component's own. The menu bar, the
command search and the right-click menu are set up once for all harnesses in
[src/app/appTools.ts](src/app/appTools.ts).

Labels are shown as written (no `text-transform`): write "Width m", not "width_m". The
panel's frame (its top row with the panel's name and the fold chevron, level with the viewer
header; resize by its edge; `panelWidth: "auto"`; no panel at all while it is empty) is
[src/app/panelFrame.ts](src/app/panelFrame.ts), shared by all three harnesses: never
give one harness its own collapse button or width logic, and never put an app's control in
the top row. Its sections are all open while they fit the panel's height and one at a time when
they do not (`sections: "auto"`, decided in ControlPanel.ts from the heights alone): group
controls that are used together, since in a long panel only one group shows. A heading is
a bright 12.5 px name over a strong line (`theme.rule`), with a chevron at the right; ▶ at the left
means a tree (the object list). Tabs (`tab:`,
`panel.addTab`) are the same accordion one level up (`tabs: "stack"`, the default); a bar on top
(`"top"`) is only for two to four short names. On an upright
phone the same frame lays the panel under the view as a sheet; what a finger needs (a long
press for the right click, larger targets) is in [src/ui/touch.ts](src/ui/touch.ts) and the
`pointer:coarse` rules beside each component: give a new control both, and look at it at
390 × 780 with touch on. A second look,
`style: "paper"` (white, one ink, no title bar; `getTheme("paper")`, `theme.plain`), is for 2D
figures such as the lecture apps; it is a preset of the same components, not a second set.

Sliders are the rectangular "scientific" style: flat 4 px track, square white
7×14 px thumb, no rounded pill — via the injected `.tekto-slider` stylesheet in
ControlPanel.ts (`--tekto-track` / `--tekto-thumb` CSS vars per control). Any
new range input in tekto chrome should use that class, not `accent-color`.

## When to update this file

Add a rule here only when the same agent mistake has happened twice. If a single misstep was avoidable by reading the README, that's a README issue — fix the README instead.
