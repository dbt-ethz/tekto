/**
 * The object list (an outliner): what is in the model, by name, as a tree (building › storey ›
 * wall › window) or under headings, with a filter, the same selection as the view, and an eye for
 * each to hide it in the view. Only the rows in sight are drawn, so ten thousand of them scroll
 * like ten.
 *
 * It knows no scene and no document: it is given its rows and what a selection is. `appShell`'s
 * `app.objectList({ selection })` builds it from the scene and puts it in a tab of the panel.
 */
import { getTheme, type Theme } from "./theme";
import { ensureSliderStyle } from "./ControlPanel";
import { isTouch, longPress } from "./touch";
import { objectLines, objectTree, type ObjectLine, type ObjectNode } from "./objectTree";

/** One thing in the list. */
export interface ObjectRow {
  /** Its name for the program: a record key (`"walls/k3f9"`). */
  key: string;
  /** Its name for a person. */
  label: string;
  /** The key of the row it is under: a window's wall, a wall's storey. */
  parent?: string;
  /** The heading it is under, among the rows of the same parent. */
  group?: string;
  /** Nothing itself, only what is under it (a storey): a click selects that, and empty it is not shown. */
  heading?: boolean;
  /** A colour, shown as a small square before the name. */
  swatch?: string;
  /** A few words at the end of the row: its material, the product chosen for it. */
  note?: string;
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
  /** What is hidden: an eye on each row. It takes what is under the row with it, and gives that back as it was. Without this there are none. */
  hidden?: { get(): readonly string[]; set(keys: string[]): void; onChange(cb: () => void): () => void };
  /** Makes names editable: F2, or Rename in the menu. */
  rename?(key: string, label: string): void;
  /** A double click: go there. */
  onFrame?(keys: string[]): void;
  /** A right click: the row is selected by then. On a heading, all under it is, and `key` is the first. */
  onMenu?(key: string, at: { x: number; y: number }, heading: boolean): void;
  theme?: Theme;
  /** What it says when there is nothing in it. */
  empty?: string;
}

/** A row's height: more for a finger. */
const ROW = isTouch() ? 36 : 24;
const EYE = (open: boolean) => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
  + (open ? `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>`
    : `<path d="M3 9.5c2 2.7 5 4.5 9 4.5s7-1.8 9-4.5M12 14v3.5M6.5 12.8 5 16M17.5 12.8 19 16"/>`) + "</svg>";

type Mods = { shiftKey: boolean; metaKey: boolean; ctrlKey: boolean };
const PLAIN: Mods = { shiftKey: false, metaKey: false, ctrlKey: false };

