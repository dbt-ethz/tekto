/**
 * ControlPanel — the shared panel/control renderer for all tekto GUIs.
 *
 * One implementation of sliders, number fields, toggles, selects, color pickers, text
 * inputs, buttons, menus, tabs, and accordion groups — consumed by
 * `sketch()` (3D), `sketch2d()` (2D canvas), and `appShell()` (persistent
 * apps). Values live in a {@link ParamStore}; the panel renders its
 * definitions and keeps the DOM in sync with the store in both directions.
 *
 * Pure DOM, no framework dependency. Styling comes from {@link Theme}
 * (white-on-dark chrome — see CLAUDE.md "GUI defaults").
 *
 * Lifecycle: call `render(items, ...)` whenever the CONTROL STRUCTURE
 * changes (params added/removed). Value-only changes never need a re-render
 * — the store subscription updates the live controls in place, which is what
 * preserves slider focus during a drag.
 */

import { ParamStore, ParamDef } from "../doc/Params";
import { Theme, getTheme } from "./theme";
import { formatNumber, numberField } from "./numberField";

// ─── Public types ────────────────────────────────────────────────────

/** One control to render: which store key, and where it goes in the panel. */
export interface ControlItem {
  key: string;
  /** Accordion section (default "Parameters") */
  group?: string;
  /** Tab name — the panel has tabs when 2+ distinct ones exist (see `ControlPanelConfig.tabs`) */
  tab?: string;
  /** Menu name — control renders inside a top menu dropdown instead of a section (toggles only) */
  menu?: string;
  /** Per-control accent override (slider track thumb color) */
  accent?: string;
}

/**
 * An action button. Buttons are looked up at CLICK time via `getButtons`,
 * because immediate-mode owners (sketch) recreate the action closures on
 * every re-run while the panel DOM persists — capturing `action` directly
 * would call a stale closure.
 */
export interface PanelButton {
  label: string;
  action: () => void;
  group?: string;
  tab?: string;
  menu?: string;
  /** Display-only action (camera moves, restyling): skip the owner's
   *  post-action hook (which typically re-runs the sketch). */
  display?: boolean;
}

/** A caller-owned element hosted in the panel (e.g. a LayerPanel tree). */
export interface CustomRow {
  key: string;
  el: HTMLElement;
  group?: string;
  tab?: string;
  /** Bleed past the section's horizontal padding (full-width components) */
  fullBleed?: boolean;
}

/** A tab whose content its owner renders (the sketch's Info: the log). Controls declared with the
 *  same `tab` show above that content. */
export interface ExtraTab {
  name: string;
  render: (container: HTMLElement) => void;
  /** Said small at the right of its heading, open or closed (how many objects there are). Its owner keeps it up to date. */
  note?: HTMLElement;
}

/** Options for `new ControlPanel(...)`: the `ParamStore` it shows, theme, buttons, and the commit/action/tab hooks of its owner. */
export interface ControlPanelConfig {
  store: ParamStore;
  theme?: Theme;
  /** Current buttons — re-read at render AND click time (see PanelButton). */
  getButtons?: () => PanelButton[];
  /** Slider drag ended / discrete control committed a value. */
  onCommit?: (key: string) => void;
  /** A button or menu action ran (owners typically re-run the sketch). */
  onAction?: () => void;
  /** The user switched to another tab (panel re-renders itself first). */
  onTabChange?: (tab: string) => void;
  /** The panel rebuilt its controls (a frame with an automatic width re-fits). */
  onRender?: () => void;
  /**
   * How the tabs lie. "stack" (default): one under the other as an accordion, the open one's
   * controls below its name, so any number of names of any length fit. "top": a bar across
   * the panel, for a few short names. "side": a list down the panel's left side.
   */
  tabs?: "stack" | "top" | "side";
  /**
   * How many sections are open. "auto" (default): all of them while they fit the panel's height;
   * when they do not, one at a time, so every heading stays in view: opening one closes the
   * other, Shift+click keeps it open. "one": always one at a time. "all": never.
   */
  sections?: "auto" | "one" | "all";
}

const DEFAULT_GROUP = "Parameters";
/** The label column: at least this wide, at most that (a longer label wraps). */
const LABEL_MIN = 56, LABEL_MAX = 170;
/** A control beside its label: a slider with its value needs the first, a select may ask for up to the second. */
const CONTROL_MIN = 160, CONTROL_MAX = 220;
/** The value beside a slider: a field to type in. */
const VALUE_WIDTH = 54;
/** A section's horizontal padding. */
const SECTION_PAD = 14;

// Rectangular ("scientific") range sliders — flat track, square thumb — the
// tekto default look, the number fields, and the ring around the control the
// keyboard is on. Pseudo-elements and :focus-visible can't be styled inline, so a
// stylesheet is injected once per document; per-control colors flow through
// the CSS variables set inline on each input.
const SLIDER_STYLE_ID = "tekto-slider-style";
export function ensureSliderStyle(doc: Document): void {
  if (doc.getElementById(SLIDER_STYLE_ID)) return;
  const el = doc.createElement("style");
  el.id = SLIDER_STYLE_ID;
  el.textContent = `
    .tekto-slider{-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer;height:16px;outline:none;padding:0;}
    .tekto-slider::-webkit-slider-runnable-track{height:4px;background:var(--tekto-track,#444444);}
    .tekto-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:7px;height:14px;margin-top:-5px;border-radius:0;background:var(--tekto-thumb,#ffffff);}
    .tekto-slider::-moz-range-track{height:4px;background:var(--tekto-track,#444444);}
    .tekto-slider::-moz-range-thumb{width:7px;height:14px;border-radius:0;border:none;background:var(--tekto-thumb,#ffffff);}
    .tekto-slider:focus-visible{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:2px;}
    .tekto-panel{font-variant-numeric:tabular-nums;}
    .tekto-panel :is(button,select,input,[role=button]):focus{outline:none;}
    .tekto-panel :is(button,select,[role=button]):focus-visible,.tekto-panel input:is([type=text],[type=color],[type=range]):focus-visible{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:1px;}
    .tekto-panel [role=button]:focus-visible{outline-offset:-2px;}
    .tekto-panel input[type=checkbox]:focus-visible+span{outline:1px solid var(--tekto-focus,#ffffff);outline-offset:2px;}
    .tekto-number{box-sizing:border-box;display:inline-flex;align-items:center;height:22px;min-width:0;border:1px solid var(--tekto-line);border-radius:4px;font-size:11px;}
    .tekto-number:hover{border-color:var(--tekto-line-over);}
    .tekto-panel .tekto-number input{flex:1;width:0;min-width:0;height:100%;box-sizing:border-box;padding:0 4px;border:0;background:transparent;color:inherit;font:inherit;text-align:right;outline:none;}
    .tekto-number:focus-within{border-color:var(--tekto-focus,#ffffff);}
    .tekto-number.tekto-invalid{border-color:#e5484d;}
    .tekto-spinner input:not(:focus){cursor:ew-resize;touch-action:pan-y;}
    .tekto-heading{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;user-select:none;transition:background .1s;}
    .tekto-heading>span:first-child{flex:1;min-width:0;}
    .tekto-heading svg{flex:none;transition:transform .15s;}
    .tekto-heading[aria-expanded=true] svg{transform:rotate(180deg);}
    @media (prefers-reduced-motion:reduce){.tekto-heading svg{transition:none;}}
    .tekto-unit{flex:none;padding-right:5px;font-size:11px;pointer-events:none;}
    .tekto-arrows{flex:none;align-self:stretch;width:16px;display:flex;flex-direction:column;border-left:1px solid var(--tekto-line);}
    .tekto-panel .tekto-arrows button{flex:1;display:flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer;touch-action:none;}
    .tekto-arrows button:hover{background:rgba(128,128,128,.25);}
    @media (pointer:coarse){
      .tekto-slider{height:30px;touch-action:pan-y;}
      .tekto-slider::-webkit-slider-thumb{width:14px;height:26px;margin-top:-11px;}
      .tekto-slider::-moz-range-thumb{width:14px;height:26px;}
      .tekto-panel .tekto-row{min-height:36px !important;}
      .tekto-panel :is(select,input[type=text],.tekto-number,button:not(.tekto-arrows button)){min-height:32px;}
      .tekto-panel input[type=color]{width:44px !important;height:32px !important;}
      .tekto-arrows{width:28px;}
      .tekto-panel input:is([type=text],.tekto-number input):focus{font-size:16px !important;}
    }
  `;
  doc.head.appendChild(el);
}

