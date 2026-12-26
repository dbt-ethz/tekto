/**
 * MenuBar — the app's menus (File, Edit, View, and the app's own), drawn from its commands.
 *
 * An app does not build menus: it declares commands (`Commands`), each naming its menu in
 * `group`, and the bar lists them: label on the left, keys on the right, greyed while it
 * cannot run. File, Edit and View come first, the app's own groups after, in the order they
 * were first declared. A menu's items are in declaration order, with a rule wherever the
 * family of the id changes (`file.export.obj` after `file.save`).
 *
 *   app.commands.add({ id: "file.save", label: "Save JSON", keys: "Mod+S", group: "File", run: save });
 *   app.commands.add({ id: "site.addBlock", label: "Add block", group: "Site", run: addBlock });
 */
import { getTheme, type Theme } from "./theme";
import { formatKeys, type CommandInfo, type Commands } from "./Commands";
import { popupMenu, type MenuEntry } from "./menu";
import { isTouch } from "./touch";

/** The menus every app has, in this order, before the app's own. */
const STANDARD = ["File", "Edit", "View"];

/** Options for `menuBar(commands, …)`: the theme its colours come from (default: dark). */
export interface MenuBarOptions {
  theme?: Theme;
  /** Opens the command search: a magnifier at the end of the bar. */
  onSearch?(): void;
}

/** The menu a command belongs to: its `group`, else its id's first part ("edit.undo" → "Edit"). */
function menuOf(c: CommandInfo): string {
  if (c.group) return c.group;
  const head = c.id.includes(".") ? c.id.slice(0, c.id.indexOf(".")) : "tools";
  return head.charAt(0).toUpperCase() + head.slice(1);
}

/** What separates items of a menu: the id up to its last dot ("file.export" for "file.export.obj"). */
const familyOf = (id: string): string => (id.split(".").length > 2 ? id.slice(0, id.lastIndexOf(".")) : "");

/**
 * The menu bar of an app, from its commands. Mount `el` in a title bar; it follows commands
 * added and removed later. `dispose()` unhooks it.
 */
export function menuBar(commands: Commands, opts: MenuBarOptions = {}): { el: HTMLElement; dispose(): void } {
  const t = opts.theme ?? getTheme();
  const el = document.createElement("nav");
  el.dataset.tektoMenubar = "";
  el.setAttribute("aria-label", "Menus");
  el.style.cssText = `display:flex;align-items:center;gap:2px;font:12px ${t.font};user-select:none;`;

  let open: { name: string; close(): void } | null = null;
  let signature = "";

  const close = () => { open?.close(); };

  const show = (name: string, btn: HTMLElement) => {
    close();
    const entries: MenuEntry[] = [];
    let family: string | null = null;
    for (const c of commands.list()) {
      if (menuOf(c) !== name) continue;
      const fam = familyOf(c.id);
      if (family !== null && fam !== family) entries.push("-");
      family = fam;
      entries.push({ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) });
    }
    const r = btn.getBoundingClientRect();
    const menu = popupMenu(entries, { x: r.left, y: r.bottom + 2 }, {
      theme: t, label: name, anchor: btn,
      onClose: () => {
        btn.style.background = "transparent";
        btn.style.color = t.textDim;
        btn.setAttribute("aria-expanded", "false");
        if (open?.name === name) open = null;
      },
      onSide: (d) => {                                // ← → along the bar
        const all = [...el.querySelectorAll<HTMLElement>("[data-menu]")];
        const next = all[(all.indexOf(btn) + d + all.length) % all.length];
        show(next.dataset.menu!, next);
      },
    });
    menu.el.dataset.tektoMenu = name;
    btn.style.background = t.hoverBg;
    btn.style.color = t.accent;
    btn.setAttribute("aria-expanded", "true");
    open = { name, close: menu.close };
  };

  const render = () => {
    const list = commands.list();
    const names: string[] = [];
    for (const c of list) { const m = menuOf(c); if (!names.includes(m)) names.push(m); }
    names.sort((a, b) => {
      const ia = STANDARD.indexOf(a), ib = STANDARD.indexOf(b);
      return (ia < 0 ? STANDARD.length : ia) - (ib < 0 ? STANDARD.length : ib);   // stable: the app's own keep their order
    });
    const sig = names.join("|");
    if (sig === signature) return;        // the items are read when a menu opens
    signature = sig;
    close();
    el.replaceChildren();
    for (const name of names) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = name;
      btn.dataset.menu = name;
      btn.setAttribute("aria-haspopup", "menu");
      btn.setAttribute("aria-expanded", "false");
      btn.style.cssText = `flex:none;padding:${isTouch() ? "8px 9px" : "4px 9px"};border:0;border-radius:4px;background:transparent;color:${t.textDim};font:inherit;cursor:pointer;`;
      btn.addEventListener("click", (e) => { e.stopPropagation(); if (open?.name === name) close(); else show(name, btn); });
      btn.addEventListener("mouseenter", () => { if (open && open.name !== name) show(name, btn); });   // slide along the bar
      el.appendChild(btn);
    }
    if (opts.onSearch) {
      const b = document.createElement("button");
      b.type = "button";
      b.title = `Find a command or a control (${formatKeys("Mod+K")})`;
      b.setAttribute("aria-label", "Find a command");
      b.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 5 5"/></svg>`;
      b.style.cssText = `display:flex;flex:none;align-items:center;padding:${isTouch() ? "9px" : "5px 8px"};border:0;border-radius:4px;background:transparent;color:${t.textDim};cursor:pointer;`;
      b.addEventListener("click", () => opts.onSearch!());
      el.appendChild(b);
    }
  };

  // A sketch re-declares its commands on every run: redraw once per frame, not once per command.
  let pending = 0;
  const off = commands.onChange(() => { if (!pending) pending = requestAnimationFrame(() => { pending = 0; render(); }); });
  render();

  return {
    el,
    dispose() {
      off();
      if (pending) cancelAnimationFrame(pending);
      close();
      el.remove();
    },
  };
}

/**
 * Where a harness mounts its menu bar: its own title bar, or, inside a shell with a bar of
 * its own (the playground), the shell's slot — any element marked `data-tekto-menu-slot`.
 * Null: the app shows no menu bar (its commands still run from their keys).
 */
export function menuSlot(own: HTMLElement | null): HTMLElement | null {
  return own ?? document.querySelector<HTMLElement>("[data-tekto-menu-slot]");
}
