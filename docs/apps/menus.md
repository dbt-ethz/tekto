# Menus and commands

<Live page="site-editor" label="Site Editor" />

A **command** is one thing the app can do: a name, a key, and what runs. Declare it once, and it is in the menu bar, on its key, in the search, on the right-click menu if you ask for it, and there for Claude to run.

```ts
app.commands.add([
  { id: "file.save",   label: "Save JSON", group: "File", keys: "Mod+S", run: save },
  { id: "edit.delete", label: "Delete",    group: "Edit", keys: ["Delete", "Backspace"],
    run: remove, enabled: () => selection.size > 0 },
]);
```

In a sketch: `lab.command({ … })`.

- **`group`** is the menu. File, Edit and View come first, then your own in the order you declare them (`group: "Site"`).
- **`keys`**: `Mod` is ⌘ on a Mac and Ctrl elsewhere. A key typed into a field stays in the field.
- **`enabled`**: while it says no, the line is grey and the key does nothing.
- **`id`**: `area.action`. A third part makes a family, set apart by a line in the menu: `file.export.svg`, `file.export.dxf`.

**There from the start:** Edit has Undo and Redo of the parameters (⌘Z, ⇧⌘Z), and View the plan, the elevations, the projection, Hide and Show all. An app with a [`Doc`](/buildings/doc) declares its own `edit.undo`, which replaces the first.

## Search

![The command search with a few letters typed](/shots/ui-search.webp)

**⌘K** (Ctrl+K), or the magnifier in the menu bar, finds every command, button and control. It needs no code. A label that says what a thing is ("Roof pitch", not "Angle 2") is what makes it easy to find.

## The right-click menu

![The menu on a right click on a block](/shots/ui-context-menu.webp)

A right click on the view opens the view's own lines: Frame, Hide, Show only this, Show all. Put your own above them, by what is under the pointer:

```ts
app.contextMenu((hit) => hit?.key ? ["edit.duplicate", "edit.delete"] : ["edit.add"]);
```

A string is a command's id and brings its name, its key and whether it can run. `{ label, run }` is a line of its own. In a sketch: `lab.contextMenu`. `contextMenu: false` switches the menu off.

## Messages and questions

```ts
app.message("Block deleted", { action: { label: "Undo", run: () => doc.undo() } });

if (await confirmDialog({ title: "Replace the site?", ok: "Replace", danger: true })) load(file);
const name = await promptDialog({ title: "Name the view" });
```

- **`message`** shows a line at the bottom for a few seconds. With a way back it beats asking first.
- **`confirmDialog`** is for what cannot be undone, **`promptDialog`** for a name.
- A command that fails says so by itself.

They take the place of the browser's `alert`, `confirm` and `prompt`, which stop the page and look foreign in it.

## On their own

`menuBar(commands)`, `commandPalette(commands)` and `popupMenu({ … })` work in a page without a harness; each gives you the element or opens where you say. A selection list by name is `new ObjectList({ rows, selection })`.
