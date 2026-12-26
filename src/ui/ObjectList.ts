/**
 * The object list (an outliner): what is in the model, by name, grouped, with a filter, the same
 * selection as the view, and an eye for each to hide it in the view. Only the rows in sight are
 * drawn, so ten thousand of them scroll like ten.
 *
 * It knows no scene and no document: it is given its rows and what a selection is. `appShell`'s
 * `app.objectList({ selection })` builds it from the scene and puts it in a tab of the panel.
 */
import { getTheme, type Theme } from "./theme";
import { ensureSliderStyle } from "./ControlPanel";
import { isTouch, longPress } from "./touch";

/** One thing in the list. */
export interface ObjectRow {
  /** Its name for the program: a record key (`"walls/k3f9"`). */
  key: string;
  /** Its name for a person. */
  label: string;
  /** The heading it is under. */
  group?: string;
}

/** Options for `new ObjectList(...)`. */
export interface ObjectListOptions {
  /** What there is. Asked on every `refresh()`. */
  rows(): readonly ObjectRow[];
  /** What is selected: a `Selection`, or anything like it. */
  selection: {
    keys(): string[];
    has(key: string): boolean;
    select(keys: Iterable<string>): void;
    onChange(cb: (keys: string[]) => void): () => void;
  };
  /** What is hidden: an eye on each row and heading. Without it there are none. */
  hidden?: { get(): readonly string[]; set(keys: string[]): void; onChange(cb: () => void): () => void };
  /** Makes names editable: F2, or Rename in the menu. */
  rename?(key: string, label: string): void;
  /** A double click: go there. */
  onFrame?(keys: string[]): void;
  /** A right click: the row is selected by then. */
  onMenu?(key: string, at: { x: number; y: number }): void;
  theme?: Theme;
  /** What it says when there is nothing in it. */
  empty?: string;
}

/** A row's height: more for a finger. */
const ROW = isTouch() ? 36 : 24;
const EYE = (open: boolean) => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
  + (open ? `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>`
    : `<path d="M3 9.5c2 2.7 5 4.5 9 4.5s7-1.8 9-4.5M12 14v3.5M6.5 12.8 5 16M17.5 12.8 19 16"/>`) + "</svg>";

type Line = { group: string; keys: string[]; shut: boolean } | { row: ObjectRow; indent: boolean };

/** A list of what is in a model; see the file's head. Mount `el`, call `refresh()` when the rows change. */
export class ObjectList {
  readonly el: HTMLElement;
  private t: Theme;
  private filter: HTMLInputElement;
  private field: HTMLElement;
  private sheet: HTMLElement;
  private rows: readonly ObjectRow[] = [];
  private lines: Line[] = [];
  private shut = new Set<string>();
  private hiddenKeys = new Set<string>();
  private anchor: string | null = null;          // where a Shift+click's range starts
  private cursor: string | null = null;          // the row the keyboard is on
  private renaming: string | null = null;
  private own = false;                           // a selection made here: the list need not scroll to it
  private offs: (() => void)[] = [];
  private scroller: HTMLElement | null = null;
  private frame = 0;

