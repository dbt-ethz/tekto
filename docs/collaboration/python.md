# From Python and Rhino

![A shell computed in Python, in the browser with its sliders](/shots/python.webp)

A Python script can show its meshes, lines and points in a live tekto view, and put sliders into the page's panel. The script stays Python: numpy, COMPAS, your own solver. The browser gives it an interactive view that others can open, with sections, daylight and ✎ Markup.

```python
import tekto

view = tekto.connect()                          # the tekto dev server on this machine
view.slider("Span", 4, 20, 10)
view.slider("Divisions", 4, 40, 16, step=1)

for p in view.changes():                        # now, and again whenever a slider moves
    v, f = shell(p["Span"], p["Divisions"])     # your code: points, and vertex indices per face
    view.mesh("shell", v, f, color="#c9b79c")   # the same name again replaces it
    view.points("supports", [v[0], v[-1]], size=0.15)
```

## The two sides

**The package** is in the [`python/`](https://github.com/dbt-ethz/tekto/tree/main/python) folder of tekto. It needs Python 3.9 or newer and nothing else:

```bash
pip install "git+https://github.com/dbt-ethz/tekto#subdirectory=python"
```

**The page** is a small tekto app that shares a document through its dev server. In a clone of tekto it is there already: `npm run playground`, then `testbench.html?page=python`. In an app of your own:

```ts
// main.ts
import { appShell, bindScript, devServerAdapter, Doc, type ScriptRecords } from "tekto";

const doc = new Doc<ScriptRecords>({ name: "python", adapter: devServerAdapter() });
const app = appShell({ container: document.getElementById("app")!, title: "From Python", params: {} });
bindScript(doc, app);
```

```js
// vite.config.mjs
import tektoCollab from "tekto/collab-vite";
export default { plugins: [tektoCollab()] };
```

`npx vite` serves it. The script looks for `http://localhost:5173`; another address goes into `tekto.connect("http://localhost:5174")` or the `TEKTO_URL` variable. `connect(doc="shell")` and `new Doc({ name: "shell", … })` name another document.

## What a script can send

| Call | What it takes |
|---|---|
| `view.mesh(name, vertices, faces)` | Points, and per face the indices of its corners (counted from 0, any number of corners), as lists or numpy arrays |
| `view.mesh(name, mesh)` | A COMPAS mesh, a trimesh, a `Rhino.Geometry.Mesh` |
| `view.polyline(name, points, closed=False)` | Points, a COMPAS polyline, a Rhino curve |
| `view.points(name, points, size=None)` | Points, drawn as balls of radius `size` |
| `view.remove(name)`, `view.clear()` | One object, or everything scripts have sent |

All three take `color` (`"#c9b79c"`, or `(r, g, b)` as whole numbers to 255 or fractions to 1), `layer` and `opacity`. A mesh also takes `colors`, one per vertex, for analysis results, and `smooth=True` to shade across its faces. Z is up, as in Rhino.

## Sliders

`view.slider(name, minimum, maximum, default)`, `view.toggle(name)` and `view.select(name, options)` put a control into the panel and return where it stands. `step=1` makes a slider of whole numbers. A slider stays where a person left it when the script runs again.

`view.changes()` gives the values now and after every move. While the script computes, positions passed on the way are left out, so a slow script does not fall behind the hand. `view.changes(timeout=60)` ends after a minute without a change; `view.values` reads them once.

## In Rhino 8 and Grasshopper

Use the Python 3 script editor or component, and point it at the package (a clone of tekto, or wherever `pip` put it):

```python
import sys
sys.path.append("/path/to/tekto/python")
import tekto

view = tekto.connect()
view.mesh("from Grasshopper", M)                # M: an input with the type hint Mesh
radius = view.slider("Radius", 0.5, 5, 2)       # where the page's slider stands now
```

In Grasshopper leave out `changes()`: it waits, and would hold the canvas. The component sends whenever it is solved; to follow the page's sliders, solve it again (a Timer or a Trigger). A Brep has to be meshed first, `Rhino.Geometry.Mesh.CreateFromBrep`.

::: warning
The package runs on Rhino 8's own Python 3.9, and the Rhino objects follow the RhinoCommon documentation, but it has not been tried inside Rhino yet. Tell us what you find.
:::

## How it works, and its limits

Script and page are two participants of one [shared document](/collaboration/shared-editing): the script writes `objects` and `controls`, the page writes `values`. Whoever has the page open sees the same model, and a reload keeps it (`.tekto/collab/python.json`). It needs the dev server, so not a published static page.

On a laptop a mesh of 10 000 triangles is on the screen about 30 ms after the call, one of 200 000 after 200 to 500 ms. One object can be 64 MB, about two million triangles. The whole document is written to disk with every change, so with several very large meshes in it the sliders get slower.

::: tip Playground
[From Python](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/python.ts) (`?page=python`) with [python/examples/shell.py](https://github.com/dbt-ethz/tekto/blob/main/python/examples/shell.py), from a clone.
:::