/** A label for a control that was given none: its key, spaced and with a capital ("floorHeight" → "Floor height"). */
function labelFromKey(key: string): string {
  const words = key.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// ─── ControlPanel ────────────────────────────────────────────────────

let panels = 0;

/**
 * The panel every tekto GUI uses (`sketch`, `sketch2d`, `appShell`): sliders, number fields, toggles, selects, colours, text, buttons, menus, tabs and accordion groups for the values in a `ParamStore`.
 * Call `render(items, …)` when the set of controls changes; value changes update the live controls in place (so a slider keeps focus mid-drag).
 */
export class ControlPanel {
  /** Mount this element in your panel container. */
  readonly el: HTMLElement;
  /**
   * Persistent footer container, re-attached below the sections on every
   * render. Owners park their info/log nodes here and update them in place.
   */
  readonly footer: HTMLElement;

  private store: ParamStore;
  /** Sets this panel's element ids apart from another's on the page. */
  private readonly id = `tekto-panel-${++panels}`;
  private theme: Theme;
  private cfg: ControlPanelConfig;

  /** Folded by the person, while all sections may be open. */
  private collapsedGroups = new Set<string>();
  /** The sections with a heading on show now. */
  private sections: { name: string; el: HTMLElement; header: HTMLElement; body: HTMLElement }[] = [];
  /** One section open at a time now (see `ControlPanelConfig.sections`). */
  private oneOpen = false;
  /** The tabs whose last open section was closed by a press on its heading. */
  private allShut = new Set<string>();
  /** Per tab, while one is open at a time: the open sections (more than one after a Shift+click). */
  private openIn = new Map<string, Set<string>>();
  /** Per tab: the section the person opened or used last. */
  private lastUsed = new Map<string, string>();
  private sizes: ResizeObserver | null = null;
  private activeTab = "";
  /** The open one of the stacked tabs was closed by a press on its heading. */
  private tabShut = false;
  /** The tab whose sections are on show (see `openIn`). */
  private sectionTab = "";
  /** The headings of the stacked tabs, in order. */
  private tabHeads: { name: string; el: HTMLElement }[] = [];
  /** The sections stand in the stack themselves, beside the tabs added by `addTab`. */
  private flat = false;
  private activeMenu = "";

  // Rebuilt on each render — current structure + live-DOM value updaters
  private items: ControlItem[] = [];
  private customRows: CustomRow[] = [];
  private extraTabs: ExtraTab[] = [];
  private updaters = new Map<string, (v: any) => void>();
  private unsubStore: () => void;
  private docClick: (e: MouseEvent) => void;

  constructor(cfg: ControlPanelConfig) {
    this.cfg = cfg;
    this.store = cfg.store;
    this.theme = cfg.theme ?? getTheme();
    this.el = document.createElement("div");
    this.footer = document.createElement("div");
    this.el.classList.add("tekto-panel");
    this.el.style.setProperty("--tekto-focus", this.theme.accent);

    ensureSliderStyle(document);
    this.unsubStore = this.store.onChange((key, value) => {
      this.updaters.get(key)?.(value);
    });
    // One document-level listener to close open menus (added once, not per render)
    this.docClick = () => this.closeMenus();
    document.addEventListener("click", this.docClick);
    // Widths are measured in the panel's font: measure again once it has loaded.
    document.fonts?.ready.then(() => { if (this.items.length) { this.fitLabels(); this.arrange(); this.cfg.onRender?.(); } });
    this.watchHeight();
  }

  /** Empty the panel and stop following the store. */
  dispose(): void {
    this.unsubStore();
    this.sizes?.disconnect();
    this.sizes = null;
    document.removeEventListener("click", this.docClick);
    this.el.innerHTML = "";
  }

  /** The controls it shows now, as given to `render`: to add some, render these and yours. */
  get controls(): readonly ControlItem[] { return this.items; }

  private ownTabs: ExtraTab[] = [];

  /**
   * Add a tab that stays through every `render` (an object list, a log). Controls in no tab get
   * one of their own beside it, "Parameters", when there are no other tabs. Returns the remove.
   */
  addTab(tab: ExtraTab): () => void {
    this.ownTabs.push(tab);
    this.render(this.items, this.customRows, this.extraTabs);
    return () => {
      this.ownTabs = this.ownTabs.filter((x) => x !== tab);
      this.render(this.items, this.customRows, this.extraTabs);
    };
  }

  /** Go to a tab by its name. */
  showTab(name: string): void {
    const same = name === this.activeTab;
    if (same && !this.tabShut) return;
    this.activeTab = name;
    this.tabShut = false;
    this.render(this.items, this.customRows, this.extraTabs);
    if (this.tabHeads.length) { const box = this.scroller(); if (box) box.scrollTop = 0; }   // its beginning
    if (!same) this.cfg.onTabChange?.(name);
  }

  /** Nothing has a tab but the tabs added by `addTab`: then what has none is in "Parameters". */
  private get loneTab(): boolean {
    return this.ownTabs.length > 0 && !this.extraTabs.length && ![...this.items, ...(this.cfg.getButtons?.() ?? []), ...this.customRows].some((x) => x.tab);
  }

  /** Rebuild the panel DOM for a new control structure. */
  render(items: ControlItem[], customRows: CustomRow[] = [], extraTabs: ExtraTab[] = []): void {
    this.items = items;
    this.customRows = customRows;
    this.extraTabs = extraTabs;
    this.updaters.clear();
    this.sections = [];
    this.tabHeads = [];
    this.flat = false;
    this.el.innerHTML = "";
    this.railWidth = 0;

    const t = this.theme;
    let buttons = this.cfg.getButtons?.() ?? [];
    if (this.loneTab) {
      const homed = <T extends { tab?: string; menu?: string }>(x: T): T => (x.menu ? x : { ...x, tab: DEFAULT_GROUP });
      items = items.map(homed);
      buttons = buttons.map(homed);
      customRows = customRows.map(homed);
    }
    extraTabs = [...extraTabs, ...this.ownTabs];

    // ── Menus ──
    const menuNames: string[] = [];
    for (const it of items) if (it.menu && !menuNames.includes(it.menu)) menuNames.push(it.menu);
    for (const b of buttons) if (b.menu && !menuNames.includes(b.menu)) menuNames.push(b.menu);
    if (menuNames.length > 0) this.el.appendChild(this.buildMenuBar(menuNames, items, buttons));

    // ── Tabs ──
    const tabOrder: string[] = [];
    for (const it of items) if (it.tab && !tabOrder.includes(it.tab)) tabOrder.push(it.tab);
    for (const b of buttons) if (b.tab && !tabOrder.includes(b.tab)) tabOrder.push(b.tab);
    for (const r of customRows) if (r.tab && !tabOrder.includes(r.tab)) tabOrder.push(r.tab);
    for (const et of extraTabs) if (!tabOrder.includes(et.name)) tabOrder.push(et.name);
    const hasTabs = tabOrder.length > 1;
    if (hasTabs && (!this.activeTab || !tabOrder.includes(this.activeTab))) {
      this.activeTab = tabOrder[0];
    }
    // ── Pinned strip: when tabs exist, controls with neither tab nor menu are GLOBAL (e.g. a view-mode
    //    selector) — render them once, always visible, ABOVE the tab bar instead of inside every tab. ──
    const pinnedItems = hasTabs ? items.filter(it => !it.tab && !it.menu) : [];
    const pinnedButtons = hasTabs ? buttons.filter(b => !b.tab && !b.menu) : [];
    if (pinnedItems.length || pinnedButtons.length) {
      const strip = document.createElement("div");
      strip.style.cssText = `padding:4px 8px 2px 8px;border-bottom:1px solid ${t.border};`;
      for (const it of pinnedItems) { const row = this.buildControl(it); if (row) strip.appendChild(row); }
      for (const b of pinnedButtons) strip.appendChild(this.buildButtonRow(b));
      this.el.appendChild(strip);
    }
    // Stacked: a heading per tab, the sections below the open one's. On top: a bar, then the
    // sections. On the side: a list beside the sections.
    const side = hasTabs && this.cfg.tabs === "side";
    const stack = hasTabs && !side && this.cfg.tabs !== "top";
    let body = this.el;
    // (single properties: the owner may have styled the element itself)
    this.el.style.display = side ? "flex" : "";
    this.el.style.flexDirection = side ? "column" : "";
    this.el.style.minHeight = side ? "100%" : "";
    if (side) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:stretch;flex:1;";
      body = document.createElement("div");
      body.style.cssText = "flex:1;min-width:0;";
      row.append(this.buildTabList(tabOrder, items, buttons), body);
      this.el.appendChild(row);
    } else if (hasTabs && !stack) this.el.appendChild(this.buildTabBar(tabOrder));

    // An extra tab (the sketch's Info) renders its own content, below the controls declared in
    // that tab if there are any — so a sketch can put settings beside its log.
    const activeExtra = hasTabs ? extraTabs.find(et => et.name === this.activeTab) : undefined;

    // Tabs that are only there beside the app's own sections (an object list): those sections
    // stand in the stack with them, one level and not two. Controls without a heading cannot.
    this.flat = stack && this.loneTab
      && ![...items, ...buttons, ...customRows].some((x) => !("menu" in x && x.menu) && (x.group || DEFAULT_GROUP) === DEFAULT_GROUP);
    this.sectionTab = this.flat ? DEFAULT_GROUP : this.activeTab;

    // ── Sections (accordion groups), filtered to the active tab. With tabs present, tab-less controls
    //    are in the pinned strip above — exclude them here. ──
    const inTab = (tab?: string, menu?: string) =>
      !menu && (hasTabs ? (!!tab && tab === this.sectionTab) : true);

    const groups = new Map<string, { items: ControlItem[]; buttons: PanelButton[]; rows: CustomRow[] }>();
    const groupOf = (name?: string) => {
      const g = name || DEFAULT_GROUP;
      if (!groups.has(g)) groups.set(g, { items: [], buttons: [], rows: [] });
      return groups.get(g)!;
    };
    for (const it of items) if (inTab(it.tab, it.menu)) groupOf(it.group).items.push(it);
    for (const b of buttons) if (inTab(b.tab, b.menu)) groupOf(b.group).buttons.push(b);
    for (const r of customRows) if (inTab(r.tab)) groupOf(r.group).rows.push(r);

    // The default group first (the controls in no group, or a group named "Parameters"): no
    // heading over it. "Parameters" there says nothing — the panel's own top row, or the tab,
    // names it already. Further down it keeps its heading, or it would read as the group above.
    const addSections = () => {
      let first = true;
      for (const [name, content] of groups) {
        body.appendChild(this.buildSection(name, content, first && name === DEFAULT_GROUP));
        first = false;
      }
    };
    const addExtra = () => {
      if (!activeExtra) return;
      const host = document.createElement("div");
      activeExtra.render(host);
      body.appendChild(host);
    };
    if (!stack) { addSections(); addExtra(); }
    else for (const tab of tabOrder) {
      if (this.flat && tab === DEFAULT_GROUP) { addSections(); continue; }
      body.appendChild(this.buildTabHeading(tab, extraTabs.find((et) => et.name === tab)?.note));
      if (tab !== this.activeTab || this.tabShut) continue;
      const panel = body;
      body = document.createElement("div");
      body.style.cssText = `border-bottom:1px solid ${t.rule};`;
      if (!this.flat) addSections();
      addExtra();
      panel.appendChild(body);
      body = panel;
    }

    body.appendChild(this.footer);
    this.fitLabels();
    this.arrange();
    this.cfg.onRender?.();
  }

  // ── Width ──

  private measureCtx: CanvasRenderingContext2D | null = null;
  /** The width of `text` in the panel's font at `px`, in CSS pixels. */
  private textWidth(text: string, px: number): number {
    this.measureCtx ??= document.createElement("canvas").getContext("2d");
    if (!this.measureCtx) return text.length * px * 0.6;
    this.measureCtx.font = `${px}px ${this.theme.font}`;
    return this.measureCtx.measureText(text).width;
  }

  private labelWidth = LABEL_MIN;
  private railWidth = 0;

  /** Size the label column to the longest label of any tab (between LABEL_MIN and LABEL_MAX; longer ones wrap). */
  private fitLabels(): void {
    let w = LABEL_MIN;
    for (const it of this.items) {
      const def = this.store.getDef(it.key) as ParamDef | undefined;
      if (!def || it.menu || def.type === "button") continue;
      w = Math.max(w, Math.ceil(this.textWidth(def.label ?? labelFromKey(it.key), 11)) + 2);
    }
    this.labelWidth = Math.min(w, LABEL_MAX);
    this.el.style.setProperty("--tekto-label-w", `${this.labelWidth}px`);
  }

  /**
   * The panel width its controls ask for, in px: the label column, a control beside it
   * (wider for a select with long options), a button's text, and the tab list when the tabs
   * are on the side. A frame with `panelWidth: "auto"` asks after every render.
   */
  preferredWidth(): number {
    let control = CONTROL_MIN;
    let lone = 0;   // rows without a label column: buttons
    for (const it of this.items) {
      const def = this.store.getDef(it.key) as ParamDef | undefined;
      if (def?.type === "select") {
        for (const opt of def.options ?? []) control = Math.max(control, this.textWidth(String(opt), 11) + 36);
      } else if (def?.type === "button") {
        lone = Math.max(lone, this.textWidth(def.label ?? it.key, 11) + 24);
      }
    }
    for (const b of this.cfg.getButtons?.() ?? []) if (!b.menu) lone = Math.max(lone, this.textWidth(b.label, 11) + 24);
    const row = this.labelWidth + 8 + Math.min(control, CONTROL_MAX);
    return Math.ceil(this.railWidth + 2 * SECTION_PAD + Math.max(row, lone)) + 1;
  }

  /** What tabs down the side take of the panel's width, in px (0 without them): a frame of a fixed width adds it. */
  get sideWidth(): number { return this.railWidth; }

  /** Push a value into a live control without going through the store. */
  applyValue(key: string, value: any): void {
    this.updaters.get(key)?.(value);
  }

  /** Go to a control: its tab, its section, into view, with the keyboard on it. False if the panel has none for `key`. */
  reveal(key: string): boolean {
    const it = this.items.find((i) => i.key === key && !i.menu);
    if (!it) return false;
    const tab = it.tab ?? (this.loneTab ? DEFAULT_GROUP : undefined);
    if (tab) this.showTab(tab);
    const s = this.sections.find((x) => x.name === (it.group || DEFAULT_GROUP));
    if (s && s.header.getAttribute("aria-expanded") === "false") this.pressHeading(s.name, false);
    const el = document.getElementById(`${this.id}-${key}`);
    const row = el?.closest<HTMLElement>("[data-tekto-row]");
    if (!el || !row) return !!s;
    row.scrollIntoView({ block: "nearest" });
    el.focus({ preventScroll: true });
    row.animate?.([{ background: this.theme.hoverBg }, { background: this.theme.hoverBg, offset: 0.6 }, { background: "transparent" }], { duration: 1200 });
    return true;
  }

  /** What is in the panel, for a search: its controls (`run` goes there) and its buttons (`run` presses them). */
  find(): { label: string; group?: string; run(): void }[] {
    const where = (tab?: string, group?: string) => [tab, group].filter((x) => x && x !== DEFAULT_GROUP).join(" › ") || undefined;
    const out: { label: string; group?: string; run(): void }[] = [];
    for (const it of this.items) {
      const def = this.store.getDef(it.key) as ParamDef | undefined;
      if (!def || it.menu) continue;
      const label = def.label ?? labelFromKey(it.key);
      out.push({ label, group: where(it.tab, it.group), run: () => { if (def.type === "button") { def.action(); this.cfg.onAction?.(); } else this.reveal(it.key); } });
    }
    for (const b of this.cfg.getButtons?.() ?? []) out.push({ label: b.label, group: where(b.tab, b.group), run: () => this.press(b) });
    return out;
  }

  /** Press a button as it is now: a sketch declares its buttons anew on every run. */
  private press(b: PanelButton): void {
    const now = (this.cfg.getButtons?.() ?? []).find((c) => c.label === b.label && c.group === b.group && c.menu === b.menu) ?? b;
    now.action();
    if (!now.display) this.cfg.onAction?.();
  }

  private closeMenus(): void {
    this.activeMenu = "";
    this.el.querySelectorAll<HTMLElement>("[data-menu-dropdown]").forEach(d => { d.style.display = "none"; });
    this.el.querySelectorAll<HTMLElement>("[data-menu-btn]").forEach(b => { b.style.color = this.theme.textDim; });
  }

  // ── Menu bar ──

  private buildMenuBar(menuNames: string[], items: ControlItem[], buttons: PanelButton[]): HTMLElement {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;flex-wrap:wrap;padding:0 7px;border-bottom:1px solid ${t.border};flex-shrink:0;position:relative;`;

    for (const menuName of menuNames) {
      const btn = document.createElement("button");
      btn.dataset.menuBtn = menuName;
      btn.textContent = menuName + " ▾";
      btn.style.cssText = `
        padding:8px 7px;border:none;background:transparent;white-space:nowrap;
        color:${t.textDim};font-family:inherit;font-size:11px;font-weight:500;
        cursor:pointer;transition:color .12s;
      `;
      btn.addEventListener("mouseenter", () => { btn.style.color = t.accent; });
      btn.addEventListener("mouseleave", () => { btn.style.color = this.activeMenu === menuName ? t.accent : t.textDim; });

      const dropdown = document.createElement("div");
      dropdown.dataset.menuDropdown = menuName;
      // position:fixed, placed from the button's rect when opened: an absolute
      // dropdown lives inside the panel, whose overflow clips it — a menu near the
      // panel's right edge (or one with long labels) was cut off mid-label.
      dropdown.style.cssText = `
        display:none;position:fixed;z-index:1000;overflow-y:auto;
        min-width:160px;background:${t.popupBg};
        border:1px solid ${t.border};border-radius:4px;padding:4px 0;
        box-shadow:0 4px 16px rgba(0,0,0,.4);
      `;

      const menuItems = items.filter(it => it.menu === menuName);
      const menuButtons = buttons.filter(b => b.menu === menuName);

      for (const it of menuItems) {
        const def = this.store.getDef(it.key) as ParamDef | undefined;
        if (!def) continue;
        // Selects render as a radio-style option list: one row per option, ✓ on the active one.
        if (def.type === "select") {
          const opts = def.options ?? [];
          const rows: { opt: string; check: HTMLSpanElement }[] = [];
          for (const opt of opts) {
            const row = document.createElement("div");
            row.style.cssText = `display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;font-size:11px;color:${t.textDim};transition:background .1s;`;
            const check = document.createElement("span");
            check.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
            check.textContent = this.store.get(it.key) === opt ? "✓" : " ";
            const lbl = document.createElement("span");
            lbl.textContent = opt;
            row.append(check, lbl);
            row.addEventListener("mouseenter", () => { row.style.background = t.hoverBg; });
            row.addEventListener("mouseleave", () => { row.style.background = "transparent"; });
            row.addEventListener("click", (e) => {
              e.stopPropagation();
              this.store.set(it.key, opt);
              for (const r of rows) r.check.textContent = r.opt === opt ? "✓" : " ";
              this.cfg.onCommit?.(it.key);
            });
            rows.push({ opt, check });
            dropdown.appendChild(row);
          }
          this.updaters.set(it.key, (v) => { for (const r of rows) r.check.textContent = r.opt === v ? "✓" : " "; });
          continue;
        }
        if (def.type !== "bool") continue; // other kinds don't fit a menu
        const row = document.createElement("div");
        row.style.cssText = `
          display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;
          font-size:11px;color:${t.textDim};transition:background .1s;
        `;
        const check = document.createElement("span");
        check.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
        check.textContent = this.store.get(it.key) ? "✓" : " ";
        const lbl = document.createElement("span");
        lbl.textContent = def.label ?? it.key;
        row.append(check, lbl);
        row.addEventListener("mouseenter", () => { row.style.background = t.hoverBg; });
        row.addEventListener("mouseleave", () => { row.style.background = "transparent"; });
        row.addEventListener("click", (e) => {
          e.stopPropagation();
          this.store.set(it.key, !this.store.get(it.key));
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => { check.textContent = v ? "✓" : " "; });
        dropdown.appendChild(row);
      }

      if (menuItems.length > 0 && menuButtons.length > 0) {
        const sep = document.createElement("div");
        sep.style.cssText = `border-top:1px solid ${t.border};margin:4px 0;`;
        dropdown.appendChild(sep);
      }

      for (const b of menuButtons) {
        const row = document.createElement("div");
        row.style.cssText = `padding:7px 12px;cursor:pointer;font-size:11px;color:${t.textDim};transition:background .1s;`;
        row.textContent = b.label;
        row.addEventListener("mouseenter", () => { row.style.background = t.hoverBg; row.style.color = t.accent; });
        row.addEventListener("mouseleave", () => { row.style.background = "transparent"; row.style.color = t.textDim; });
        const btnLabel = b.label, btnMenu = b.menu, btnGroup = b.group;
        row.addEventListener("click", () => {
          this.closeMenus();
          const current = (this.cfg.getButtons?.() ?? [])
            .find(cb => cb.label === btnLabel && cb.menu === btnMenu && cb.group === btnGroup);
          current?.action();
          if (!current?.display) this.cfg.onAction?.();
        });
        dropdown.appendChild(row);
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = this.activeMenu === menuName;
        this.closeMenus();
        if (!isOpen) {
          this.activeMenu = menuName;
          const r = btn.getBoundingClientRect();
          dropdown.style.display = "block";
          dropdown.style.top = `${r.bottom}px`;
          dropdown.style.maxHeight = `${Math.max(120, window.innerHeight - r.bottom - 8)}px`;   // long menus scroll
          // Clamp to the window so a menu near the right edge still opens fully.
          dropdown.style.left = `${Math.max(4, Math.min(r.left, window.innerWidth - dropdown.offsetWidth - 4))}px`;
          btn.style.color = t.accent;
        }
      });

      // Anchor each dropdown to ITS button (not the bar) so it opens right below the menu name.
      const holder = document.createElement("div");
      holder.style.cssText = `position:relative;display:inline-block;`;
      holder.appendChild(btn);
      holder.appendChild(dropdown);
      bar.appendChild(holder);
    }
    return bar;
  }

  // ── Tab bar ──

  /** The currently active tab name ("" when the panel has no tabs). */
  getActiveTab(): string { return this.activeTab; }

  /**
   * What a heading says: its name, a note, and at the right the arrow that tells whether it is
   * open. `inner`: a section inside a stacked tab, a level below its heading and drawn quieter.
   */
  private fillHeading(el: HTMLElement, name: string, inner: boolean, note?: HTMLElement): void {
    const t = this.theme, small = inner || t.plain;
    el.classList.add("tekto-heading");
    el.style.cssText = `
      padding:${small ? 9 : 8}px ${SECTION_PAD}px;border:0;background:transparent;${small ? "" : `border-bottom:1px solid ${t.rule};`}
      color:${inner ? t.text : t.accent};font-family:inherit;font-size:${small ? 11 : 12.5}px;font-weight:600;line-height:1.4;
    `;
    const title = document.createElement("span");
    title.textContent = name;
    el.appendChild(title);
    if (note) {
      note.style.cssText = `flex:none;color:${t.textDim};font-size:11px;font-weight:400;`;
      el.appendChild(note);
      // Its name stays the tab's, whatever the note says.
      el.setAttribute("aria-label", name);
      el.setAttribute("aria-describedby", note.id ||= `${this.id}-note-${name.replace(/\s+/g, "-")}`);
    }
    if (!t.plain) el.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 24 24" width="${inner ? 11 : 13}" height="${inner ? 11 : 13}" fill="none" stroke="currentColor" stroke-width="${inner ? 2 : 2.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`);
    el.addEventListener("mouseenter", () => { el.style.background = this.ground(t.hoverBg); });
    el.addEventListener("mouseleave", () => { el.style.background = this.ground(); });
  }

  /** A stacked tab's heading: a press opens it, and closes it again. */
  private buildTabHeading(tab: string, note?: HTMLElement): HTMLElement {
    const on = tab === this.activeTab && !this.tabShut;
    const el = document.createElement("button");
    el.type = "button";
    el.dataset.tektoTab = tab;
    el.setAttribute("aria-expanded", String(on));
    el.title = on ? "Click to close" : "Click to open";
    this.fillHeading(el, tab, false, note);
    el.addEventListener("click", () => {
      if (on) { this.tabShut = true; this.render(this.items, this.customRows, this.extraTabs); }
      else this.showTab(tab);
      this.tabHeads.find((h) => h.name === tab)?.el.focus({ preventScroll: true });
    });
    this.tabHeads.push({ name: tab, el });
    return el;
  }

  private buildTabBar(tabOrder: string[]): HTMLElement {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;flex-wrap:wrap;border-bottom:1px solid ${t.border};flex-shrink:0;`;
    for (const tab of tabOrder) {
      const btn = document.createElement("button");
      btn.textContent = tab;
      const isActive = tab === this.activeTab;
      btn.style.cssText = `
        flex:1 0 auto;max-width:100%;padding:9px 6px;border:none;
        white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
        border-bottom:2px solid ${isActive ? t.accent : "transparent"};
        background:transparent;color:${isActive ? t.accent : t.textDim};
        font-family:inherit;font-size:11px;font-weight:${isActive ? 600 : 500};
        cursor:pointer;transition:all .12s;
      `;
      btn.addEventListener("click", () => {
        this.activeTab = tab;
        this.render(this.items, this.customRows, this.extraTabs);
        this.cfg.onTabChange?.(tab);
      });
      bar.appendChild(btn);
    }
    return bar;
  }

  /** The tabs as a list down the panel's left side: a name, and how many controls it holds. */
  private buildTabList(tabOrder: string[], items: ControlItem[], buttons: PanelButton[]): HTMLElement {
    const t = this.theme;
    const list = document.createElement("nav");
    list.dataset.tektoTabs = "side";
    let w = 0;
    for (const tab of tabOrder) w = Math.max(w, this.textWidth(tab, 11));
    this.railWidth = Math.min(Math.max(Math.ceil(w) + 26, 72), 160);
    list.style.cssText = `flex:0 0 ${this.railWidth}px;box-sizing:border-box;padding:6px 0;border-right:1px solid ${t.border};`;
    for (const tab of tabOrder) {
      const on = tab === this.activeTab;
      const n = items.filter(it => it.tab === tab).length + buttons.filter(b => b.tab === tab).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(on));
      btn.style.cssText = `
        display:block;width:100%;box-sizing:border-box;padding:7px 10px 7px 12px;border:none;
        border-left:2px solid ${on ? t.accent : "transparent"};text-align:left;cursor:pointer;
        background:${on ? t.hoverBg : "transparent"};color:${on ? t.accent : t.textDim};
        font-family:inherit;font-size:11px;line-height:1.3;transition:background .12s;
      `;
      const name = document.createElement("span");
      name.style.cssText = `display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:${on ? 600 : 400};`;
      name.textContent = tab;
      btn.appendChild(name);
      if (n > 0) {
        const count = document.createElement("span");
        count.style.cssText = `display:block;font-size:10px;color:${t.textDim};`;
        count.textContent = `${n} control${n === 1 ? "" : "s"}`;
        btn.appendChild(count);
      }
      if (!on) {
        btn.addEventListener("mouseenter", () => { btn.style.background = t.hoverBg; });
        btn.addEventListener("mouseleave", () => { btn.style.background = "transparent"; });
      }
      btn.addEventListener("click", () => {
        this.activeTab = tab;
        this.render(this.items, this.customRows, this.extraTabs);
        this.cfg.onTabChange?.(tab);
      });
      list.appendChild(btn);
    }
    return list;
  }

  // ── Sections ──

  private buildSection(
    name: string,
    content: { items: ControlItem[]; buttons: PanelButton[]; rows: CustomRow[] },
    bare = false,
  ): HTMLElement {
    const t = this.theme;
    const section = document.createElement("div");
    // A strong line under the heading and under its controls; a quiet one only between two sections.
    const quiet = this.inTab || t.plain;
    if (quiet) section.style.borderBottom = `1px solid ${t.border}`;

    const header = document.createElement("div");
    header.dataset.tektoSection = name;
    header.setAttribute("role", "button");
    header.tabIndex = 0;
    this.fillHeading(header, name, this.inTab);
    if (!bare) section.appendChild(header);

    const body = document.createElement("div");
    body.style.cssText = `padding:${bare || !quiet ? 10 : 0}px ${SECTION_PAD}px 10px;${quiet ? "" : `border-bottom:1px solid ${t.rule};`}`;

    for (const it of content.items) {
      const row = this.buildControl(it);
      if (row) body.appendChild(row);
    }
    for (const r of content.rows) {
      if (r.fullBleed) {
        const wrap = document.createElement("div");
        wrap.style.cssText = `margin:0 -${SECTION_PAD}px;`;
        wrap.appendChild(r.el);
        body.appendChild(wrap);
      } else {
        body.appendChild(r.el);
      }
    }
    for (const b of content.buttons) {
      body.appendChild(this.buildButtonRow(b));
    }
    section.appendChild(body);

    // A section without a heading cannot be folded: always open, and not counted.
    if (bare) return section;
    this.sections.push({ name, el: section, header, body });
    const tab = this.sectionTab;
    const used = () => { this.lastUsed.set(tab, name); };
    body.addEventListener("pointerdown", used);
    body.addEventListener("focusin", used);
    header.addEventListener("click", (e) => this.pressHeading(name, e.shiftKey));
    header.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      this.pressHeading(name, e.shiftKey);
    });
    return section;
  }

  /** A press on a section's heading. `keep` (Shift): leave the other sections as they are. */
  private pressHeading(name: string, keep: boolean): void {
    if (this.aside) {                       // a tab beside the sections is open: back to them, at this one
      this.collapsedGroups.delete(name);
      this.openIn.set(this.sectionTab, new Set([name]));
      this.lastUsed.set(this.sectionTab, name);
      this.showTab(this.sectionTab);
      const s = this.sections.find((x) => x.name === name);
      s?.header.focus({ preventScroll: true });
      s?.el.scrollIntoView({ block: "nearest" });
      return;
    }
    if (!this.oneOpen) {
      if (this.collapsedGroups.delete(name)) this.lastUsed.set(this.sectionTab, name);
      else this.collapsedGroups.add(name);
    } else {
      const open = this.openSections();
      if (open.delete(name)) this.lastUsed.delete(this.sectionTab);
      else {
        if (!keep) open.clear();
        open.add(name);
        this.lastUsed.set(this.sectionTab, name);
      }
      if (open.size) this.allShut.delete(this.sectionTab); else this.allShut.add(this.sectionTab);
    }
    this.paintSections();
    // A section that closed above this one moved it up, possibly out of view.
    this.sections.find(s => s.name === name)?.header.scrollIntoView({ block: "nearest" });
  }

  /** A tab that stands beside the sections is open, so all of them are closed. */
  private get aside(): boolean { return this.flat && this.activeTab !== this.sectionTab; }

  /** The open sections of this tab while one is open at a time: the first to begin with, none once the open one was closed. */
  private openSections(): Set<string> {
    const names = this.sections.map(s => s.name);
    let open = this.openIn.get(this.sectionTab);
    if (!open) this.openIn.set(this.sectionTab, open = new Set());
    for (const n of open) if (!names.includes(n)) open.delete(n);
    // The one the person worked in last stays open when the panel runs out of room.
    const last = this.lastUsed.get(this.sectionTab);
    if (last && names.includes(last) && !open.has(last)) { open.clear(); open.add(last); }
    if (!open.size && names.length && !this.allShut.has(this.sectionTab)) open.add(names[0]);
    return open;
  }

  /** The sections are inside a stacked tab: a level below its heading, and drawn quieter. */
  private get inTab(): boolean { return this.tabHeads.length > 0 && !this.flat; }

  /** The headings hold their place while the controls scroll under them. */
  private held = false;
  /** A heading's background: a shade, and under it the panel's own colour while it is held. */
  private ground(shade = "transparent"): string {
    return this.held ? `linear-gradient(${shade},${shade}),var(--tekto-panel-bg,${this.theme.panelBg})` : shade;
  }

  /** Open and close the sections, and say so on their headings. */
  private paintSections(): void {
    const one = this.aside ? new Set<string>() : this.oneOpen ? this.openSections() : null;
    this.el.dataset.tektoSections = one ? "one" : "all";
    for (const s of this.sections) {
      const open = one ? one.has(s.name) : !this.collapsedGroups.has(s.name);
      s.body.style.display = open ? "" : "none";
      s.header.setAttribute("aria-expanded", String(open));
      s.header.title = open ? "Click to close" : one && !this.aside ? "Click to open; Shift+click keeps the other sections open" : "Click to open";
    }
    this.hold();
  }

  /**
   * While one thing is open at a time, its headings stay in view: those above it at the panel's
   * top and those below it at its bottom, with the open one's controls scrolling between them.
   * Not when they would take more than half of the height.
   */
  private hold(): void {
    const box = this.scroller();
    // In the stack: the sections when they are its rows, and the tabs.
    const rows = [
      ...(this.flat || !this.tabHeads.length ? this.sections.map((s) => ({ el: s.header.getAttribute("aria-expanded") === "true" ? s.header : s.el, head: s.header })) : []),
      ...this.tabHeads.map((h) => ({ el: h.el, head: h.el })),
    ];
    for (const s of this.sections) for (const el of [s.el, s.header]) el.style.position = el.style.top = el.style.bottom = el.style.zIndex = el.style.boxShadow = "";
    const heights = rows.map((r) => r.el.offsetHeight), all = heights.reduce((a, b) => a + b, 0);
    this.held = !!box && all > 0 && (this.oneOpen || this.tabHeads.length > 0) && all <= box.clientHeight / 2;
    let above = 0, top = 0;
    rows.forEach((r, i) => {
      const h = heights[i];
      Object.assign(r.el.style, this.held
        ? { position: "sticky", top: `${above}px`, bottom: `${all - above - h}px`, zIndex: "2", boxShadow: `0 -1px 0 ${this.theme.rule}` }
        : { position: "", top: "", bottom: "", zIndex: "", boxShadow: "" });
      above += h;
      if (r.head.getAttribute("aria-expanded") === "true") top = above;
    });
    for (const h of [...this.sections.map((s) => s.header), ...this.tabHeads.map((x) => x.el)]) h.style.background = this.ground();
    // What scrolls into view, and what holds its own place in a tab (the object list's filter), stops there.
    this.el.style.setProperty("--tekto-held", `${this.held ? top : 0}px`);
    if (box) {
      box.style.scrollPaddingTop = this.held ? `${top}px` : "";
      box.style.scrollPaddingBottom = this.held ? `${all - top}px` : "";
    }
  }

  /** The element the panel scrolls in, if it is in one. */
  private scroller(): HTMLElement | null {
    for (let e: HTMLElement | null = this.el; e && e !== document.body; e = e.parentElement) {
      if (/auto|scroll/.test(getComputedStyle(e).overflowY)) return e;
    }
    return null;
  }

  /**
   * One section open at a time, or all of them? "auto" compares what every section open takes
   * with the height there is; it depends on nothing else, so it cannot flip back and
   * forth. The footer (an app's log) does not count: it grows as the app runs.
   */
  private arrange(): void {
    const mode = this.cfg.sections ?? "auto";
    if (mode !== "auto" || this.sections.length < 2) {
      this.oneOpen = mode === "one" && this.sections.length > 1;
    } else {
      const box = this.scroller();
      for (const s of this.sections) s.body.style.display = "";
      // No height: the panel is folded away or not in the page yet. Then it stays as it was.
      if (box?.clientHeight) {
        // Measured in place: a held heading is not where it lies.
        for (const s of this.sections) s.el.style.position = s.header.style.position = "";
        for (const h of this.tabHeads) h.el.style.position = "";
        const end = this.sections[this.sections.length - 1].el;
        const below = this.tabHeads.reduce((sum, h) => sum + (end.compareDocumentPosition(h.el) & Node.DOCUMENT_POSITION_FOLLOWING ? h.el.offsetHeight : 0), 0);
        const needed = end.getBoundingClientRect().bottom - box.getBoundingClientRect().top + box.scrollTop + below;
        this.oneOpen = needed > box.clientHeight + 1;
      }
    }
    this.paintSections();
  }

  /** Arrange again when the height there is changes: the window, or the panel dragged wider. */
  private watchHeight(): void {
    if (typeof ResizeObserver === "undefined") return;
    let box: HTMLElement | null = null;
    const sizes = this.sizes = new ResizeObserver(() => {
      if (!box && (box = this.scroller())) {
        // Called first when the panel is put into the page. From then on its box is watched and
        // not the panel itself, whose height changes with every section opened. (From the next
        // frame: an outer element taken up in here would be reported as a resize loop.)
        const outer = box;
        sizes.disconnect();
        requestAnimationFrame(() => { if (this.sizes === sizes) sizes.observe(outer); });
      }
      if (box) this.arrange();
    });
    sizes.observe(this.el);
  }

  // ── Individual controls ──

  private buildButtonRow(b: PanelButton): HTMLElement {
    const t = this.theme;
    const row = document.createElement("div");
    row.style.cssText = "margin-bottom:4px;";
    const btn = document.createElement("button");
    btn.textContent = b.label;
    btn.style.cssText = `
      width:100%;padding:7px 10px;border:1px solid ${t.border};border-radius:5px;
      background:transparent;color:${t.textDim};font-family:inherit;font-size:11px;
      cursor:pointer;transition:all .12s;
    `;
    btn.addEventListener("mouseenter", () => { btn.style.background = t.hoverBg; btn.style.borderColor = t.accent; btn.style.color = t.accent; });
    btn.addEventListener("mouseleave", () => { btn.style.background = "transparent"; btn.style.borderColor = t.border; btn.style.color = t.textDim; });
    btn.addEventListener("click", () => this.press(b));
    row.appendChild(btn);
    return row;
  }

  private buildControl(it: ControlItem): HTMLElement | null {
    const def = this.store.getDef(it.key) as ParamDef | undefined;
    if (!def) return null;
    const t = this.theme;

    // Buttons declared in the schema (appShell-style) render as button rows.
    if (def.type === "button") {
      return this.buildButtonRow({ label: def.label ?? it.key, action: def.action, group: it.group });
    }

    const row = document.createElement("div");
    row.dataset.tektoRow = it.key;
    row.className = "tekto-row";
    row.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:5px;min-height:26px;";

    // Tied to its control: a click on it goes there, and a screen reader reads it.
    const id = `${this.id}-${it.key}`;
    const label = document.createElement("label");
    // As written: "Width m" keeps its unit. Only a bare key is tidied ("floorHeight" → "Floor height").
    // The label column gives way to the control (a slider and its value need CONTROL_MIN + the
    // gap) in a narrow panel, down to 40 % of the row; a longer label wraps.
    label.style.cssText = `width:min(var(--tekto-label-w,80px),max(40%,100% - ${CONTROL_MIN + 8}px));flex-shrink:0;font-size:11px;color:${t.textDim};`;
    const text = def.label ?? labelFromKey(it.key);
    label.textContent = text;
    if (def.type !== "vec3") label.htmlFor = id;
    row.appendChild(label);

    switch (def.type) {
      case "float":
      case "int": {
        const step = def.step ?? (def.type === "int" ? 1 : (def.max - def.min) / 100);
        const input = document.createElement("input");
        input.type = "range";
        input.id = id;
        input.min = String(def.min);
        input.max = String(def.max);
        input.step = String(step);
        input.value = String(this.store.get(it.key));
        input.className = "tekto-slider";
        // width:0 + flex: a range input's own minimum width (129 px) must not push its value out of a narrow panel
        input.style.cssText = `flex:1;width:0;min-width:40px;--tekto-track:${t.controlBorder};--tekto-thumb:${it.accent || t.accent};`;

        // The value is a field: a slider is for trying, an exact size is typed.
        const field = numberField({
          theme: t, label: text, value: this.store.get(it.key) as number,
          step, min: def.min, max: def.max, unit: def.unit, integer: def.type === "int",
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key),
        });
        const wide = Math.max(...[def.min, def.max].map((v) => this.textWidth(formatNumber(v, step, def.min), 11)));
        const unitWidth = def.unit ? this.textWidth(def.unit, 11) + 5 : 0;
        field.el.style.width = `${Math.max(VALUE_WIDTH, Math.ceil(wide + unitWidth) + 11)}px`;
        field.el.style.flexShrink = "0";

        input.addEventListener("input", () => {
          this.store.set(it.key, parseFloat(input.value));
        });
        input.addEventListener("change", () => this.cfg.onCommit?.(it.key));
        this.updaters.set(it.key, (v) => {
          input.value = String(v);
          field.set(v);
        });

        row.append(input, field.el);
        break;
      }

      case "number": {
        const field = numberField({
          theme: t, label: text, value: this.store.get(it.key) as number, spinner: true,
          step: def.step ?? 0.1, min: def.min, max: def.max, unit: def.unit,
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key),
        });
        field.input.id = id;
        field.el.style.flex = "1";
        this.updaters.set(it.key, (v) => field.set(v));
        row.appendChild(field.el);
        break;
      }

      case "bool": {
        // Sliding switch — white track with dark knob when ON (the tekto default)
        const wrap = document.createElement("label");
        wrap.style.cssText = "position:relative;width:32px;height:18px;cursor:pointer;flex-shrink:0;";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = id;
        input.checked = !!this.store.get(it.key);
        input.style.cssText = "position:absolute;opacity:0;width:0;height:0;";
        const track = document.createElement("span");
        const knob = document.createElement("span");
        const paint = (on: boolean) => {
          track.style.cssText = `position:absolute;inset:0;border-radius:9px;transition:.2s;background:${on ? t.accent : t.controlBorder};`;
          knob.style.cssText = `position:absolute;left:${on ? "16px" : "2px"};top:2px;width:14px;height:14px;border-radius:50%;background:${on ? t.panelBg : "#ffffff"};transition:.2s;`;
        };
        paint(input.checked);
        track.appendChild(knob);
        wrap.append(input, track);
        input.addEventListener("change", () => {
          paint(input.checked);
          this.store.set(it.key, input.checked);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => { input.checked = !!v; paint(!!v); });
        row.appendChild(wrap);
        break;
      }

      case "select": {
        const select = document.createElement("select");
        select.id = id;
        // width:0 + flex: a select asks for its longest option, which would run out of the panel
        select.style.cssText = `
          flex:1;width:0;min-width:0;text-overflow:ellipsis;padding:4px 8px;background:${t.fieldBg};
          border:1px solid ${t.controlBorder};border-radius:4px;color:inherit;
          font-family:inherit;font-size:11px;cursor:pointer;
        `;
        for (const opt of def.options) {
          const el = document.createElement("option");
          el.value = opt;
          el.textContent = opt;
          if (opt === this.store.get(it.key)) el.selected = true;
          select.appendChild(el);
        }
        select.addEventListener("change", () => {
          this.store.set(it.key, select.value);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => { select.value = v; });
        row.appendChild(select);
        break;
      }

      case "color": {
        const input = document.createElement("input");
        input.type = "color";
        input.id = id;
        input.value = this.store.get(it.key) as string;
        input.style.cssText = `width:32px;height:24px;border:1px solid ${t.controlBorder};border-radius:4px;padding:0;cursor:pointer;background:none;`;
        const valueSpan = document.createElement("span");
        valueSpan.style.cssText = `font-size:11px;color:${t.textDim};`;
        valueSpan.textContent = this.store.get(it.key) as string;
        input.addEventListener("input", () => {
          this.store.set(it.key, input.value);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => { input.value = v; valueSpan.textContent = v; });
        row.append(input, valueSpan);
        break;
      }

      case "string": {
        const input = document.createElement("input");
        input.type = "text";
        input.id = id;
        input.value = (this.store.get(it.key) as string | undefined) ?? "";
        input.placeholder = def.placeholder ?? "";
        input.style.cssText = `
          flex:1;width:0;min-width:0;padding:4px 8px;background:${t.fieldBg};
          border:1px solid ${t.controlBorder};border-radius:4px;color:inherit;
          font-family:inherit;font-size:11px;
        `;
        input.addEventListener("input", () => { this.store.set(it.key, input.value); });
        input.addEventListener("change", () => this.cfg.onCommit?.(it.key));
        this.updaters.set(it.key, (v) => { if (input !== document.activeElement) input.value = v; });
        row.appendChild(input);
        break;
      }

      case "vec3": {
        const at = () => (this.store.get(it.key) as [number, number, number] | undefined) ?? def.default;
        const fields = [0, 1, 2].map((i) => {
          const field = numberField({
            theme: t, label: `${text} ${"xyz"[i]}`, value: at()[i], spinner: true,
            step: def.step ?? 0.1, min: def.min?.[i], max: def.max?.[i],
            onInput: (v) => {
              const next = [...at()] as [number, number, number];
              next[i] = v;
              this.store.set(it.key, next);
            },
            onCommit: () => this.cfg.onCommit?.(it.key),
          });
          if (i === 0) field.input.id = id;
          field.el.style.cssText += "flex:1;width:0;";
          field.el.querySelector(".tekto-arrows")?.remove();        // three in a row: no room for the arrows
          row.appendChild(field.el);
          return field;
        });
        this.updaters.set(it.key, (v) => { for (let i = 0; i < 3; i++) fields[i].set(v[i]); });
        break;
      }
    }

    return row;
  }
}
