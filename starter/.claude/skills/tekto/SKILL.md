---
name: tekto
description: Write, change or check a tekto app - browser CAD and computational geometry in TypeScript (sketch, sketch2d, appShell, Mesh, NURBS, SDF, booleans, BIM/IFC, scaled drawings, DXF). Use before writing any code that imports from "tekto", when making geometry or a 3D view in a project that has tekto installed, and when a person says "see the markup" or has a tekto app open.
---

# Working with tekto

tekto is newer than your training data. Names you "remember" are often wrong; the installed package says what is true for this project's version.

## Before you write

1. Read `node_modules/tekto/llms.txt`: which of the ~30 main names to use for what, and five rules.
2. For every other name, search `node_modules/tekto/llms-full.txt` (each export, one line). A name that is not there does not exist.
3. For how something is used, find a page in `node_modules/tekto/playground/pages/` that does it (`grep -l "Sheet(" …`). They import from `"../../src"`; you import from `"tekto"`. The signature and its comment are in `node_modules/tekto/src/`.

Look for it in tekto before writing your own mesh class, undo stack, file writer, slider panel or three.js scene. Import only from `"tekto"`, `"tekto/core"`, `"tekto/2d"` and `"tekto/react"`.

## Decide first

- The design follows from its parameters → `sketch()`. The function runs again on every change and rebuilds everything.
- People select, edit, undo, save, or you edit the model with them → `appShell()` + `Doc` + `bindScene`. Records hold decisions; meshes are derived. Don't build this on `sketch()`.
- What the app can do is a command (`app.commands.add`, `lab.command`): that gives the menu, the key, the ⌘K search and agents at once. Tell people things with `app.message(…)`, ask with `confirmDialog(…)`, never `alert` or `confirm`.
- Units are metres. Buildings, `appShell` and DXF have Z up; `sketch` has Y up unless you pass `up: "z"`.

## Check your work

A type check is not enough: look at it.

```bash
npx tsc --noEmit
npx tekto snap http://localhost:5173/apps/study/ --params '{"Floors": 30}' --camera 40,-40,30,0,0,15
```

`snap` writes to `.tekto/markup/latest/`: `view.png` (the 3D view), `page.png` (the whole page with its panel) and `markup.json`. Open the pictures. Exit code 1 means the page logged an error: the change failed. "mesh(es) with issues" in the output does not set the exit code: read them, an inside-out or open solid is usually a mistake. It needs the dev server running and `tekto/markup-vite` in the Vite config.

`--press "Export DXF"` presses a button (or runs a command) before the picture, and keeps the file it downloads beside it. A scaled drawing is best looked at by itself: `sheet.toPNG()`, also in Node.

A mesh that looks wrong: `mesh.validate().issues` says why; `mesh.validate({ solid: true })` for one that must be closed. Wrong numbers are worse than an error: check a volume, an area or a length you can work out by hand.

## When a person points

- **"See the markup"**: read `.tekto/markup/latest/view.png` and `markup.json`. Each mark names the objects it touches, their coordinates and the source line that made them.
- **An app open in their browser**: the `tekto` MCP tools work in that tab. `tekto_info` first (schema, open notes, errors), then `tekto_apply`; each patch is one undo step for the person. Look with `tekto_snapshot`. Answer notes with `tekto_note_resolve`.

## When tekto lacks something or is wrong

Say so, and work around it in the app's own code. Never edit `node_modules/tekto` or a vendored copy: the next upgrade loses it. Offer to write an issue for https://github.com/dbt-ethz/tekto/issues with the smallest example that shows it; file it only when the person says so.
