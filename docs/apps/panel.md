# The panel

<Live page="controls" label="Controls (one of each kind)" poster="/shots/ui-controls.webp" alt="A table and a panel with one of every kind of control" />

<Live page="panel-tabs" label="Panel options" />

The panel holds what a person can change. You declare parameters; tekto draws the controls, keeps them in step with the values, and gives them to undo, to the [search](/apps/menus#search), to saved files and to Claude.

## Controls

| Control | In `appShell` (`params`) | In `sketch`, `sketch2d` |
|---|---|---|
| Slider | `{ type: "float", min: 0, max: 5, default: 1, step: 0.1 }` | `lab.slider("Span", 0, 5, 1, { step: 0.1 })` |
| Slider, whole numbers | `{ type: "int", min: 1, max: 9, default: 3 }` | `lab.slider("Floors", 1, 9, 3, { step: 1 })` |
| Number field | `{ type: "number", default: 2.4, min: 0 }` | `lab.number("Width", 2.4, { min: 0 })` |
| Switch | `{ type: "bool", default: true }` | `lab.toggle("Shelf", true)` |
| Choice | `{ type: "select", options: ["flat", "gable"], default: "flat" }` | `lab.select("Roof", ["flat", "gable"], "flat")` |
| Colour | `{ type: "color", default: "#c9a77a" }` | `lab.colorPicker("Top", "#c9a77a")` |
| Text | `{ type: "string", default: "Table A" }` | |
| Point | `{ type: "vec3", default: [0, 0, 0] }` | [`lab.dragHandle`](/apps/sketch#drag-handles) |
| Button | `{ type: "button", label: "Reset", action }` | `lab.button("Reset", action)` |
| Layers, as in Rhino | | `lab.layerTree("Layers", nodes)` |

- **Slider or number field?** A slider to try a range out; a number field for an exact size, or where there is no natural range. Both can be [typed into](/interface/editing#numbers), with sums and other units.
- **`unit: "m"`** is shown behind the value, and lets a person type `275 cm`. Better than writing it into the label.
- **`label`** is shown as you write it. Without one, a param's key is used: `floorHeight` reads "Floor height".
- **`display: true`** marks what only changes the look, so a colour does not rebuild the model.

Values are read and set in code: `app.params.get("length")`, `app.params.set("length", 2)`; in a sketch, the control's `value` and `set`.

## Sections

Controls that belong together share a heading: `groups: { Size: ["length", "width"] }` in an `appShell`, `{ group: "Size" }` in a sketch.

As long as all sections fit the panel's height, all are open and a click on a heading folds that one. When they do not fit, **one is open at a time**: opening one closes the others, and all the headings stay in view. A click on the open one closes it too; Shift+click keeps the others open. The arrow at the right of a heading says whether it is open. That is `sections: "auto"`. `"one"` and `"all"` make it always one at a time, or never.

![Four sections, one open at a time: Size is open](/shots/ui-sections.webp)

## Tabs

Sections show what belongs to one thing; tabs change what the panel is about. When there are too many sections, sort them into tabs: `lab.slider("Pitch", 10, 55, 30, { tab: "Roof" })`. A control without a tab stays above them, always on show.

![Tabs down the side of the panel](/shots/ui-panel-tabs.webp)

- They are an **accordion**: the names lie one under the other, and the open one has its controls below it. Any number of names of any length fit, and they stay in view while the controls scroll. That is the default, `tabs: "stack"`.
- `tabs: "top"` is a bar across the panel, for two to four short names. `tabs: "side"` (in the picture) is a list down its left edge; the panel is wider by that list.
- The same name in two tabs ("Width" under Building and under Windows) is two controls.
- `panel.addTab({ name, render, note })` adds a tab with content of your own, and a `note` (an element you keep up to date, such as a count) beside its name; the [object list](/apps/app-shell#what-to-know) is one. In an app without other tabs it is one more heading below the sections.

## Width and folding

`panelWidth` is a number of pixels (default 260) or `"auto"`, as wide as the longest label and control need. A person can drag the edge (double-click to go back) and fold the panel with the chevron; both are remembered. `panelTitle` is the name in its top row. An app without controls has no panel, and the view takes the whole width.

On a phone held upright, or in any frame narrower than 600 px and taller than wide, the panel lies [under the view](/interface/tour#on-a-phone-or-a-tablet). It needs no code, only the usual line in the page's `<head>`: `<meta name="viewport" content="width=device-width, initial-scale=1">`.

## On its own

Outside the harnesses, in a page of your own:

```ts
import { ControlPanel, ParamStore } from "tekto";

const store = new ParamStore({
  span: { type: "float", min: 2, max: 12, default: 6, step: 0.1, unit: "m", label: "Span" },
  roof: { type: "select", options: ["flat", "gable"], default: "gable", label: "Roof" },
});
const panel = new ControlPanel({ store });
panel.render([{ key: "span", group: "Size" }, { key: "roof", group: "Form" }]);
document.body.appendChild(panel.el);
store.onChange((key, value) => console.log(key, value));
```

Call `render` again only when the *set* of controls changes. A changed value updates its control by itself, so a slider keeps its place in the hand.
