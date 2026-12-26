/**
 * A popup menu: the one the menu bar opens, the one a right click opens, and any an app opens
 * itself. Mouse and keyboard alike: ↑ ↓ move, a letter jumps, Enter runs, Escape closes.
 */
import { getTheme, type Theme } from "./theme";
import { formatKeys } from "./Commands";
import { isTouch } from "./touch";

/** One line of a menu. */
export interface MenuItem {
  label: string;
  /** Does it. */
  run(): unknown;
  /** The keys that do the same, shown on the right: `"Mod+D"`. (They are bound by `Commands`, not here.) */
  keys?: string;
  /** Shown greyed and not run when false. */
  enabled?: boolean;
  /** A switch: a tick before it when on, room for one when off. */
  checked?: boolean;
  /** A name for tests and agents: the command it runs. */
  id?: string;
}

/** A menu's lines: items, and `"-"` for a rule between them (none is drawn at the ends or twice). */
export type MenuEntry = MenuItem | "-";

/** Options for `popupMenu`. */
export interface PopupMenuOptions {
  theme?: Theme;
  /** What the menu is called, for a screen reader. */
  label?: string;
  /** The button it belongs to: a press on it does not close the menu, so the button can. */
  anchor?: HTMLElement;
  onClose?(): void;
  /** ← or → pressed: a menu bar goes to its next menu. */
  onSide?(direction: -1 | 1): void;
  /** Something in an item failed. Default: the console. */
  onError?(item: MenuItem, error: unknown): void;
}

let current: (() => void) | null = null;

/**
 * Open a menu with its corner at `at` (page coordinates, as a pointer event's `clientX/Y`), moved
 * to stay in the window. One menu is open at a time. Returns its element and `close()`.
 *
 *   canvas.addEventListener("contextmenu", (e) => { e.preventDefault();
 *     popupMenu([{ label: "Delete", run: remove }, "-", { label: "Grid", checked: grid, run: toggle }], { x: e.clientX, y: e.clientY }); });
 */
