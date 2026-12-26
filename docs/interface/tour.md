# A tekto app

Every tekto app has the same parts in the same places, whether Claude wrote it this morning or it ships in the playground. Learn them once and every app reads the same. Open the app below next to this page and find each part.

<Live page="framed-floor" label="Framed Floor" />

![The Framed Floor app with its parts numbered](/shots/ui-tour.webp)

1. **Page chooser** (playground only): switch between the playground's apps.
2. **The menus**: what the app can do. File opens, saves and exports; Edit undoes; View has the plan and the elevations.
3. **Find a command**, also with **⌘K** (Ctrl+K): type a few letters of anything in the menus or the panel. See [Finding things](/interface/editing#finding-things).
4. **A section of the panel**. Click its title to fold it away. In a long panel one section is open at a time.
5. **A slider**: drag it, and the model rebuilds while you drag. For an exact value, click the number beside it and type: `2.735`, or a sum such as `3*0.625`. See [Numbers](/interface/editing#numbers).
6. **A choice**: here the stair's shape.
7. **A switch**: here the sheathing and ceiling, on or off.
8. **The view's tools**: render style, light, sun, sky, section, overlays and snapshot. See [Looking at the model](/interface/view#the-shading-bar).
9. **✎ Markup**: draw on the view to tell Claude, or a colleague, what to change. See [Telling Claude what to change](/interface/editing#markup-draw-what-to-change).
10. **The model**. Drag to turn it, scroll to zoom; click a part to select it (in apps that edit). A right click opens a menu for what is under the pointer.
11. **A callout**: a label with a leader to the parts it names, here one per kind of member.
12. **The axes**: click one to look along it; under them, perspective or orthographic.
13. **Zoom** in, out, and frame everything.
14. **The status line**: what the app reports (here the members and the risers). Its button folds it to an ⓘ.

## Where things are

- **Left**: what you can change. Every control is a parameter of the model, named in the units it uses.
- **Top**: the menus: what the app can do.
- **Across the view and in its corner**: how you look at the model. Nothing there changes it.
- **Bottom**: what the app tells you (status line), and in apps that record their steps, the [steps panel](/interface/editing#the-steps-panel).

## On a phone or a tablet

![An app on a phone: the view above, the panel as a sheet under it](/shots/ui-phone.webp){width=300}

A tablet shows an app as a computer does, with larger controls. On a **phone held upright** the panel is a sheet under the view: drag its top row to make it higher or lower, tap the row to fold it away. Turn the phone, and the panel is beside the view again. **Hold a finger** on a part for the menu a right click opens. The tools across the top scroll sideways.

An app shows only what it uses: an app without editing has no selection, one without steps no steps panel, a 2D app no axes.

To build one, see [The parts of an app](/apps/parts).

::: tip Playground
Every app in the [playground](/interface/playground) is built this way. Run `npm run playground` and open `?page=framed-floor` for the app above.
:::
