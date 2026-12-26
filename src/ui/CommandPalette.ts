/**
 * The command search: ⌘K / Ctrl+K, type a few letters, Enter. It finds the app's commands (the
 * menus' items), its buttons, and its controls: "pitch" goes to the Roof pitch slider, in
 * whatever tab or section it is.
 */
import { getTheme, type Theme } from "./theme";
import { formatKeys, type Commands } from "./Commands";

/** Something to find beside the commands. */
export interface PaletteItem {
  label: string;
  /** Where it is, shown behind the name: a menu, a panel section. */
  group?: string;
  run(): unknown;
}

/** Options for `commandPalette(commands, …)`. */
export interface CommandPaletteOptions {
  theme?: Theme;
  /** Opens it (default `"Mod+K"`), unless a command of the app has these keys; `null`: only `open()` does. */
  keys?: string | null;
  /** Keys are heard here (default: the window). */
  target?: EventTarget;
  /** More to find: asked each time it opens. */
  more?(): PaletteItem[];
}

/** How well `query` matches `text` (higher is better), or 0: every word must be in it. */
export function matchScore(query: string, label: string, group = ""): number {
  const l = label.toLowerCase(), all = `${l} ${group.toLowerCase()}`;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return 1;
  let score = 0;
  for (const w of words) {
    if (l.startsWith(w)) score += 8;
    else if (l.split(/[^\p{L}\p{N}]+/u).some((p) => p.startsWith(w))) score += 6;
    else if (l.includes(w)) score += 4;
    else if (all.includes(w)) score += 2;
    else {
      // letters in order, each beginning a word: "tb" finds "Toggle background"
      const initials = l.split(/[^\p{L}\p{N}]+/u).map((p) => p[0] ?? "").join("");
      if (w.length < 2 || !initials.includes(w)) return 0;
      score += 3;
    }
  }
  return score + 1 / (1 + l.length);             // of two equals, the shorter
}

const LIMIT = 60;