export function popupMenu(entries: readonly MenuEntry[], at: { x: number; y: number }, opts: PopupMenuOptions = {}): { el: HTMLElement; close(): void } {
  current?.();
  const t = opts.theme ?? getTheme();
  const before = document.activeElement as HTMLElement | null;
  const el = document.createElement("div");
  el.setAttribute("role", "menu");
  if (opts.label) el.setAttribute("aria-label", opts.label);
  el.tabIndex = -1;
  el.style.cssText = `position:fixed;z-index:100000;box-sizing:border-box;min-width:200px;max-width:min(420px,calc(100vw - 8px));max-height:calc(100vh - 8px);
    overflow-y:auto;padding:4px;background:${t.popupBg};border:1px solid ${t.controlBorder};border-radius:6px;outline:none;
    box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".45" : ".16"});font:12px ${t.font};color:${t.text};user-select:none;`;

  const ticks = entries.some((e) => e !== "-" && e.checked !== undefined);
  const rows: { el: HTMLButtonElement; item: MenuItem }[] = [];
  let active = -1;
  const light = (i: number, focus = true) => {
    if (rows[active]) rows[active].el.style.background = "transparent";
    active = i;
    const row = rows[i];
    if (!row) return;
    row.el.style.background = t.hoverBg;
    if (focus) { row.el.focus({ preventScroll: true }); row.el.scrollIntoView({ block: "nearest" }); }
  };
  let rule = false;
  for (const e of entries) {
    if (e === "-") { rule = rows.length > 0 || el.childElementCount > 0; continue; }
    if (rule) {
      const hr = document.createElement("div");
      hr.setAttribute("role", "separator");
      hr.style.cssText = `height:1px;margin:4px 2px;background:${t.border};`;
      el.appendChild(hr);
      rule = false;
    }
    const on = e.enabled !== false;
    const b = document.createElement("button");
    b.type = "button";
    b.tabIndex = -1;
    b.setAttribute("role", e.checked === undefined ? "menuitem" : "menuitemcheckbox");
    if (e.checked !== undefined) b.setAttribute("aria-checked", String(e.checked));
    if (e.id) b.dataset.command = e.id;
    b.setAttribute("aria-label", e.label);       // the keys are told apart, not read as part of the name
    b.disabled = !on;
    b.style.cssText = `display:flex;width:100%;align-items:center;gap:24px;padding:${isTouch() ? "11px 12px" : "6px 10px"};border:0;border-radius:4px;outline:none;
      background:transparent;color:${on ? t.text : t.textFaint};opacity:${on ? 1 : 0.55};font:inherit;text-align:left;cursor:${on ? "pointer" : "default"};`;
    const label = document.createElement("span");
    label.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    label.textContent = e.label;
    if (ticks) {
      const tick = document.createElement("span");
      tick.textContent = e.checked ? "✓" : "";
      tick.style.cssText = `flex:none;width:12px;margin-right:-16px;color:${t.accent};`;
      b.appendChild(tick);
    }
    b.appendChild(label);
    if (e.keys) {
      const keys = document.createElement("span");
      keys.style.cssText = `flex:none;color:${t.textFaint};font-size:11px;white-space:nowrap;`;
      keys.textContent = formatKeys(e.keys);
      b.setAttribute("aria-keyshortcuts", e.keys);
      b.appendChild(keys);
    }
    if (on) {
      const i = rows.length;
      rows.push({ el: b, item: e });
      b.addEventListener("pointerenter", () => light(i));
      b.addEventListener("click", () => run(e));
    }
    el.appendChild(b);
  }

  let open = true;
  const close = (refocus = true) => {
    if (!open) return;
    open = false;
    if (current === close) current = null;
    document.removeEventListener("pointerdown", outside, true);
    window.removeEventListener("blur", leave);
    window.removeEventListener("resize", leave);
    const inside = el.contains(document.activeElement);
    el.remove();
    if (refocus && inside && before?.isConnected) before.focus({ preventScroll: true });
    opts.onClose?.();
  };
  const outside = (e: Event) => { if (!el.contains(e.target as Node) && !opts.anchor?.contains(e.target as Node)) close(false); };
  const leave = () => close(false);
  const run = (item: MenuItem) => {
    close();
    const failed = (err: unknown) => (opts.onError ? opts.onError(item, err) : console.error(`${item.label}:`, err));
    try { void Promise.resolve(item.run()).catch(failed); } catch (err) { failed(err); }
  };

  el.addEventListener("contextmenu", (e) => e.preventDefault());
  el.addEventListener("keydown", (e) => {
    e.stopPropagation();                         // the app's own keys rest while a menu is open
    const n = rows.length;
    const step = (d: number) => { if (n) light(((active < 0 ? (d > 0 ? -1 : 0) : active) + d + n) % n); };
    if (e.key === "Escape" || e.key === "Tab") close();
    else if (e.key === "ArrowDown") step(1);
    else if (e.key === "ArrowUp") step(-1);
    else if (e.key === "Home") light(0);
    else if (e.key === "End") light(n - 1);
    else if (e.key === "Enter" || e.key === " ") { if (rows[active]) run(rows[active].item); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") opts.onSide?.(e.key === "ArrowLeft" ? -1 : 1);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const c = e.key.toLowerCase();
      for (let k = 1; k <= n; k++) {
        const i = (Math.max(active, -1) + k) % n;
        if (rows[i].item.label.toLowerCase().startsWith(c)) { light(i); break; }
      }
    } else return;                               // the browser's own (⌘R)
    e.preventDefault();
  });

  document.body.appendChild(el);
  el.style.left = `${Math.max(4, Math.min(at.x, window.innerWidth - el.offsetWidth - 4))}px`;
  el.style.top = `${Math.max(4, Math.min(at.y, window.innerHeight - el.offsetHeight - 4))}px`;
  el.focus({ preventScroll: true });
  document.addEventListener("pointerdown", outside, true);
  window.addEventListener("blur", leave);
  window.addEventListener("resize", leave);
  current = close;
  return { el, close: () => close() };
}