  constructor(private o: ObjectListOptions) {
    const t = this.t = o.theme ?? getTheme();
    ensureSliderStyle(document);
    this.el = document.createElement("div");
    this.el.dataset.tektoObjects = "";
    this.el.style.cssText = `font:11px ${t.font};color:${t.text};user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;`;
    const top = document.createElement("div");
    top.style.cssText = `position:sticky;top:0;z-index:1;padding:8px 10px;background:${t.panelBg};`;
    this.filter = document.createElement("input");
    this.filter.type = "text";
    this.filter.placeholder = "Filter";
    this.filter.setAttribute("aria-label", "Filter the objects");
    this.filter.spellcheck = false;
    this.filter.style.cssText = `box-sizing:border-box;width:100%;height:24px;padding:0 8px;border:1px solid ${t.controlBorder};border-radius:4px;background:${t.fieldBg};color:${t.text};font:inherit;outline:none;`;
    this.filter.addEventListener("input", () => this.layout());
    this.filter.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.filter.value) { this.filter.value = ""; this.layout(); e.preventDefault(); }
      if (e.key === "ArrowDown") { this.field.focus(); this.step(1, false); e.preventDefault(); }
    });
    top.appendChild(this.filter);
    this.field = document.createElement("div");
    this.field.tabIndex = 0;
    this.field.setAttribute("role", "listbox");
    this.field.setAttribute("aria-multiselectable", "true");
    this.field.setAttribute("aria-label", "Objects");
    this.field.style.cssText = "outline:none;padding-bottom:8px;";
    this.sheet = document.createElement("div");
    this.sheet.style.cssText = "position:relative;";
    this.field.appendChild(this.sheet);
    this.el.append(top, this.field);
    this.field.addEventListener("keydown", (e) => this.key(e));
    // A right click, or a finger held still, on a row: the menu about it.
    const menu = (target: EventTarget | null, at: { x: number; y: number }): boolean => {
      const key = target instanceof HTMLInputElement ? undefined : (target as HTMLElement | null)?.closest<HTMLElement>("[data-key]")?.dataset.key;
      if (!key || !this.o.onMenu) return false;
      if (!new Set(this.o.selection.keys()).has(key)) this.press(key, { shiftKey: false, metaKey: false, ctrlKey: false });
      this.o.onMenu(key, at);
      return true;
    };
    this.field.addEventListener("contextmenu", (e) => { if (menu(e.target, { x: e.clientX, y: e.clientY })) e.preventDefault(); });
    this.offs.push(longPress(this.field, (at, target) => menu(target, at)));

    this.offs.push(o.selection.onChange((keys) => {
      if (!this.own && keys.length) this.showKey(keys[keys.length - 1]);
      this.paint();
    }));
    if (o.hidden) this.offs.push(o.hidden.onChange(() => this.paint()));
    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => this.attach());
    sizes?.observe(this.el);
    this.offs.push(() => sizes?.disconnect());
    this.refresh();
  }

  /** Read the rows again. */
  refresh(): void {
    this.rows = this.o.rows();
    this.layout();
  }

  /** Bring a row into sight, opening its heading. */
  showKey(key: string): void {
    const row = this.rows.find((r) => r.key === key);
    if (!row) return;
    if (row.group && this.shut.delete(row.group)) this.layout();
    const i = this.lines.findIndex((l) => "row" in l && l.row.key === key);
    const s = this.scroller;
    if (i < 0 || !s || !this.el.isConnected) return;
    const bar = this.filter.parentElement!.offsetHeight;
    const y = this.sheet.getBoundingClientRect().top - s.getBoundingClientRect().top + i * ROW;
    if (y < bar) s.scrollTop += y - bar - ROW;
    else if (y + ROW > s.clientHeight) s.scrollTop += y + 2 * ROW - s.clientHeight;
  }

  /** Edit a row's name in place. */
  startRename(key: string): void {
    if (!this.o.rename) return;
    this.showKey(key);
    this.renaming = key;
    this.paint();
  }

  dispose(): void {
    for (const off of this.offs) off();
    cancelAnimationFrame(this.frame);
    this.scroller?.removeEventListener("scroll", this.onScroll);
    this.el.remove();
  }

  // ── Inside ──

  private onScroll = () => { if (!this.frame) this.frame = requestAnimationFrame(() => { this.frame = 0; this.paint(); }); };

  /** Find the element it scrolls in, once it is in the page. */
  private attach(): void {
    let s: HTMLElement | null = null;
    for (let e = this.el.parentElement; e && !s; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowY)) s = e;
    if (s !== this.scroller) {
      this.scroller?.removeEventListener("scroll", this.onScroll);
      this.scroller = s;
      s?.addEventListener("scroll", this.onScroll, { passive: true });
    }
    this.paint();
  }

  /** The lines there are now: headings and the rows under the open ones, as the filter leaves them. */
  private layout(): void {
    const words = this.filter.value.toLowerCase().split(/\s+/).filter(Boolean);
    const groups = new Map<string, ObjectRow[]>();
    for (const r of this.rows) {
      const text = `${r.label} ${r.group ?? ""}`.toLowerCase();
      if (words.some((w) => !text.includes(w))) continue;
      const g = r.group ?? "";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g)!.push(r);
    }
    const heads = groups.size > 1 || (groups.size === 1 && !groups.has(""));
    this.lines = [];
    for (const [g, rows] of groups) {
      const shut = !words.length && this.shut.has(g);
      if (heads && g) this.lines.push({ group: g, keys: rows.map((r) => r.key), shut });
      if (!shut) for (const row of rows) this.lines.push({ row, indent: heads && !!g });
    }
    this.sheet.style.height = `${Math.max(this.lines.length, 1) * ROW}px`;
    this.paint();
  }

  private paint(): void {
    const t = this.t, sel = this.o.selection;
    this.hiddenKeys = new Set(this.o.hidden?.get() ?? []);
    let from = 0, to = Math.min(this.lines.length, 60);
    if (this.scroller) {
      const y = this.scroller.getBoundingClientRect().top - this.sheet.getBoundingClientRect().top;
      from = Math.max(0, Math.floor(y / ROW) - 6);
      to = Math.min(this.lines.length, Math.ceil((y + this.scroller.clientHeight) / ROW) + 6);
    }
    const editing = this.sheet.querySelector<HTMLInputElement>("input[data-rename]");
    if (editing && this.renaming) return;                 // its Enter or Escape paints
    this.sheet.replaceChildren();
    if (!this.lines.length) {
      const none = document.createElement("div");
      none.textContent = this.rows.length ? "Nothing found" : this.o.empty ?? "Nothing here yet";
      none.style.cssText = `padding:4px 14px;color:${t.textDim};`;
      this.sheet.appendChild(none);
      return;
    }
    let edit: HTMLInputElement | null = null;
    this.field.removeAttribute("aria-activedescendant");
    for (let i = from; i < to; i++) {
      const l = this.lines[i];
      const el = document.createElement("div");
      el.style.cssText = `position:absolute;top:${i * ROW}px;left:0;right:0;height:${ROW}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:0 6px 0 ${"row" in l && l.indent ? 26 : 10}px;cursor:default;`;
      const name = document.createElement("span");
      name.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
      if ("group" in l) {
        const allHidden = l.keys.every((k) => this.hiddenKeys.has(k));
        el.dataset.group = l.group;
        el.setAttribute("role", "presentation");
        const arrow = document.createElement("button");
        arrow.type = "button";
        arrow.tabIndex = -1;
        arrow.textContent = l.shut ? "▶" : "▼";
        arrow.setAttribute("aria-label", `${l.shut ? "Open" : "Fold"} ${l.group}`);
        arrow.setAttribute("aria-expanded", String(!l.shut));
        arrow.style.cssText = `flex:none;width:14px;padding:0;border:0;background:transparent;color:${t.textDim};font-size:8px;cursor:pointer;`;
        const fold = () => { if (!this.shut.delete(l.group)) this.shut.add(l.group); this.layout(); };
        arrow.addEventListener("click", (e) => { e.stopPropagation(); fold(); });
        name.textContent = l.group;
        name.style.fontWeight = "600";
        const n = document.createElement("span");
        n.textContent = String(l.keys.length);
        n.style.cssText = `flex:none;color:${t.textFaint};`;
        el.append(arrow, name, n);
        el.title = "Click: select all in it";
        el.addEventListener("click", (e) => { this.choose(e.metaKey || e.ctrlKey ? [...sel.keys(), ...l.keys] : l.keys); this.anchor = l.keys[0]; });
        el.addEventListener("dblclick", fold);
        if (this.o.hidden) el.appendChild(this.eye(l.keys, allHidden, l.group));
        el.style.opacity = allHidden ? "0.5" : "1";
      } else {
        const { row } = l, on = sel.has(row.key), hid = this.hiddenKeys.has(row.key);
        el.dataset.key = row.key;
        el.id = `tekto-object-${i}`;
        el.setAttribute("role", "option");
        el.setAttribute("aria-selected", String(on));
        if (row.key === this.cursor) this.field.setAttribute("aria-activedescendant", el.id);
        el.style.background = on ? (t.isDark ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.1)") : "transparent";
        if (on) name.style.color = t.accent;
        if (this.renaming === row.key) {
          edit = document.createElement("input");
          edit.dataset.rename = "";
          edit.value = row.label;
          edit.setAttribute("aria-label", `Rename ${row.label}`);
          edit.style.cssText = `flex:1;min-width:0;height:20px;box-sizing:border-box;padding:0 4px;border:1px solid ${t.accent};border-radius:3px;background:${t.fieldBg};color:${t.accent};font:inherit;outline:none;`;
          this.wireRename(edit, row);
          el.appendChild(edit);
        } else {
          name.textContent = row.label;
          name.title = row.label;
          el.appendChild(name);
        }
        if (this.o.hidden) el.appendChild(this.eye([row.key], hid, row.label));
        if (hid) name.style.opacity = "0.5";
        el.addEventListener("pointerenter", () => { if (!sel.has(row.key)) el.style.background = t.hoverBg; });
        el.addEventListener("pointerleave", () => { if (!sel.has(row.key)) el.style.background = "transparent"; });
        el.addEventListener("click", (e) => { if (!(e.target instanceof HTMLInputElement)) this.press(row.key, e); });
        el.addEventListener("dblclick", (e) => { if (!(e.target instanceof HTMLInputElement)) this.o.onFrame?.([row.key]); });
      }
      this.sheet.appendChild(el);
    }
    if (edit) { edit.focus({ preventScroll: true }); edit.select(); }
  }

  private eye(keys: string[], hid: boolean, name: string): HTMLElement {
    const b = document.createElement("button");
    b.type = "button";
    b.tabIndex = -1;
    b.innerHTML = EYE(!hid);
    b.title = hid ? "Show" : "Hide";
    b.setAttribute("aria-label", `${hid ? "Show" : "Hide"} ${name}`);
    b.style.cssText = `flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:20px;padding:0;border:0;background:transparent;color:${hid ? this.t.textDim : this.t.textFaint};cursor:pointer;`;
    b.addEventListener("dblclick", (e) => e.stopPropagation());
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      // the eye of a selected row is the eye of the whole selection
      const sel = this.o.selection, all = keys.length === 1 && sel.has(keys[0]) ? sel.keys() : keys;
      const now = new Set(this.hiddenKeys);
      for (const k of all) if (hid) now.delete(k); else now.add(k);
      this.o.hidden!.set([...now]);
    });
    return b;
  }

  private wireRename(input: HTMLInputElement, row: ObjectRow): void {
    let done = false;
    const end = (keep: boolean, back: boolean) => {
      if (done) return;
      done = true;
      const label = input.value.trim();
      this.renaming = null;
      input.remove();
      if (keep && label && label !== row.label) this.o.rename!(row.key, label);
      this.refresh();
      if (back) this.field.focus({ preventScroll: true });
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter" && !e.isComposing) end(true, true);
      else if (e.key === "Escape") end(false, true);
    });
    input.addEventListener("blur", () => end(true, false));
  }

  private choose(keys: Iterable<string>): void {
    this.own = true;
    try { this.o.selection.select(keys); } finally { this.own = false; }
  }

  private keysShown(): string[] { return this.lines.flatMap((l) => ("row" in l ? [l.row.key] : [])); }

  /** A click on a row: it alone; ⌘/Ctrl adds or takes it away; Shift takes all from the last one to here. */
  private press(key: string, e: { shiftKey: boolean; metaKey: boolean; ctrlKey: boolean }): void {
    this.field.focus({ preventScroll: true });
    this.cursor = key;
    const sel = this.o.selection, keys = this.keysShown();
    if (e.shiftKey && this.anchor && keys.includes(this.anchor)) {
      const [a, b] = [keys.indexOf(this.anchor), keys.indexOf(key)].sort((x, y) => x - y);
      this.choose(keys.slice(a, b + 1));
      return;
    }
    this.anchor = key;
    if (e.metaKey || e.ctrlKey) this.choose(sel.has(key) ? sel.keys().filter((k) => k !== key) : [...sel.keys(), key]);
    else this.choose([key]);
    this.paint();
  }

  private step(d: number, extend: boolean): void {
    const keys = this.keysShown();
    if (!keys.length) return;
    const at = this.cursor && keys.includes(this.cursor) ? keys.indexOf(this.cursor) : d > 0 ? -1 : keys.length;
    const key = keys[Math.max(0, Math.min(keys.length - 1, at + d))];
    this.press(key, { shiftKey: extend, metaKey: false, ctrlKey: false });
    this.showKey(key);
    this.paint();
  }

  private key(e: KeyboardEvent): void {
    if (e.target !== this.field) return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") this.step(e.key === "ArrowDown" ? 1 : -1, e.shiftKey);
    else if (e.key === "Home" || e.key === "End") this.step(e.key === "Home" ? -Infinity : Infinity, e.shiftKey);
    else if (e.key === "Enter") this.o.onFrame?.(this.o.selection.keys());
    else if (e.key === "F2" && this.cursor) this.startRename(this.cursor);
    else if (e.key.toLowerCase() === "a" && mod) this.choose(this.keysShown());
    else if (e.key === "Escape") this.choose([]);
    else return;                                 // Delete and the rest are the app's
    e.preventDefault();
  }
}
