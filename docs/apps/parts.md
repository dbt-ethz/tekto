# The parts of an app

Every tekto app is put together from the same four parts. The harness ([`sketch`](/apps/sketch), [`sketch2d`](/apps/sketch2d) or [`appShell`](/apps/app-shell)) sets them up; your code says what is in them.

![An app with its four parts numbered](/shots/ui-parts.webp)

| | Part | What it is for | You write | More |
|---|---|---|---|---|
| 1 | **Menu bar** | What the app can *do*: open, save, export, undo, views | `app.commands.add`, `lab.command` | [Menus and commands](/apps/menus) |
| 2 | **Panel** | What a person can *change*: the parameters | `params: { … }`, `lab.slider` | [The panel](/apps/panel) |
| 3 | **3D window** | The model, and how it is looked at | `app.scene`, `lab.mesh` | [below](#the-3d-window) |
| 4 | **Status line** | What the app *reports*: counts, areas, warnings | `app.status`, `lab.log` | |
| | **2D window** | A drawing, in place of the 3D window or over it | `sketch2d`, `SheetCanvas` | [below](#the-2d-window) |

One rule keeps apps readable: **a parameter goes in the panel, an action in the menu, a result in the status line.** Save, export and undo buttons in the panel push the parameters out of sight.

## The 3D window

Its tools are on by default and need no code: the header across the top (render style, light, sun, sky, section, overlays, snapshot, ✎ Markup), the axis widget, the zoom buttons, and the menu on a right click. [Looking at the model](/interface/view) describes them for the person using the app.

| You want | Write |
|---|---|
| Leave out tools | `viewerTools: { sun: false, section: false, overlays: ["grid", "axes"] }` |
| No header, or a small bar in a corner | `shadingBar: false`, `shadingBar: "top-left"` |
| No axis widget | `navGizmo: false` |
| A look from the start | `scene.setRenderMode("hiddenline")`, `scene.setLightingMode("studio")`, `renderer.setSunPreset("morning")`, see [Render modes](/viewer/render-modes) and [Lighting](/viewer/lighting) |
| A plan or an elevation | `renderer.setView("top")`, `renderer.setProjection("orthographic")` |
| Cut the model | `renderer.setSection({ axis: "z", coordinate: 1.2 })`, see [Sections](/viewer/sections) |
| Know what was clicked | `selectOnClick(renderer, scene, selection)`, or `renderer.onPick` |
| Move things by hand | `lab.dragHandle` ([sketch](/apps/sketch#drag-handles)), `renderer.attachGizmo` |
| Keep a view | [Saved views](/viewer/saved-views) |
| Labels with a leader | [Callouts](/viewer/callouts) |

In an `appShell` they are `app.scene` and `app.renderer`. A `sketch` has the common ones on `lab` (`lab.setView`, `lab.setProjection`, `lab.setSection`), and the scene as `lab.getScene()`.

## The 2D window

There are two, and they do different things:

| | [`sketch2d`](/apps/sketch2d) | [`SheetCanvas`](/drawings/sheet-canvas) |
|---|---|---|
| It is | a whole app: panel, menu, canvas | a window for one drawing, inside an app |
| You draw with | canvas calls: `ctx.lineTo(…)` | a [`Sheet`](/drawings/sheet): lines, dimensions, hatches, texts at a paper scale |
| Zoom, pan, fit | yours to add | built in |
| Clicking a line | yours to work out | gives the record's key (`onPick`) |
| Export | a picture | DXF and SVG at scale |
| Take it for | a diagram, a 2D simulation, a figure in a text | a plan, a section, an elevation |

A drawing beside a 3D model is a `SheetCanvas` in `app.overlay()` or `lab.overlay()`. A drawing alone works too: put a `Sheet` into a `sketch2d` with `drawSheet`.

## Which harness

- **`sketch`**: the model is a function of its parameters. Shortest; start here.
- **`sketch2d`**: the same without 3D.
- **`appShell`**: people *edit* the model, part by part, with selection, undo and files. It takes a [`Doc`](/buildings/doc).

::: tip For Claude
Ask for the parts by these names ("put the export in the File menu", "a section Roof in the panel", "a plan over the 3D window"), and Claude finds the call. The same names are in `llms.txt`.
:::