/** The command search of an app. `open()` shows it, `dispose()` unhooks its keys. */
export function commandPalette(commands: Commands, opts: CommandPaletteOptions = {}): { open(): void; close(): void; readonly isOpen: boolean; dispose(): void } {
  const t = opts.theme ?? getTheme();
  const keys = opts.keys === undefined ? "Mod+K" : opts.keys;
  type Row = PaletteItem & { id?: string; keys?: string; enabled: boolean };
  let shown: { el: HTMLElement; close(): void } | null = null;
  const recent: string[] = [];                   // what was run last comes first, while nothing is typed

  const open = () => {
    if (shown) return;
    const before = document.activeElement as HTMLElement | null;
    const listed = commands.list();
    // a panel's button for something that is a command too: once is enough, with its keys
    const more = (opts.more?.() ?? []).filter((m) => !listed.some((c) => c.label === m.label));
    const all: Row[] = [
      ...listed.map((c): Row => ({ id: c.id, label: c.label, group: c.group, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) })),
      ...more.map((m): Row => ({ ...m, enabled: true })),
    ];

    const veil = document.createElement("div");
    veil.dataset.tektoPalette = "";
    veil.style.cssText = `position:fixed;inset:0;z-index:100001;display:flex;justify-content:center;align-items:flex-start;padding:min(14vh,120px) 12px 12px;
      box-sizing:border-box;background:rgba(0,0,0,${t.isDark ? ".35" : ".12"});font:13px ${t.font};color:${t.text};`;
    const box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Find a command");
    box.style.cssText = `width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;background:${t.popupBg};
      border:1px solid ${t.controlBorder};border-radius:8px;box-shadow:0 12px 40px rgba(0,0,0,${t.isDark ? ".55" : ".2"});`;
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Find a command or a control";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-label", "Find a command or a control");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", "tekto-palette-list");
    input.style.cssText = `flex:none;box-sizing:border-box;width:100%;padding:12px 14px;border:0;border-bottom:1px solid ${t.border};outline:none;
      background:transparent;color:${t.accent};font:14px ${t.font};`;
    const list = document.createElement("div");
    list.id = "tekto-palette-list";
    list.setAttribute("role", "listbox");
    list.style.cssText = "overflow-y:auto;max-height:min(420px,56vh);padding:4px;";
    box.append(input, list);
    veil.appendChild(box);

    let rows: { row: Row; el: HTMLElement }[] = [], active = 0;
    const light = (i: number, scroll = true) => {
      if (rows[active]) { rows[active].el.style.background = "transparent"; rows[active].el.setAttribute("aria-selected", "false"); }
      active = i;
      const r = rows[i];
      if (!r) { input.removeAttribute("aria-activedescendant"); return; }
      r.el.style.background = t.hoverBg;
      r.el.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", r.el.id);
      if (scroll) r.el.scrollIntoView({ block: "nearest" });
    };
    const run = (r: Row) => {
      if (!r.enabled) return;
      const name = r.id ?? `${r.group}/${r.label}`;
      if (recent.includes(name)) recent.splice(recent.indexOf(name), 1);
      recent.unshift(name);
      close();
      try { void Promise.resolve(r.run()).catch((e) => console.error(`${r.label}:`, e)); } catch (e) { console.error(`${r.label}:`, e); }
    };
    const fill = () => {
      const q = input.value.trim();
      const rank = (r: Row) => { const i = recent.indexOf(r.id ?? `${r.group}/${r.label}`); return i < 0 ? Infinity : i; };
      const found = q
        ? all.map((r) => ({ r, s: matchScore(q, r.label, r.group) - (r.enabled ? 0 : 0.5) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.r)
        : [...all].sort((a, b) => (rank(a) === rank(b) ? 0 : rank(a) - rank(b)));
      list.replaceChildren();
      rows = [];
      for (const r of found.slice(0, LIMIT)) {
        const el = document.createElement("div");
        const i = rows.length;
        el.id = `tekto-palette-${i}`;
        el.setAttribute("role", "option");
        el.setAttribute("aria-selected", "false");
        if (!r.enabled) el.setAttribute("aria-disabled", "true");
        if (r.id) el.dataset.command = r.id;
        el.style.cssText = `display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:5px;cursor:${r.enabled ? "pointer" : "default"};opacity:${r.enabled ? 1 : 0.5};`;
        const label = document.createElement("span");
        label.textContent = r.label;
        label.style.cssText = "min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
        const where = document.createElement("span");
        where.textContent = r.group ?? "";
        where.style.cssText = `flex:1;color:${t.textFaint};font-size:11px;white-space:nowrap;`;
        el.append(label, where);
        if (r.keys) {
          const k = document.createElement("span");
          k.textContent = formatKeys(r.keys);
          k.style.cssText = `color:${t.textFaint};font-size:11px;`;
          el.appendChild(k);
        }
        // moved, not entered: the list sliding under a still pointer must not take the choice
        el.addEventListener("pointermove", () => { if (active !== i) light(i, false); });
        el.addEventListener("click", () => run(r));
        rows.push({ row: r, el });
        list.appendChild(el);
      }
      if (!rows.length) {
        const none = document.createElement("div");
        none.textContent = "Nothing found";
        none.style.cssText = `padding:10px;color:${t.textDim};`;
        list.appendChild(none);
      }
      light(0);
    };

    const close = () => {
      if (!shown) return;
      shown = null;
      veil.remove();
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
    input.addEventListener("input", fill);
    veil.addEventListener("pointerdown", (e) => { if (e.target === veil) close(); });
    veil.addEventListener("keydown", (e) => {
      e.stopPropagation();                       // the app's own keys rest
      const n = rows.length;
      if (e.key === "Escape" || e.key === "Tab" || (keys && commands.pressed(keys, e))) close();
      else if (e.key === "ArrowDown") light(n ? (active + 1) % n : 0);
      else if (e.key === "ArrowUp") light(n ? (active + n - 1) % n : 0);
      else if (e.key === "Enter" && !e.isComposing) { if (rows[active]) run(rows[active].row); }
      else return;
      e.preventDefault();
    });
    document.body.appendChild(veil);
    shown = { el: veil, close };
    fill();
    input.focus();
  };

  const target = opts.target ?? window;
  const onKey = (ev: Event) => {
    const e = ev as KeyboardEvent;
    if (!keys || e.defaultPrevented || !commands.pressed(keys, e) || commands.match(e)) return;
    e.preventDefault();
    open();
  };
  target.addEventListener("keydown", onKey);
  return {
    open,
    close: () => shown?.close(),
    get isOpen() { return !!shown; },
    dispose() { target.removeEventListener("keydown", onKey); shown?.close(); },
  };
}
