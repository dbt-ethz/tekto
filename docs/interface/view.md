# Looking at the model

Turning, zooming, cutting and lighting change how you see the model, never the model itself.

## Moving around

| | Mouse or trackpad | Touch screen |
|---|---|---|
| Turn (orbit) | drag (left button) | drag with one finger |
| Move along (pan) | right-drag (two-finger click on a trackpad) | drag with two fingers |
| Zoom | scroll (two fingers on a trackpad), or middle-drag | pinch |
| Frame the selection, or everything | the frame button under the axes | the same |
| The menu for a part | right click | hold a finger on it |

The view glides to a stop after a drag. Under the axes are buttons to zoom in, zoom out and frame. A flat view, which does not turn, has a **hand** there too: switched on, a drag moves the view.

A **drawing** (a plan or a section laid over the model) moves the same way: drag, scroll or pinch, the same three buttons, and a double-click fits it to the window.

## The orbit gizmo

![The orbit gizmo in the corner of a view](/shots/ui-gizmo.webp)

The axes in the corner are the model's own: X red, Y green, Z blue.

- **Click an axis** to look along it: the top view, a front or a side view.
- **Drag on the gizmo** to turn the view, as on the model.
- **Double-click** to snap to the axis the view is nearest.
- **Persp / Ortho** under it switches perspective and orthographic. An elevation or a plan is the orthographic one.

![The house from above, orthographic, cut at 1.2 m: a plan](/shots/ui-plan-view.webp)

Top view, orthographic, and a cut a little above the floor is a plan.

## The tools across the top {#the-shading-bar}

![The tools across the top of the view, numbered](/shots/ui-shading-bar.webp)

1. **Solid**: shaded surfaces.
2. **Wireframe**: every edge of every face.
3. **Hidden line**: dark lines on paper, edges behind surfaces left out, as a drawing. Click it again for the inverse, light lines on dark.
4. **Ghost**: see-through, to see what is inside.
5. **Flat lighting**: quick, no shadows. For working.
6. **Studio lighting**: soft shadows, for looking.
7. **Ambient occlusion**: darker where surfaces meet (Solid, perspective).
8. **Sun**: morning, noon or sunset, or **Date** for a place, a day and an hour; Studio's light follows it.
9. **Sky**: a sky to light the model and stand behind it.
10. **Section**: cut the model (below).
11. **Overlays**: grid, axes, wireframe, labels, notes on or off.
12. **Snapshot**: save the view as a PNG.

At the end of the strip is [✎ Markup](/interface/editing#markup-draw-what-to-change). An app shows only the tools it has a use for, and some have them in a small bar in a corner of the view instead.

## Sections

![A plan section through the house, with its level buttons](/shots/ui-section.webp)

The section button opens the cut:

- **Off**, **Plan** (a horizontal cut), **X** or **Y**: which way to cut.
- **⇅** keeps the other side.
- The **slider** moves the cut through the model, in metres in a building app.
- In a building, a button per storey ("Ground floor", "Upper floor") cuts 1.2 m above that floor: a plan of it.

## The status line

The line at the bottom of the view is what the app reports: counts, areas, issues found. Its button folds it to an ⓘ (hover it to read the line), and the app remembers that the next time.
