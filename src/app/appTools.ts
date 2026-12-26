/**
 * What every tekto app has around its commands: the menu bar, the command search (⌘K), a message
 * when a command fails, and over a 3D view the menu of a right click. `sketch`, `sketch2d` and
 * `appShell` each set it up once.
 */
import type { Scene, SceneObject } from "../scene/Scene";
import type { Vec3 } from "../kernel/math/vectors";
import type { ThreeRenderer } from "../viewer/three/ThreeRenderer";
import type { Command, Commands } from "../ui/Commands";
import type { ControlPanel } from "../ui/ControlPanel";
import type { Theme } from "../ui/theme";
import { menuBar } from "../ui/MenuBar";
import { commandPalette } from "../ui/CommandPalette";
import { popupMenu, type MenuEntry } from "../ui/menu";
import { message } from "../ui/messages";

/** What was right-clicked in a 3D view. */
export interface ContextHit {
  /** The scene id of the object. */
  id: string;
  object: SceneObject;
  /** The document record it shows, if any. */
  key?: string;
  /** Where on it; not known when it was clicked in the object list. */
  point?: Vec3;
}

/** A line of the menu a right click opens: an item, `"-"` for a rule, or the id of a command (`"edit.delete"`), which brings its name, keys and whether it can run. */
export type ContextMenuEntry = MenuEntry | string;

/** The app's own lines for a right click: on an object, or on nothing (null). */
export type ContextMenuBuilder = (hit: ContextHit | null) => readonly ContextMenuEntry[] | null | undefined | void;

const reason = (e: unknown): string => (e instanceof Error ? e.message : String(e));

export interface AppTools {
  /** The app's lines, above the view's own. */
  setContextMenu(build: ContextMenuBuilder | null): void;
  /** Open the right-click menu for an object, as the object list does. `extra` lines come after the app's. */
  openMenu(id: string, at: { x: number; y: number }, extra?: MenuEntry[]): void;
  dispose(): void;
}

export function appTools(o: {
  commands: Commands;
  panel: () => ControlPanel | null;
  theme: Theme;
  /** Where the menu bar goes; null: none. */
  menuHost: HTMLElement | null;
  /** Where the search's keys are heard; null: nowhere. */
  keys: EventTarget | null;
  /** The 3D view whose right click opens a menu. */
  view?: { renderer: ThreeRenderer; scene: Scene };
}): AppTools {
  const { commands, theme } = o;
  const palette = commandPalette(commands, { theme, keys: o.keys ? "Mod+K" : null, target: o.keys ?? undefined, more: () => o.panel()?.find() ?? [] });
  const bar = o.menuHost ? menuBar(commands, { theme, onSearch: () => palette.open() }) : null;
  if (bar) o.menuHost!.appendChild(bar.el);
  const offError = commands.onError((c, err) => { message(`${c.label.replace(/…$/, "")}: ${reason(err)}`, { kind: "error", theme }); });

  let build: ContextMenuBuilder | null = null;
  let menu: { close(): void } | null = null;
  const openMenu = (id: string | null, at: { x: number; y: number }, point?: Vec3, extra: MenuEntry[] = []) => {
    const { renderer, scene } = o.view!;
    const object = id ? scene.get(id) : undefined;
    const hit: ContextHit | null = object ? { id: object.id, object, ...(point ? { point } : {}), ...(object.key ? { key: object.key } : {}) } : null;
    const entry = (e: ContextMenuEntry): MenuEntry[] => {
      if (typeof e !== "string" || e === "-") return [e as MenuEntry];
      const c = commands.list().find((x) => x.id === e);
      if (!c) throw new Error(`contextMenu: there is no command "${e}"`);
      return [{ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) }];
    };
    const own = (build?.(hit) ?? []).flatMap(entry);
    menu = popupMenu([...own, ...extra, "-", ...viewEntries(renderer, scene, hit), "-",
      { label: "Find a command…", keys: "Mod+K", run: () => palette.open() }], at, {
      theme, label: "View",
      onError: (item, err) => { console.error(`${item.label}:`, err); message(`${item.label}: ${reason(err)}`, { kind: "error", theme }); },
    });
  };
  // Once the app's own answer to the click is in: it may select what was clicked first.
  const offMenu = o.view?.renderer.onContextMenu((id, at) => {
    queueMicrotask(() => openMenu(id, at, id ? o.view!.renderer.hitAt(at.x, at.y)?.point : undefined));
  });

  return {
    setContextMenu(b) { build = b; },
    openMenu: (id, at, extra) => { if (o.view) openMenu(id, at, undefined, extra); },
    dispose() {
      offMenu?.();
      offError();
      menu?.close();
      palette.dispose();
      bar?.dispose();
    },
  };
}

/** The records (or objects) an action on `hit` means: the selection if it is part of it, else it alone; `names` with what is described as their parts. */
function meant(renderer: ThreeRenderer, scene: Scene, hit: ContextHit | null): { names: string[]; ids: string[] } {
  const lit = renderer.highlighted;
  const nameOf = (id: string) => scene.get(id)?.key ?? id;
  const name = hit && (hit.key ?? hit.id);
  const names = new Set(!name || lit.some((id) => nameOf(id) === name) ? lit.map(nameOf) : [name]);
  const ids = scene.all().filter((x) => names.has(x.key ?? x.id)).map((x) => x.id);
  const parts = scene.all().flatMap((x) => (x.key && scene.parentsOf(x.key).some((k) => names.has(k)) ? [x.key] : []));
  return { names: [...new Set([...names, ...parts])], ids };
}

const only = (renderer: ThreeRenderer, scene: Scene, names: readonly string[]) => {
  const keep = new Set(names);
  renderer.setHidden(new Set(scene.all().map((x) => x.key ?? x.id).filter((n) => !keep.has(n))));
};

/** What a right click offers in any 3D view. */
function viewEntries(renderer: ThreeRenderer, scene: Scene, hit: ContextHit | null): MenuEntry[] {
  const showAll: MenuEntry[] = renderer.hidden.length ? [{ label: "Show all", run: () => renderer.setHidden([]) }] : [];
  if (!hit) {
    return [
      { label: "Frame all", run: () => renderer.fitAll() }, ...showAll, "-",
      { label: "Plan (top)", run: () => renderer.setView("top", { animate: true }) },
      { label: "Iso", run: () => renderer.setView("iso", { animate: true }) },
    ];
  }
  const { names, ids } = meant(renderer, scene, hit);
  return [
    { label: "Frame", run: () => renderer.fitTo(ids) },
    // An object without a record is made anew by the next run: hiding it would not hold.
    ...(hit.key ? [
      { label: "Hide", run: () => renderer.setHidden([...renderer.hidden, ...names]) },
      { label: "Show only this", run: () => only(renderer, scene, names) },
    ] : []),
    ...showAll,
  ];
}

/** Hiding in the view as commands, for an app whose objects show records: in the View menu, the search, and for agents. */
export function hideCommands(renderer: ThreeRenderer, scene: Scene): Command[] {
  const some = () => renderer.highlighted.length > 0;
  return [
    { id: "view.hideSelected", label: "Hide selected", group: "View", enabled: some, run: () => renderer.setHidden([...renderer.hidden, ...meant(renderer, scene, null).names]) },
    { id: "view.showOnlySelected", label: "Show only selected", group: "View", enabled: some, run: () => only(renderer, scene, meant(renderer, scene, null).names) },
    { id: "view.showAll", label: "Show all", group: "View", enabled: () => renderer.hidden.length > 0, run: () => renderer.setHidden([]) },
  ];
}