/** A list of what is in a model; see the file's head. Mount `el`, call `refresh()` when the rows change. */
export class ObjectList {
  readonly el: HTMLElement;
  private t: Theme;
  private filter: HTMLInputElement;
  private field: HTMLElement;
  private sheet: HTMLElement;
  private tree: ReturnType<typeof objectTree> = { top: [], byId: new Map() };
  private lines: ObjectLine[] = [];
  private flipped = new Set<string>();           // folded headings and opened things: the others are as they start
  private hiddenKeys = new Set<string>();
  /** For what was hidden by its eye: what of it was hidden before, to give back. */
  private before = new Map<string, string[]>();
  private anchor: string | null = null;          // where a Shift+click's range starts (a node's id)
  private cursor: string | null = null;          // the line the keyboard is on (a node's id)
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
    top.style.cssText = `position:sticky;top:var(--tekto-held,0px);z-index:1;padding:8px 10px;background:${t.panelBg};`;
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
    this.field.setAttribute("role", "tree");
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
      const id = target instanceof HTMLInputElement ? undefined : (target as HTMLElement | null)?.closest<HTMLElement>("[data-node]")?.dataset.node;
      const line = this.lines.find((l) => l.node.id === id);
      if (!line || !this.o.onMenu) return false;
      if (line.node.head || !this.o.selection.has(line.node.id)) this.press(line, PLAIN);
      this.o.onMenu(line.keys[0] ?? line.node.id, at, line.node.head);
      return true;
    };
    this.field.addEventListener("contextmenu", (e) => { if (menu(e.target, { x: e.clientX, y: e.clientY })) e.preventDefault(); });
    this.offs.push(longPress(this.field, (at, target) => menu(target, at)));

    this.offs.push(o.selection.onChange((keys) => {
      if (!this.own && keys.length) this.showKey(keys[keys.length - 1]);
      this.paint();
    }));
    if (o.hidden) this.offs.push(o.hidden.onChange(() => {
      this.readHidden();
      // Shown again by another way (Show all): nothing is kept for it.
      for (const id of [...this.before.keys()]) { const n = this.tree.byId.get(id); if (n && !this.isHidden(n)) this.before.delete(id); }
      this.paint();
    }));
    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => this.attach());
    sizes?.observe(this.el);
    this.offs.push(() => sizes?.disconnect());
    this.refresh();
  }

  /** Read the rows again. */
  refresh(): void {
    this.tree = objectTree(this.o.rows());
    this.readHidden();
    // What is new in something hidden by its eye is hidden with it.
    const next = new Set(this.hiddenKeys);
    for (const id of this.before.keys()) for (const k of this.tree.byId.get(id)?.keys ?? []) next.add(k);
    if (next.size > this.hiddenKeys.size) this.o.hidden!.set([...next]);
    this.layout();
  }

  /** Bring a row into sight, opening what it is in. */
  showKey(key: string): void {
    const node = this.tree.byId.get(key);
    if (!node) return;
    let opened = false;
    for (let n = node.parent; n; n = n.parent) if (!this.isOpen(n)) { this.setOpen(n, true); opened = true; }
    if (opened) this.layout();
    const i = this.lines.findIndex((l) => l.node === node);
    const s = this.scroller;
    if (i < 0 || !s || !this.el.isConnected) return;
    // The panel's held headings above and below, and the filter, lie over the rows.
    const pad = getComputedStyle(s), under = parseFloat(pad.scrollPaddingBottom) || 0;
    const bar = this.filter.parentElement!.offsetHeight + (parseFloat(pad.scrollPaddingTop) || 0);
    const y = this.sheet.getBoundingClientRect().top - s.getBoundingClientRect().top + i * ROW;
    if (y < bar) s.scrollTop += y - bar - ROW;
    else if (y + ROW > s.clientHeight - under) s.scrollTop += y + 2 * ROW - s.clientHeight + under;
  }

  /** Edit a row's name in place. */
  startRename(key: string): void {
    const node = this.tree.byId.get(key);
    if (!this.o.rename || !node || node.head) return;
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

  // Headings start open, a thing's own parts folded: a wall's windows are there when asked for.
  private isOpen(n: ObjectNode): boolean { return n.head !== this.flipped.has(n.id); }
  private setOpen(n: ObjectNode, open: boolean): void { if (n.head === open) this.flipped.delete(n.id); else this.flipped.add(n.id); }

  /** Fold a row or open it; `all`: with everything in it. */
  private fold(n: ObjectNode, all: boolean): void {
    const open = !this.isOpen(n);
    const set = (x: ObjectNode) => { this.setOpen(x, open); if (all) x.children.forEach(set); };
    set(n);
    this.layout();
  }

  /** The lines there are now, as the folding and the filter leave them. */
  private layout(): void {
    this.lines = objectLines(this.tree.top, this.filter.value, (n) => this.isOpen(n));
    this.sheet.style.height = `${Math.max(this.lines.length, 1) * ROW}px`;
    this.paint();
  }

  private paint(): void {
    const t = this.t;
    let from = 0, to = Math.min(this.lines.length, 60);
    if (this.scroller) {
      const y = this.scroller.getBoundingClientRect().top - this.sheet.getBoundingClientRect().top;
      from = Math.max(0, Math.floor(y / ROW) - 6);
      to = Math.min(this.lines.length, Math.ceil((y + this.scroller.clientHeight) / ROW) + 6);
    }
    const editing = this.sheet.querySelector<HTMLInputElement>("input[data-rename]");
    if (editing && this.renaming) return;                 // its Enter or Escape paints
    this.sheet.replaceChildren();
    this.field.removeAttribute("aria-activedescendant");
    if (!this.lines.length) {
      const none = document.createElement("div");
      none.textContent = this.tree.top.length ? "Nothing found" : this.o.empty ?? "Nothing here yet";
      none.style.cssText = `padding:4px 14px;color:${t.textDim};`;
      this.sheet.appendChild(none);
      return;
    }
    for (let i = from; i < to; i++) this.sheet.appendChild(this.line(this.lines[i], i));
    const edit = this.sheet.querySelector<HTMLInputElement>("input[data-rename]");
    if (edit) { edit.focus({ preventScroll: true }); edit.select(); }
  }

  private line(l: ObjectLine, i: number): HTMLElement {
    const t = this.t, sel = this.o.selection, { node } = l, { row, head } = node;
    const on = head ? node.id === this.cursor && l.keys.every((k) => sel.has(k)) : sel.has(node.id);
    const hid = this.isHidden(node, l.keys);
    // A row that does not fold keeps the arrow's place in a tree, so the names line up.
    const slot = l.folds || !!node.parent || this.tree.top.some((n) => n.children.length);
    const el = document.createElement("div");
    el.id = `tekto-object-${i}`;
    el.dataset.node = node.id;
    if (head) el.dataset.group = node.label; else el.dataset.key = node.id;
    el.setAttribute("role", "treeitem");
    el.setAttribute("aria-label", row?.note ? `${node.label}, ${row.note}` : node.label);
    el.setAttribute("aria-level", String(node.depth + 1));
    el.setAttribute("aria-selected", String(on));
    if (l.folds) el.setAttribute("aria-expanded", String(l.open));
    if (node.id === this.cursor) this.field.setAttribute("aria-activedescendant", el.id);
    const lit = t.isDark ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.1)";
    el.style.cssText = `position:absolute;top:${i * ROW}px;left:0;right:0;height:${ROW}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;`
      + `padding:0 6px 0 ${10 + 16 * Math.min(node.depth, 8)}px;cursor:default;background:${on ? lit : "transparent"};`;
    el.addEventListener("pointerenter", () => { if (!on) el.style.background = t.hoverBg; });
    el.addEventListener("pointerleave", () => { if (!on) el.style.background = "transparent"; });

    if (slot) {
      const arrow = document.createElement(l.folds ? "button" : "span");
      arrow.style.cssText = `flex:none;width:14px;padding:0;border:0;background:transparent;color:${t.textDim};font-size:8px;text-align:center;`;
      if (arrow instanceof HTMLButtonElement) {
        arrow.type = "button";
        arrow.tabIndex = -1;
        arrow.textContent = l.open ? "▼" : "▶";
        arrow.style.cursor = "pointer";
        arrow.title = `${l.open ? "Fold" : "Open"} (Alt: with everything in it)`;
        arrow.setAttribute("aria-label", `${l.open ? "Fold" : "Open"} ${node.label}`);
        arrow.addEventListener("click", (e) => { e.stopPropagation(); this.fold(node, e.altKey); });
        arrow.addEventListener("dblclick", (e) => e.stopPropagation());
      }
      el.appendChild(arrow);
    }
    if (row?.swatch) {
      const s = document.createElement("span");
      s.dataset.swatch = "";
      s.style.cssText = `flex:none;width:10px;height:10px;box-sizing:border-box;border-radius:2px;border:1px solid ${t.controlBorder};opacity:${hid ? 0.5 : 1};`;
      s.style.backgroundColor = row.swatch;
      el.appendChild(s);
    }
    if (row && this.renaming === node.id) {
      const edit = document.createElement("input");
      edit.dataset.rename = "";
      edit.value = row.label;
      edit.setAttribute("aria-label", `Rename ${row.label}`);
      edit.style.cssText = `flex:1;min-width:0;height:20px;box-sizing:border-box;padding:0 4px;border:1px solid ${t.accent};border-radius:3px;background:${t.fieldBg};color:${t.accent};font:inherit;outline:none;`;
      this.wireRename(edit, row);
      el.appendChild(edit);
    } else {
      const name = document.createElement("span");
      name.textContent = node.label;
      name.title = head ? "Click: select all in it" : node.label;
      name.style.cssText = `flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:${hid ? 0.5 : 1};`
        + (head ? "font-weight:600;" : "") + (on ? `color:${t.accent};` : "");
      el.appendChild(name);
    }
    const end = row?.note ?? (head ? String(l.count) : "");
    if (end) {
      const n = document.createElement("span");
      n.textContent = end;
      n.title = row?.note ?? "";
      // the name goes first: the note gives way until it is gone
      n.style.cssText = `flex:0 100000 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${row?.note ? t.textDim : t.textFaint};`;
      el.appendChild(n);
    }
    if (this.o.hidden) el.appendChild(this.eye(l, hid));
    el.addEventListener("click", (e) => { if (!(e.target instanceof HTMLInputElement)) this.press(l, e); });
    el.addEventListener("dblclick", (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (head) this.fold(node, false); else this.o.onFrame?.([node.id]);
    });
    return el;
  }

  // ── The eyes ──

  private readHidden(): void { this.hiddenKeys = new Set(this.o.hidden?.get() ?? []); }

  /** A thing is hidden when it is; a heading, when all in it is. */
  private isHidden(n: ObjectNode, keys = n.keys): boolean {
    return n.head ? keys.every((k) => this.hiddenKeys.has(k)) : this.hiddenKeys.has(n.id);
  }

  private eye(l: ObjectLine, hid: boolean): HTMLElement {
    const { node } = l;
    const b = document.createElement("button");
    b.type = "button";
    b.tabIndex = -1;
    b.innerHTML = EYE(!hid);
    b.title = `${hid ? "Show" : "Hide"}${node.children.length ? ", with everything in it" : ""}`;
    b.setAttribute("aria-label", `${hid ? "Show" : "Hide"} ${node.label}`);
    b.style.cssText = `flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:20px;padding:0;border:0;background:transparent;color:${hid ? this.t.textDim : this.t.textFaint};cursor:pointer;`;
    b.addEventListener("dblclick", (e) => e.stopPropagation());
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const sel = this.o.selection, now = new Set(this.hiddenKeys);
      // the eye of a selected row is the eye of the whole selection
      const nodes = !node.head && sel.has(node.id) ? sel.keys().flatMap((k) => this.tree.byId.get(k) ?? []) : [node];
      for (const n of nodes) {
        const keys = n === node && n.head ? l.keys : n.keys, whole = keys.length === n.keys.length;   // a filter may leave a part
        if (hid) {
          for (const k of keys) now.delete(k);
          const kept = whole ? this.before.get(n.id) ?? [] : [];
          if (keys.some((k) => !kept.includes(k))) for (const k of kept) now.add(k);                  // never "show" and nothing shows
          this.before.delete(n.id);
        } else {
          if (whole && n.children.length && !this.isHidden(n)) this.before.set(n.id, keys.filter((k) => this.hiddenKeys.has(k)));
          for (const k of keys) now.add(k);
        }
      }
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

  /** A click on a line: it alone (a heading: all in it); ⌘/Ctrl adds or takes it away; Shift takes all from the last one to here. */
  private press(l: ObjectLine, e: Mods): void {
    this.field.focus({ preventScroll: true });
    const { node } = l, sel = this.o.selection;
    this.cursor = node.id;
    const from = e.shiftKey ? this.lines.findIndex((x) => x.node.id === this.anchor) : -1;
    if (from >= 0) {
      const [a, b] = [from, this.lines.indexOf(l)].sort((x, y) => x - y);
      this.choose(this.lines.slice(a, b + 1).flatMap((x) => (x.node.head ? [] : [x.node.id])));
    } else {
      const keys = node.head ? l.keys : [node.id];
      this.anchor = node.id;
      if (!e.metaKey && !e.ctrlKey) this.choose(keys);
      else if (keys.every((k) => sel.has(k))) { const off = new Set(keys); this.choose(sel.keys().filter((k) => !off.has(k))); }
      else this.choose(new Set([...sel.keys(), ...keys]));
    }
    this.paint();
  }

  private at(): number { return this.lines.findIndex((l) => l.node.id === this.cursor); }

  private go(i: number, extend: boolean): void {
    const l = this.lines[Math.max(0, Math.min(this.lines.length - 1, i))];
    if (!l) return;
    this.press(l, { ...PLAIN, shiftKey: extend });
    this.showKey(l.node.id);
    this.paint();
  }

  private step(d: number, extend: boolean): void {
    const at = this.at();
    this.go((at >= 0 ? at : d > 0 ? -1 : this.lines.length) + d, extend);
  }

  /** → opens a row, then goes into it; ← folds it, then goes to what it is in. */
  private side(open: boolean): void {
    const i = this.at(), l = this.lines[i];
    if (!l) return;
    if (l.folds && l.open !== open && !this.filter.value.trim()) this.fold(l.node, false);
    else if (open && l.folds) this.go(i + 1, false);
    else if (!open && l.node.parent) this.go(this.lines.findIndex((x) => x.node === l.node.parent), false);
  }

  private key(e: KeyboardEvent): void {
    if (e.target !== this.field) return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") this.step(e.key === "ArrowDown" ? 1 : -1, e.shiftKey);
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") this.side(e.key === "ArrowRight");
    else if (e.key === "Home" || e.key === "End") this.go(e.key === "Home" ? 0 : this.lines.length - 1, e.shiftKey);
    else if (e.key === "Enter") this.o.onFrame?.(this.o.selection.keys());
    else if (e.key === "F2" && this.cursor) this.startRename(this.cursor);
    else if (e.key.toLowerCase() === "a" && mod) this.choose(this.lines.flatMap((l) => (l.node.head ? [] : [l.node.id])));
    else if (e.key === "Escape") this.choose([]);
    else return;                                 // Delete and the rest are the app's
    e.preventDefault();
  }
}
