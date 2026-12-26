# Selecting, editing, telling Claude

In apps that edit a model (built with `appShell` and a [`Doc`](/buildings/doc)), you select parts, change them, undo, and leave notes on the model for Claude or a colleague.

## Selecting

![Two blocks selected in the Site Editor](/shots/ui-selection.webp)

- **Click** a part: it is selected, and lit up wherever it is drawn: in 3D, in a [drawing](/drawings/sheet-canvas), in a list.
- **Shift-, ⌘- or Ctrl-click** adds a part to the selection, or takes it out.
- **Click empty space** to clear the selection.

What is selected is a *record* (a wall, a block, a stair), not a triangle: select a wall and its framing, its sheathing and its windows light up with it.

## Moving and changing

![A move handle on a selected object](/shots/ui-gizmo.webp)

Some apps put handles on what is selected: drag an arrow to move along it, a square to move in a plane, a ring to turn. The controls on the left change what is selected; the status line says what the change did.

**Keys belong to the app**: each app says what its keys do, so they never clash with a browser's. The Site Editor and the House use the usual ones:

| Key | |
|---|---|
| ⌘Z / Ctrl+Z | Undo |
| ⇧⌘Z, ⌘Y | Redo |
| ⌘D | Duplicate (Site Editor) |
| Delete, Backspace | Delete (Site Editor) |
| Arrow keys | Move the selection (Site Editor) |

Every edit is one undo step, whoever made it: you, a script, or Claude.

## Finding things

**⌘K** (Ctrl+K), or the magnifier in the menu bar, opens a search over everything the app can do. Type a few letters and press **Enter**: a command runs, a button is pressed, and a control ("pitch") is brought into view, ready to type in.

A **right click** on the view opens a menu for what is under the pointer: the app's own commands, then **Frame**, **Hide** and **Show only this**. **Show all** brings back what is hidden. Hiding changes only what you see, not the model. (Dragging with the right button still moves the view.)

## The object list

![The object list in the panel, and the block selected in it lit in the view](/shots/ui-objects.webp)

Apps with many parts have a heading **Objects** in the panel: every part by name, under its layer. A building is a tree: storey, walls, a wall, its windows.

![A house as a tree: storeys, walls, and the parts of a wall](/shots/ui-objects-tree.webp)

- **Click** a name to select the part, and select a part in the view to find its name. **Shift** takes a range, **⌘** (Ctrl) one more.
- **Click a heading** (a storey, "Walls") to select all that is in it.
- **▶** opens a row and shows its parts; with **Alt**, everything in it.
- **Double-click** a part to bring it into view.
- The **eye** hides a part, or a heading with everything in it. Switched on again, it gives back what you had: a wall you hid before stays hidden.
- Type in **Filter** to shorten the list: `ground wall` finds the walls of the ground floor.
- **↑ ↓** move through it, **← →** fold and open, **F2** renames where the app allows it, and a **right click** opens the same menu as in the view.

## Numbers

Every number in the panel can be typed: click the value beside a slider, or a number field, and write

- a number, with a point or a comma: `2.735`, `2,735`
- a sum: `3*0.625`, `(4 + 1.2) / 2`
- in a field with a unit, a length in another one: `275 cm`, `2 m + 35 mm`

**Enter** takes it, **Escape** goes back to what it was. A red frame means it is no number; nothing changes until it is. **↑** and **↓** step the value, ten times as far with **Shift**, a tenth with **Alt**. A number field also has arrows to press, and can be dragged sideways.

## Markup: draw what to change

![Two marks on the house, each with its instruction](/shots/ui-markup.webp)

**✎ Markup** turns the view into a sheet to draw on. A bar at the top says what to do next.

1. **Drag** around what you mean: a window, a roof edge. Each mark gets a number.
2. **Type** what to change in the box beside the mark, and press Enter. **Shift**-drag adds strokes to the last mark. Something no single mark shows goes in the bar's box for a general instruction.
3. **Save for Claude** (⌘S) keeps the view with the marks and a file that says, for each mark, which parts it touches. In the House, **Pin notes to the model** keeps the marks with the model as notes.
4. **Undo mark** (⌘Z) takes back the last mark, **Clear marks** all of them. **Done** closes Markup; marks that were not saved or pinned are dropped.

A mark is not a picture of a circle: tekto works out which records it encloses (`walls/s`, `openings/ew1`) and where in space it lies, so Claude reads exactly what you pointed at.

## Notes

A note stays with the model: saved with it, undone like an edit, seen by everyone on a [shared model](/collaboration/shared-editing). It shows as a numbered pin. Click a pin to read the note and its replies, **Go to view** to see it from where it was drawn, **Reopen** a note marked done.

Open notes are Claude's to-do list: it reads them, makes the change, and answers on the note. See [Markup and notes](/collaboration/notes) and [the MCP server](/claude/mcp).

## The steps panel

In apps that record their steps, **Steps** at the bottom of the view opens the program as a graph of what it did, left to right. Click a step: its inputs, output and time, and the geometry it made lights up in the view. Write a note on a step for Claude, and **Save for agent**. See [Steps](/claude/steps).

## The drawing view

A [drawing](/drawings/sheet-canvas) over the view works like a sheet of paper: **scroll** zooms about the pointer, **drag** pans, **double-click** fits the drawing, **click** selects the part a line belongs to, the same selection as in 3D.
