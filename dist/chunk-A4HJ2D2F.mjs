import {
  DASH_PATTERNS,
  ParamStore,
  boundsOf,
  createRandom,
  noise,
  pickPrim
} from "./chunk-F5AVBTD6.mjs";
import {
  escapeHtml,
  formatNumber,
  getTheme,
  installAgentBridge,
  numberField,
  plainBundle
} from "./chunk-LB734JTF.mjs";
import {
  MathUtils,
  Vec2
} from "./chunk-PVHANJMH.mjs";

// src/ui/ControlPanel.ts
var DEFAULT_GROUP = "Parameters";
var LABEL_MIN = 56;
var LABEL_MAX = 170;
var CONTROL_MIN = 160;
var CONTROL_MAX = 220;
var VALUE_WIDTH = 54;
var SECTION_PAD = 14;
var SLIDER_STYLE_ID = "tekto-slider-style";
function ensureSliderStyle(doc) {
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
function labelFromKey(key) {
  const words = key.replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
var panels = 0;
var ControlPanel = class {
  constructor(cfg) {
    /** Sets this panel's element ids apart from another's on the page. */
    this.id = `tekto-panel-${++panels}`;
    /** Folded by the person, while all sections may be open. */
    this.collapsedGroups = /* @__PURE__ */ new Set();
    /** The sections with a heading on show now. */
    this.sections = [];
    /** One section open at a time now (see `ControlPanelConfig.sections`). */
    this.oneOpen = false;
    /** Per tab, while one is open at a time: the open sections (more than one after a Shift+click). */
    this.openIn = /* @__PURE__ */ new Map();
    /** Per tab: the section the person opened or used last. */
    this.lastUsed = /* @__PURE__ */ new Map();
    this.sizes = null;
    this.activeTab = "";
    this.activeMenu = "";
    // Rebuilt on each render — current structure + live-DOM value updaters
    this.items = [];
    this.customRows = [];
    this.extraTabs = [];
    this.updaters = /* @__PURE__ */ new Map();
    this.ownTabs = [];
    // ── Width ──
    this.measureCtx = null;
    this.labelWidth = LABEL_MIN;
    this.railWidth = 0;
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
    this.docClick = () => this.closeMenus();
    document.addEventListener("click", this.docClick);
    document.fonts?.ready.then(() => {
      if (this.items.length) {
        this.fitLabels();
        this.arrange();
        this.cfg.onRender?.();
      }
    });
    this.watchHeight();
  }
  /** Empty the panel and stop following the store. */
  dispose() {
    this.unsubStore();
    this.sizes?.disconnect();
    this.sizes = null;
    document.removeEventListener("click", this.docClick);
    this.el.innerHTML = "";
  }
  /** The controls it shows now, as given to `render`: to add some, render these and yours. */
  get controls() {
    return this.items;
  }
  /**
   * Add a tab that stays through every `render` (an object list, a log). Controls in no tab get
   * one of their own beside it, "Parameters", when there are no other tabs. Returns the remove.
   */
  addTab(tab) {
    this.ownTabs.push(tab);
    this.render(this.items, this.customRows, this.extraTabs);
    return () => {
      this.ownTabs = this.ownTabs.filter((x) => x !== tab);
      this.render(this.items, this.customRows, this.extraTabs);
    };
  }
  /** Go to a tab by its name. */
  showTab(name) {
    if (name === this.activeTab) return;
    this.activeTab = name;
    this.render(this.items, this.customRows, this.extraTabs);
    this.cfg.onTabChange?.(name);
  }
  /** Nothing has a tab but the tabs added by `addTab`: then what has none is in "Parameters". */
  get loneTab() {
    return this.ownTabs.length > 0 && !this.extraTabs.length && ![...this.items, ...this.cfg.getButtons?.() ?? [], ...this.customRows].some((x) => x.tab);
  }
  /** Rebuild the panel DOM for a new control structure. */
  render(items, customRows = [], extraTabs = []) {
    this.items = items;
    this.customRows = customRows;
    this.extraTabs = extraTabs;
    this.updaters.clear();
    this.sections = [];
    this.el.innerHTML = "";
    this.railWidth = 0;
    const t = this.theme;
    let buttons = this.cfg.getButtons?.() ?? [];
    if (this.loneTab) {
      const homed = (x) => x.menu ? x : { ...x, tab: DEFAULT_GROUP };
      items = items.map(homed);
      buttons = buttons.map(homed);
      customRows = customRows.map(homed);
    }
    extraTabs = [...extraTabs, ...this.ownTabs];
    const menuNames = [];
    for (const it of items) if (it.menu && !menuNames.includes(it.menu)) menuNames.push(it.menu);
    for (const b of buttons) if (b.menu && !menuNames.includes(b.menu)) menuNames.push(b.menu);
    if (menuNames.length > 0) this.el.appendChild(this.buildMenuBar(menuNames, items, buttons));
    const tabOrder = [];
    for (const it of items) if (it.tab && !tabOrder.includes(it.tab)) tabOrder.push(it.tab);
    for (const b of buttons) if (b.tab && !tabOrder.includes(b.tab)) tabOrder.push(b.tab);
    for (const r of customRows) if (r.tab && !tabOrder.includes(r.tab)) tabOrder.push(r.tab);
    for (const et of extraTabs) if (!tabOrder.includes(et.name)) tabOrder.push(et.name);
    const hasTabs = tabOrder.length > 1;
    if (hasTabs && (!this.activeTab || !tabOrder.includes(this.activeTab))) {
      this.activeTab = tabOrder[0];
    }
    const pinnedItems = hasTabs ? items.filter((it) => !it.tab && !it.menu) : [];
    const pinnedButtons = hasTabs ? buttons.filter((b) => !b.tab && !b.menu) : [];
    if (pinnedItems.length || pinnedButtons.length) {
      const strip = document.createElement("div");
      strip.style.cssText = `padding:4px 8px 2px 8px;border-bottom:1px solid ${t.border};`;
      for (const it of pinnedItems) {
        const row = this.buildControl(it);
        if (row) strip.appendChild(row);
      }
      for (const b of pinnedButtons) strip.appendChild(this.buildButtonRow(b));
      this.el.appendChild(strip);
    }
    const side = hasTabs && this.cfg.tabs === "side";
    let body = this.el;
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
    } else if (hasTabs) this.el.appendChild(this.buildTabBar(tabOrder));
    const activeExtra = hasTabs ? extraTabs.find((et) => et.name === this.activeTab) : void 0;
    const inTab = (tab, menu) => !menu && (hasTabs ? !!tab && tab === this.activeTab : true);
    const groups = /* @__PURE__ */ new Map();
    const groupOf = (name) => {
      const g = name || DEFAULT_GROUP;
      if (!groups.has(g)) groups.set(g, { items: [], buttons: [], rows: [] });
      return groups.get(g);
    };
    for (const it of items) if (inTab(it.tab, it.menu)) groupOf(it.group).items.push(it);
    for (const b of buttons) if (inTab(b.tab, b.menu)) groupOf(b.group).buttons.push(b);
    for (const r of customRows) if (inTab(r.tab)) groupOf(r.group).rows.push(r);
    let first = true;
    for (const [name, content] of groups) {
      body.appendChild(this.buildSection(name, content, first && name === DEFAULT_GROUP));
      first = false;
    }
    if (activeExtra) {
      const host = document.createElement("div");
      activeExtra.render(host);
      body.appendChild(host);
    }
    body.appendChild(this.footer);
    this.fitLabels();
    this.arrange();
    this.cfg.onRender?.();
  }
  /** The width of `text` in the panel's font at `px`, in CSS pixels. */
  textWidth(text, px) {
    this.measureCtx ?? (this.measureCtx = document.createElement("canvas").getContext("2d"));
    if (!this.measureCtx) return text.length * px * 0.6;
    this.measureCtx.font = `${px}px ${this.theme.font}`;
    return this.measureCtx.measureText(text).width;
  }
  /** Size the label column to the longest label of any tab (between LABEL_MIN and LABEL_MAX; longer ones wrap). */
  fitLabels() {
    let w = LABEL_MIN;
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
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
  preferredWidth() {
    let control = CONTROL_MIN;
    let lone = 0;
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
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
  /** Push a value into a live control without going through the store. */
  applyValue(key, value) {
    this.updaters.get(key)?.(value);
  }
  /** Go to a control: its tab, its section, into view, with the keyboard on it. False if the panel has none for `key`. */
  reveal(key) {
    const it = this.items.find((i) => i.key === key && !i.menu);
    if (!it) return false;
    const tab = it.tab ?? (this.loneTab ? DEFAULT_GROUP : void 0);
    if (tab) this.showTab(tab);
    const s = this.sections.find((x) => x.name === (it.group || DEFAULT_GROUP));
    if (s && s.header.getAttribute("aria-expanded") === "false") this.pressHeading(s.name, false);
    const el = document.getElementById(`${this.id}-${key}`);
    const row = el?.closest("[data-tekto-row]");
    if (!el || !row) return !!s;
    row.scrollIntoView({ block: "nearest" });
    el.focus({ preventScroll: true });
    row.animate?.([{ background: this.theme.hoverBg }, { background: this.theme.hoverBg, offset: 0.6 }, { background: "transparent" }], { duration: 1200 });
    return true;
  }
  /** What is in the panel, for a search: its controls (`run` goes there) and its buttons (`run` presses them). */
  find() {
    const where = (tab, group) => [tab, group].filter((x) => x && x !== DEFAULT_GROUP).join(" \u203A ") || void 0;
    const out = [];
    for (const it of this.items) {
      const def = this.store.getDef(it.key);
      if (!def || it.menu) continue;
      const label = def.label ?? labelFromKey(it.key);
      out.push({ label, group: where(it.tab, it.group), run: () => {
        if (def.type === "button") {
          def.action();
          this.cfg.onAction?.();
        } else this.reveal(it.key);
      } });
    }
    for (const b of this.cfg.getButtons?.() ?? []) out.push({ label: b.label, group: where(b.tab, b.group), run: () => this.press(b) });
    return out;
  }
  /** Press a button as it is now: a sketch declares its buttons anew on every run. */
  press(b) {
    const now = (this.cfg.getButtons?.() ?? []).find((c) => c.label === b.label && c.group === b.group && c.menu === b.menu) ?? b;
    now.action();
    if (!now.display) this.cfg.onAction?.();
  }
  closeMenus() {
    this.activeMenu = "";
    this.el.querySelectorAll("[data-menu-dropdown]").forEach((d) => {
      d.style.display = "none";
    });
    this.el.querySelectorAll("[data-menu-btn]").forEach((b) => {
      b.style.color = this.theme.textDim;
    });
  }
  // ── Menu bar ──
  buildMenuBar(menuNames, items, buttons) {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;flex-wrap:wrap;padding:0 7px;border-bottom:1px solid ${t.border};flex-shrink:0;position:relative;`;
    for (const menuName of menuNames) {
      const btn = document.createElement("button");
      btn.dataset.menuBtn = menuName;
      btn.textContent = menuName + " \u25BE";
      btn.style.cssText = `
        padding:8px 7px;border:none;background:transparent;white-space:nowrap;
        color:${t.textDim};font-family:inherit;font-size:11px;font-weight:500;
        cursor:pointer;transition:color .12s;
      `;
      btn.addEventListener("mouseenter", () => {
        btn.style.color = t.accent;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.color = this.activeMenu === menuName ? t.accent : t.textDim;
      });
      const dropdown = document.createElement("div");
      dropdown.dataset.menuDropdown = menuName;
      dropdown.style.cssText = `
        display:none;position:fixed;z-index:1000;overflow-y:auto;
        min-width:160px;background:${t.popupBg};
        border:1px solid ${t.border};border-radius:4px;padding:4px 0;
        box-shadow:0 4px 16px rgba(0,0,0,.4);
      `;
      const menuItems = items.filter((it) => it.menu === menuName);
      const menuButtons = buttons.filter((b) => b.menu === menuName);
      for (const it of menuItems) {
        const def = this.store.getDef(it.key);
        if (!def) continue;
        if (def.type === "select") {
          const opts = def.options ?? [];
          const rows = [];
          for (const opt of opts) {
            const row2 = document.createElement("div");
            row2.style.cssText = `display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;font-size:11px;color:${t.textDim};transition:background .1s;`;
            const check2 = document.createElement("span");
            check2.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
            check2.textContent = this.store.get(it.key) === opt ? "\u2713" : " ";
            const lbl2 = document.createElement("span");
            lbl2.textContent = opt;
            row2.append(check2, lbl2);
            row2.addEventListener("mouseenter", () => {
              row2.style.background = t.hoverBg;
            });
            row2.addEventListener("mouseleave", () => {
              row2.style.background = "transparent";
            });
            row2.addEventListener("click", (e) => {
              e.stopPropagation();
              this.store.set(it.key, opt);
              for (const r of rows) r.check.textContent = r.opt === opt ? "\u2713" : " ";
              this.cfg.onCommit?.(it.key);
            });
            rows.push({ opt, check: check2 });
            dropdown.appendChild(row2);
          }
          this.updaters.set(it.key, (v) => {
            for (const r of rows) r.check.textContent = r.opt === v ? "\u2713" : " ";
          });
          continue;
        }
        if (def.type !== "bool") continue;
        const row = document.createElement("div");
        row.style.cssText = `
          display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;
          font-size:11px;color:${t.textDim};transition:background .1s;
        `;
        const check = document.createElement("span");
        check.style.cssText = `width:12px;text-align:center;color:${t.accent};font-size:10px;`;
        check.textContent = this.store.get(it.key) ? "\u2713" : " ";
        const lbl = document.createElement("span");
        lbl.textContent = def.label ?? it.key;
        row.append(check, lbl);
        row.addEventListener("mouseenter", () => {
          row.style.background = t.hoverBg;
        });
        row.addEventListener("mouseleave", () => {
          row.style.background = "transparent";
        });
        row.addEventListener("click", (e) => {
          e.stopPropagation();
          this.store.set(it.key, !this.store.get(it.key));
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          check.textContent = v ? "\u2713" : " ";
        });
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
        row.addEventListener("mouseenter", () => {
          row.style.background = t.hoverBg;
          row.style.color = t.accent;
        });
        row.addEventListener("mouseleave", () => {
          row.style.background = "transparent";
          row.style.color = t.textDim;
        });
        const btnLabel = b.label, btnMenu = b.menu, btnGroup = b.group;
        row.addEventListener("click", () => {
          this.closeMenus();
          const current2 = (this.cfg.getButtons?.() ?? []).find((cb) => cb.label === btnLabel && cb.menu === btnMenu && cb.group === btnGroup);
          current2?.action();
          if (!current2?.display) this.cfg.onAction?.();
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
          dropdown.style.maxHeight = `${Math.max(120, window.innerHeight - r.bottom - 8)}px`;
          dropdown.style.left = `${Math.max(4, Math.min(r.left, window.innerWidth - dropdown.offsetWidth - 4))}px`;
          btn.style.color = t.accent;
        }
      });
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
  getActiveTab() {
    return this.activeTab;
  }
  buildTabBar(tabOrder) {
    const t = this.theme;
    const bar = document.createElement("div");
    bar.style.cssText = `display:flex;border-bottom:1px solid ${t.border};flex-shrink:0;`;
    for (const tab of tabOrder) {
      const btn = document.createElement("button");
      btn.textContent = tab;
      const isActive = tab === this.activeTab;
      btn.style.cssText = `
        flex:1;padding:9px 4px;border:none;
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
  buildTabList(tabOrder, items, buttons) {
    const t = this.theme;
    const list = document.createElement("nav");
    list.dataset.tektoTabs = "side";
    let w = 0;
    for (const tab of tabOrder) w = Math.max(w, this.textWidth(tab, 11));
    this.railWidth = Math.min(Math.max(Math.ceil(w) + 26, 72), 160);
    list.style.cssText = `flex:0 0 ${this.railWidth}px;box-sizing:border-box;padding:6px 0;border-right:1px solid ${t.border};`;
    for (const tab of tabOrder) {
      const on = tab === this.activeTab;
      const n = items.filter((it) => it.tab === tab).length + buttons.filter((b) => b.tab === tab).length;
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
        btn.addEventListener("mouseenter", () => {
          btn.style.background = t.hoverBg;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.background = "transparent";
        });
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
  buildSection(name, content, bare = false) {
    const t = this.theme;
    const section = document.createElement("div");
    section.style.cssText = `border-bottom:1px solid ${t.border};`;
    const header = document.createElement("div");
    header.dataset.tektoSection = name;
    header.setAttribute("role", "button");
    header.tabIndex = 0;
    header.style.cssText = `
      padding:10px 14px 10px 12px;border-left:2px solid transparent;cursor:pointer;
      user-select:none;transition:background .1s;
    `;
    header.addEventListener("mouseenter", () => {
      header.style.background = t.hoverBg;
    });
    header.addEventListener("mouseleave", () => {
      header.style.background = this.headingGround(header);
    });
    const title = document.createElement("span");
    title.style.cssText = "font-size:11px;";
    title.textContent = name;
    header.appendChild(title);
    if (!bare) section.appendChild(header);
    const body = document.createElement("div");
    body.style.cssText = `padding:${bare ? 10 : 0}px ${SECTION_PAD}px 10px;`;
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
    if (bare) return section;
    this.sections.push({ name, el: section, header, title, body });
    const tab = this.activeTab;
    const used = () => {
      this.lastUsed.set(tab, name);
    };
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
  pressHeading(name, keep) {
    if (!this.oneOpen) {
      if (this.collapsedGroups.delete(name)) this.lastUsed.set(this.activeTab, name);
      else this.collapsedGroups.add(name);
    } else {
      const open = this.openSections();
      if (keep && open.has(name)) {
        if (open.size > 1) {
          open.delete(name);
          this.lastUsed.delete(this.activeTab);
        }
      } else {
        if (!keep) open.clear();
        open.add(name);
        this.lastUsed.set(this.activeTab, name);
      }
    }
    this.paintSections();
    this.sections.find((s) => s.name === name)?.header.scrollIntoView({ block: "nearest" });
  }
  /** The open sections of this tab while one is open at a time: never none. */
  openSections() {
    const names = this.sections.map((s) => s.name);
    let open = this.openIn.get(this.activeTab);
    if (!open) this.openIn.set(this.activeTab, open = /* @__PURE__ */ new Set());
    for (const n of open) if (!names.includes(n)) open.delete(n);
    const last = this.lastUsed.get(this.activeTab);
    if (last && names.includes(last) && !open.has(last)) {
      open.clear();
      open.add(last);
    }
    if (!open.size && names.length) open.add(names[0]);
    return open;
  }
  /** A closed heading lies a shade back, as a tab behind the open one. */
  headingGround(header) {
    return header.getAttribute("aria-expanded") === "true" ? "transparent" : this.theme.isDark ? "rgba(0,0,0,.22)" : "rgba(0,0,0,.045)";
  }
  /**
   * The headings are tabs, one under the other: the open one is bright and joined to its
   * controls, the others lie behind it. One open at a time, it is marked as the tabs on the side are.
   */
  paintSections() {
    const t = this.theme, one = this.oneOpen ? this.openSections() : null;
    this.el.dataset.tektoSections = one ? "one" : "all";
    for (const s of this.sections) {
      const open = one ? one.has(s.name) : !this.collapsedGroups.has(s.name);
      s.body.style.display = open ? "" : "none";
      s.header.setAttribute("aria-expanded", String(open));
      s.header.style.background = this.headingGround(s.header);
      s.header.style.borderLeftColor = one && open ? t.accent : "transparent";
      s.title.style.color = open ? one ? t.accent : t.text : t.textDim;
      s.title.style.fontWeight = open ? "600" : "500";
      s.header.title = one ? open ? "" : "Shift+click keeps the other sections open" : open ? "Click to fold" : "Click to open";
    }
  }
  /** The element the panel scrolls in, if it is in one. */
  scroller() {
    for (let e = this.el; e && e !== document.body; e = e.parentElement) {
      if (/auto|scroll/.test(getComputedStyle(e).overflowY)) return e;
    }
    return null;
  }
  /**
   * One section open at a time, or all of them? "auto" compares what every section open takes
   * with the height there is; it depends on nothing else, so it cannot flip back and
   * forth. The footer (an app's log) does not count: it grows as the app runs.
   */
  arrange() {
    const mode = this.cfg.sections ?? "auto";
    if (mode !== "auto" || this.sections.length < 2) {
      this.oneOpen = mode === "one" && this.sections.length > 1;
    } else {
      const box = this.scroller();
      for (const s of this.sections) s.body.style.display = "";
      if (box?.clientHeight) {
        const last = this.sections[this.sections.length - 1].el.getBoundingClientRect().bottom;
        const needed = last - box.getBoundingClientRect().top + box.scrollTop;
        this.oneOpen = needed > box.clientHeight + 1;
      }
    }
    this.paintSections();
  }
  /** Arrange again when the height there is changes: the window, or the panel dragged wider. */
  watchHeight() {
    if (typeof ResizeObserver === "undefined" || (this.cfg.sections ?? "auto") !== "auto") return;
    let box = null;
    const sizes = this.sizes = new ResizeObserver(() => {
      if (!box && (box = this.scroller())) {
        const outer = box;
        sizes.disconnect();
        requestAnimationFrame(() => {
          if (this.sizes === sizes) sizes.observe(outer);
        });
      }
      if (box) this.arrange();
    });
    sizes.observe(this.el);
  }
  // ── Individual controls ──
  buildButtonRow(b) {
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
    btn.addEventListener("mouseenter", () => {
      btn.style.background = t.hoverBg;
      btn.style.borderColor = t.accent;
      btn.style.color = t.accent;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "transparent";
      btn.style.borderColor = t.border;
      btn.style.color = t.textDim;
    });
    btn.addEventListener("click", () => this.press(b));
    row.appendChild(btn);
    return row;
  }
  buildControl(it) {
    const def = this.store.getDef(it.key);
    if (!def) return null;
    const t = this.theme;
    if (def.type === "button") {
      return this.buildButtonRow({ label: def.label ?? it.key, action: def.action, group: it.group });
    }
    const row = document.createElement("div");
    row.dataset.tektoRow = it.key;
    row.className = "tekto-row";
    row.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:5px;min-height:26px;";
    const id = `${this.id}-${it.key}`;
    const label = document.createElement("label");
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
        input.style.cssText = `flex:1;width:0;min-width:40px;--tekto-track:${t.controlBorder};--tekto-thumb:${it.accent || t.accent};`;
        const field = numberField({
          theme: t,
          label: text,
          value: this.store.get(it.key),
          step,
          min: def.min,
          max: def.max,
          unit: def.unit,
          integer: def.type === "int",
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key)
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
          theme: t,
          label: text,
          value: this.store.get(it.key),
          spinner: true,
          step: def.step ?? 0.1,
          min: def.min,
          max: def.max,
          unit: def.unit,
          onInput: (v) => this.store.set(it.key, v),
          onCommit: () => this.cfg.onCommit?.(it.key)
        });
        field.input.id = id;
        field.el.style.flex = "1";
        this.updaters.set(it.key, (v) => field.set(v));
        row.appendChild(field.el);
        break;
      }
      case "bool": {
        const wrap = document.createElement("label");
        wrap.style.cssText = "position:relative;width:32px;height:18px;cursor:pointer;flex-shrink:0;";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = id;
        input.checked = !!this.store.get(it.key);
        input.style.cssText = "position:absolute;opacity:0;width:0;height:0;";
        const track = document.createElement("span");
        const knob = document.createElement("span");
        const paint = (on) => {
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
        this.updaters.set(it.key, (v) => {
          input.checked = !!v;
          paint(!!v);
        });
        row.appendChild(wrap);
        break;
      }
      case "select": {
        const select = document.createElement("select");
        select.id = id;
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
        this.updaters.set(it.key, (v) => {
          select.value = v;
        });
        row.appendChild(select);
        break;
      }
      case "color": {
        const input = document.createElement("input");
        input.type = "color";
        input.id = id;
        input.value = this.store.get(it.key);
        input.style.cssText = `width:32px;height:24px;border:1px solid ${t.controlBorder};border-radius:4px;padding:0;cursor:pointer;background:none;`;
        const valueSpan = document.createElement("span");
        valueSpan.style.cssText = `font-size:11px;color:${t.textDim};`;
        valueSpan.textContent = this.store.get(it.key);
        input.addEventListener("input", () => {
          this.store.set(it.key, input.value);
          this.cfg.onCommit?.(it.key);
        });
        this.updaters.set(it.key, (v) => {
          input.value = v;
          valueSpan.textContent = v;
        });
        row.append(input, valueSpan);
        break;
      }
      case "string": {
        const input = document.createElement("input");
        input.type = "text";
        input.id = id;
        input.value = this.store.get(it.key) ?? "";
        input.placeholder = def.placeholder ?? "";
        input.style.cssText = `
          flex:1;width:0;min-width:0;padding:4px 8px;background:${t.fieldBg};
          border:1px solid ${t.controlBorder};border-radius:4px;color:inherit;
          font-family:inherit;font-size:11px;
        `;
        input.addEventListener("input", () => {
          this.store.set(it.key, input.value);
        });
        input.addEventListener("change", () => this.cfg.onCommit?.(it.key));
        this.updaters.set(it.key, (v) => {
          if (input !== document.activeElement) input.value = v;
        });
        row.appendChild(input);
        break;
      }
      case "vec3": {
        const at = () => this.store.get(it.key) ?? def.default;
        const fields = [0, 1, 2].map((i) => {
          const field = numberField({
            theme: t,
            label: `${text} ${"xyz"[i]}`,
            value: at()[i],
            spinner: true,
            step: def.step ?? 0.1,
            min: def.min?.[i],
            max: def.max?.[i],
            onInput: (v) => {
              const next = [...at()];
              next[i] = v;
              this.store.set(it.key, next);
            },
            onCommit: () => this.cfg.onCommit?.(it.key)
          });
          if (i === 0) field.input.id = id;
          field.el.style.cssText += "flex:1;width:0;";
          field.el.querySelector(".tekto-arrows")?.remove();
          row.appendChild(field.el);
          return field;
        });
        this.updaters.set(it.key, (v) => {
          for (let i = 0; i < 3; i++) fields[i].set(v[i]);
        });
        break;
      }
    }
    return row;
  }
};

// src/ui/Commands.ts
var isMacPlatform = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
function keyMatches(binding, e, mac = isMacPlatform()) {
  const parts = binding.split("+").map((s) => s.trim()).filter(Boolean);
  const key = binding.endsWith("++") ? "+" : parts.pop();
  if (!key) return false;
  const want = { meta: false, ctrl: false, alt: false, shift: false };
  for (const m of parts) {
    const k = m.toLowerCase();
    if (k === "mod") mac ? want.meta = true : want.ctrl = true;
    else if (k === "meta" || k === "cmd") want.meta = true;
    else if (k === "ctrl" || k === "control") want.ctrl = true;
    else if (k === "alt" || k === "option") want.alt = true;
    else if (k === "shift") want.shift = true;
  }
  if (e.metaKey !== want.meta || e.ctrlKey !== want.ctrl || e.altKey !== want.alt) return false;
  const letterOrNamed = key.length > 1 || /^[a-z0-9]$/i.test(key);
  if (letterOrNamed && e.shiftKey !== want.shift) return false;
  return e.key.length === 1 ? e.key.toLowerCase() === key.toLowerCase() : e.key === key;
}
function formatKeys(binding, mac = isMacPlatform()) {
  const parts = binding.split("+").map((s) => s.trim()).filter(Boolean);
  const key = binding.endsWith("++") ? "+" : parts.pop() ?? "";
  const has = (...names) => parts.some((p) => names.includes(p.toLowerCase()));
  const named = mac ? { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Delete: "\u2326", Backspace: "\u232B", Escape: "\u238B", Enter: "\u21A9" } : { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Escape: "Esc" };
  const k = named[key] ?? (key.length === 1 ? key.toUpperCase() : key);
  if (mac) {
    return (has("ctrl", "control") ? "\u2303" : "") + (has("alt", "option") ? "\u2325" : "") + (has("shift") ? "\u21E7" : "") + (has("mod", "meta", "cmd") ? "\u2318" : "") + k;
  }
  const mods = [has("mod", "ctrl", "control") && "Ctrl", has("meta", "cmd") && "Win", has("alt", "option") && "Alt", has("shift") && "Shift"].filter(Boolean);
  return [...mods, k].join("+");
}
function typing(target) {
  const el = target;
  if (!el || typeof el.tagName !== "string") return false;
  return el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
}
function viewCommands(view) {
  const v = (id, label) => ({ id: `view.${id}`, label, group: "View", run: () => view.setView(id) });
  return [
    { id: "view.fitAll", label: "Frame all", group: "View", run: () => view.fitAll() },
    v("top", "Plan (top)"),
    v("front", "Front"),
    v("right", "Right"),
    v("back", "Back"),
    v("left", "Left"),
    v("iso", "Iso"),
    {
      id: "view.toggleProjection",
      label: "Perspective / orthographic",
      group: "View",
      run: () => view.setProjection(view.projection === "perspective" ? "orthographic" : "perspective")
    },
    ...view.setHiddenLineInverse ? [{
      id: "view.hiddenLineInverse",
      label: "Hidden line: paper / inverse",
      group: "View",
      run: () => view.setHiddenLineInverse(!view.hiddenLineInverse)
    }] : []
  ];
}
var Commands = class {
  constructor() {
    this.byId = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
    this.errorListeners = /* @__PURE__ */ new Set();
  }
  /** Add commands (an id already there is replaced). Returns a function that removes them. */
  add(commands) {
    const list = Array.isArray(commands) ? commands : [commands];
    for (const c of list) {
      if (!c.id || typeof c.run !== "function") throw new Error(`Commands.add: a command needs an id and run(), got ${JSON.stringify(c)}`);
      this.byId.set(c.id, c);
    }
    this.emit();
    return () => {
      for (const c of list) if (this.byId.get(c.id) === c) this.byId.delete(c.id);
      this.emit();
    };
  }
  remove(id) {
    if (this.byId.delete(id)) this.emit();
  }
  get(id) {
    return this.byId.get(id);
  }
  has(id) {
    return this.byId.has(id);
  }
  /** Every command, in the order added, with its keys and whether it can run now. */
  list() {
    return [...this.byId.values()].map((c) => ({
      id: c.id,
      label: c.label,
      group: c.group,
      keys: c.keys === void 0 ? [] : typeof c.keys === "string" ? [c.keys] : [...c.keys],
      enabled: this.canRun(c)
    }));
  }
  /** Run a command by id. False if there is none or it can't run now. */
  async run(id) {
    const c = this.byId.get(id);
    if (!c || !this.canRun(c)) return false;
    await c.run();
    return true;
  }
  /**
   * Run a command because a person asked (a menu, a key, the search): nothing to wait for. If it
   * fails, the error goes to the console and to whoever listens (`onError`: an app says so).
   */
  launch(id) {
    const c = this.byId.get(id);
    if (!c || !this.canRun(c)) return;
    const failed = (err) => {
      console.error(`command ${c.id}:`, err);
      for (const l of this.errorListeners) l(c, err);
    };
    try {
      void Promise.resolve(c.run()).catch(failed);
    } catch (err) {
      failed(err);
    }
  }
  /** Hear when a launched command fails. Returns the unsubscribe. */
  onError(cb) {
    this.errorListeners.add(cb);
    return () => {
      this.errorListeners.delete(cb);
    };
  }
  /** Does this key event press this binding, on this platform? */
  pressed(binding, e) {
    return keyMatches(binding, e);
  }
  /** The command a key event presses, if any (and enabled). */
  match(e, mac) {
    for (const c of this.byId.values()) {
      const keys = c.keys === void 0 ? [] : typeof c.keys === "string" ? [c.keys] : c.keys;
      if (keys.some((k) => keyMatches(k, e, mac)) && this.canRun(c)) return c;
    }
    return void 0;
  }
  /**
   * Run commands from their keys on `target`: the window (default), or an element, which hears
   * only the keys typed while focus is inside it. Keys typed into a field stay with the field;
   * a matched key's default is prevented. Returns the unbind.
   */
  bindKeys(target = window) {
    const onKey = (ev) => {
      const e = ev;
      if (e.defaultPrevented || typing(e.target)) return;
      const c = this.match(e);
      if (!c) return;
      e.preventDefault();
      this.launch(c.id);
    };
    target.addEventListener("keydown", onKey);
    return () => target.removeEventListener("keydown", onKey);
  }
  /** Hear when commands are added or removed. Returns the unsubscribe. */
  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }
  canRun(c) {
    try {
      return c.enabled ? c.enabled() !== false : true;
    } catch {
      return false;
    }
  }
  emit() {
    for (const l of this.listeners) l();
  }
};

// src/ui/touch.ts
var isTouch = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
var HOLD_MS = 500;
var SLACK_PX = 8;
function longPress(el, fn) {
  const fingers = /* @__PURE__ */ new Set();
  let timer = 0, from = { x: 0, y: 0 }, quietUntil = 0;
  const stop = () => {
    if (timer) clearTimeout(timer);
    timer = 0;
  };
  const down = (e) => {
    if (e.pointerType !== "touch") return;
    fingers.add(e.pointerId);
    stop();
    if (fingers.size > 1) return;
    from = { x: e.clientX, y: e.clientY };
    const target = e.target;
    timer = window.setTimeout(() => {
      timer = 0;
      if (fn(from, target) !== false) quietUntil = Infinity;
    }, HOLD_MS);
  };
  const move = (e) => {
    if (timer && Math.hypot(e.clientX - from.x, e.clientY - from.y) > SLACK_PX) stop();
  };
  const up = (e) => {
    if (!fingers.delete(e.pointerId)) return;
    stop();
    if (quietUntil === Infinity) quietUntil = performance.now() + 400;
  };
  const quiet = (e) => {
    if (performance.now() < quietUntil) {
      e.preventDefault();
      e.stopPropagation();
    } else if (e.type === "contextmenu") stop();
  };
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  el.addEventListener("click", quiet, true);
  el.addEventListener("contextmenu", quiet, true);
  return () => {
    stop();
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    el.removeEventListener("click", quiet, true);
    el.removeEventListener("contextmenu", quiet, true);
  };
}

// src/ui/menu.ts
var current = null;
function popupMenu(entries, at, opts = {}) {
  current?.();
  const t = opts.theme ?? getTheme();
  const before = document.activeElement;
  const el = document.createElement("div");
  el.setAttribute("role", "menu");
  if (opts.label) el.setAttribute("aria-label", opts.label);
  el.tabIndex = -1;
  el.style.cssText = `position:fixed;z-index:100000;box-sizing:border-box;min-width:200px;max-width:min(420px,calc(100vw - 8px));max-height:calc(100vh - 8px);
    overflow-y:auto;padding:4px;background:${t.popupBg};border:1px solid ${t.controlBorder};border-radius:6px;outline:none;
    box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".45" : ".16"});font:12px ${t.font};color:${t.text};user-select:none;`;
  const ticks = entries.some((e) => e !== "-" && e.checked !== void 0);
  const rows = [];
  let active = -1;
  const light = (i, focus = true) => {
    if (rows[active]) rows[active].el.style.background = "transparent";
    active = i;
    const row = rows[i];
    if (!row) return;
    row.el.style.background = t.hoverBg;
    if (focus) {
      row.el.focus({ preventScroll: true });
      row.el.scrollIntoView({ block: "nearest" });
    }
  };
  let rule = false;
  for (const e of entries) {
    if (e === "-") {
      rule = rows.length > 0 || el.childElementCount > 0;
      continue;
    }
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
    b.setAttribute("role", e.checked === void 0 ? "menuitem" : "menuitemcheckbox");
    if (e.checked !== void 0) b.setAttribute("aria-checked", String(e.checked));
    if (e.id) b.dataset.command = e.id;
    b.setAttribute("aria-label", e.label);
    b.disabled = !on;
    b.style.cssText = `display:flex;width:100%;align-items:center;gap:24px;padding:${isTouch() ? "11px 12px" : "6px 10px"};border:0;border-radius:4px;outline:none;
      background:transparent;color:${on ? t.text : t.textFaint};opacity:${on ? 1 : 0.55};font:inherit;text-align:left;cursor:${on ? "pointer" : "default"};`;
    const label = document.createElement("span");
    label.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    label.textContent = e.label;
    if (ticks) {
      const tick = document.createElement("span");
      tick.textContent = e.checked ? "\u2713" : "";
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
  const outside = (e) => {
    if (!el.contains(e.target) && !opts.anchor?.contains(e.target)) close(false);
  };
  const leave = () => close(false);
  const run = (item) => {
    close();
    const failed = (err) => opts.onError ? opts.onError(item, err) : console.error(`${item.label}:`, err);
    try {
      void Promise.resolve(item.run()).catch(failed);
    } catch (err) {
      failed(err);
    }
  };
  el.addEventListener("contextmenu", (e) => e.preventDefault());
  el.addEventListener("keydown", (e) => {
    e.stopPropagation();
    const n = rows.length;
    const step = (d) => {
      if (n) light(((active < 0 ? d > 0 ? -1 : 0 : active) + d + n) % n);
    };
    if (e.key === "Escape" || e.key === "Tab") close();
    else if (e.key === "ArrowDown") step(1);
    else if (e.key === "ArrowUp") step(-1);
    else if (e.key === "Home") light(0);
    else if (e.key === "End") light(n - 1);
    else if (e.key === "Enter" || e.key === " ") {
      if (rows[active]) run(rows[active].item);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") opts.onSide?.(e.key === "ArrowLeft" ? -1 : 1);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const c = e.key.toLowerCase();
      for (let k = 1; k <= n; k++) {
        const i = (Math.max(active, -1) + k) % n;
        if (rows[i].item.label.toLowerCase().startsWith(c)) {
          light(i);
          break;
        }
      }
    } else return;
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

// src/ui/MenuBar.ts
var STANDARD = ["File", "Edit", "View"];
function menuOf(c) {
  if (c.group) return c.group;
  const head = c.id.includes(".") ? c.id.slice(0, c.id.indexOf(".")) : "tools";
  return head.charAt(0).toUpperCase() + head.slice(1);
}
var familyOf = (id) => id.split(".").length > 2 ? id.slice(0, id.lastIndexOf(".")) : "";
function menuBar(commands, opts = {}) {
  const t = opts.theme ?? getTheme();
  const el = document.createElement("nav");
  el.dataset.tektoMenubar = "";
  el.setAttribute("aria-label", "Menus");
  el.style.cssText = `display:flex;align-items:center;gap:2px;font:12px ${t.font};user-select:none;`;
  let open = null;
  let signature = "";
  const close = () => {
    open?.close();
  };
  const show = (name, btn) => {
    close();
    const entries = [];
    let family = null;
    for (const c of commands.list()) {
      if (menuOf(c) !== name) continue;
      const fam = familyOf(c.id);
      if (family !== null && fam !== family) entries.push("-");
      family = fam;
      entries.push({ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) });
    }
    const r = btn.getBoundingClientRect();
    const menu = popupMenu(entries, { x: r.left, y: r.bottom + 2 }, {
      theme: t,
      label: name,
      anchor: btn,
      onClose: () => {
        btn.style.background = "transparent";
        btn.style.color = t.textDim;
        btn.setAttribute("aria-expanded", "false");
        if (open?.name === name) open = null;
      },
      onSide: (d) => {
        const all = [...el.querySelectorAll("[data-menu]")];
        const next = all[(all.indexOf(btn) + d + all.length) % all.length];
        show(next.dataset.menu, next);
      }
    });
    menu.el.dataset.tektoMenu = name;
    btn.style.background = t.hoverBg;
    btn.style.color = t.accent;
    btn.setAttribute("aria-expanded", "true");
    open = { name, close: menu.close };
  };
  const render = () => {
    const list = commands.list();
    const names = [];
    for (const c of list) {
      const m = menuOf(c);
      if (!names.includes(m)) names.push(m);
    }
    names.sort((a, b) => {
      const ia = STANDARD.indexOf(a), ib = STANDARD.indexOf(b);
      return (ia < 0 ? STANDARD.length : ia) - (ib < 0 ? STANDARD.length : ib);
    });
    const sig = names.join("|");
    if (sig === signature) return;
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
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (open?.name === name) close();
        else show(name, btn);
      });
      btn.addEventListener("mouseenter", () => {
        if (open && open.name !== name) show(name, btn);
      });
      el.appendChild(btn);
    }
    if (opts.onSearch) {
      const b = document.createElement("button");
      b.type = "button";
      b.title = `Find a command or a control (${formatKeys("Mod+K")})`;
      b.setAttribute("aria-label", "Find a command");
      b.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 5 5"/></svg>`;
      b.style.cssText = `display:flex;flex:none;align-items:center;padding:${isTouch() ? "9px" : "5px 8px"};border:0;border-radius:4px;background:transparent;color:${t.textDim};cursor:pointer;`;
      b.addEventListener("click", () => opts.onSearch());
      el.appendChild(b);
    }
  };
  let pending = 0;
  const off = commands.onChange(() => {
    if (!pending) pending = requestAnimationFrame(() => {
      pending = 0;
      render();
    });
  });
  render();
  return {
    el,
    dispose() {
      off();
      if (pending) cancelAnimationFrame(pending);
      close();
      el.remove();
    }
  };
}
function menuSlot(own) {
  return own ?? document.querySelector("[data-tekto-menu-slot]");
}

// src/ui/CommandPalette.ts
function matchScore(query, label, group = "") {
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
      const initials = l.split(/[^\p{L}\p{N}]+/u).map((p) => p[0] ?? "").join("");
      if (w.length < 2 || !initials.includes(w)) return 0;
      score += 3;
    }
  }
  return score + 1 / (1 + l.length);
}
var LIMIT = 60;
function commandPalette(commands, opts = {}) {
  const t = opts.theme ?? getTheme();
  const keys = opts.keys === void 0 ? "Mod+K" : opts.keys;
  let shown = null;
  const recent = [];
  const open = () => {
    if (shown) return;
    const before = document.activeElement;
    const listed = commands.list();
    const more = (opts.more?.() ?? []).filter((m) => !listed.some((c) => c.label === m.label));
    const all = [
      ...listed.map((c) => ({ id: c.id, label: c.label, group: c.group, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) })),
      ...more.map((m) => ({ ...m, enabled: true }))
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
    let rows = [], active = 0;
    const light = (i, scroll = true) => {
      if (rows[active]) {
        rows[active].el.style.background = "transparent";
        rows[active].el.setAttribute("aria-selected", "false");
      }
      active = i;
      const r = rows[i];
      if (!r) {
        input.removeAttribute("aria-activedescendant");
        return;
      }
      r.el.style.background = t.hoverBg;
      r.el.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", r.el.id);
      if (scroll) r.el.scrollIntoView({ block: "nearest" });
    };
    const run = (r) => {
      if (!r.enabled) return;
      const name = r.id ?? `${r.group}/${r.label}`;
      if (recent.includes(name)) recent.splice(recent.indexOf(name), 1);
      recent.unshift(name);
      close();
      try {
        void Promise.resolve(r.run()).catch((e) => console.error(`${r.label}:`, e));
      } catch (e) {
        console.error(`${r.label}:`, e);
      }
    };
    const fill = () => {
      const q = input.value.trim();
      const rank = (r) => {
        const i = recent.indexOf(r.id ?? `${r.group}/${r.label}`);
        return i < 0 ? Infinity : i;
      };
      const found = q ? all.map((r) => ({ r, s: matchScore(q, r.label, r.group) - (r.enabled ? 0 : 0.5) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.r) : [...all].sort((a, b) => rank(a) === rank(b) ? 0 : rank(a) - rank(b));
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
        el.addEventListener("pointermove", () => {
          if (active !== i) light(i, false);
        });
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
    veil.addEventListener("pointerdown", (e) => {
      if (e.target === veil) close();
    });
    veil.addEventListener("keydown", (e) => {
      e.stopPropagation();
      const n = rows.length;
      if (e.key === "Escape" || e.key === "Tab" || keys && commands.pressed(keys, e)) close();
      else if (e.key === "ArrowDown") light(n ? (active + 1) % n : 0);
      else if (e.key === "ArrowUp") light(n ? (active + n - 1) % n : 0);
      else if (e.key === "Enter" && !e.isComposing) {
        if (rows[active]) run(rows[active].row);
      } else return;
      e.preventDefault();
    });
    document.body.appendChild(veil);
    shown = { el: veil, close };
    fill();
    input.focus();
  };
  const target = opts.target ?? window;
  const onKey = (ev) => {
    const e = ev;
    if (!keys || e.defaultPrevented || !commands.pressed(keys, e) || commands.match(e)) return;
    e.preventDefault();
    open();
  };
  target.addEventListener("keydown", onKey);
  return {
    open,
    close: () => shown?.close(),
    get isOpen() {
      return !!shown;
    },
    dispose() {
      target.removeEventListener("keydown", onKey);
      shown?.close();
    }
  };
}

// src/ui/messages.ts
var RED = "#e5484d";
var stack = null;
var live = /* @__PURE__ */ new Map();
function message(text, opts = {}) {
  const t = opts.theme ?? getTheme();
  const error = opts.kind === "error";
  const same2 = `${opts.kind ?? "info"}|${text}|${opts.action?.label ?? ""}`;
  const seconds = opts.seconds ?? (error || opts.action ? 8 : 4);
  if (live.has(same2) && !opts.action) {
    live.get(same2).again();
    return () => {
    };
  }
  if (!stack?.isConnected) {
    stack = document.createElement("div");
    stack.dataset.tektoMessages = "";
    stack.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100002;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(560px,calc(100vw - 24px));pointer-events:none;";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.setAttribute("role", error ? "alert" : "status");
  el.style.cssText = `pointer-events:auto;display:flex;align-items:center;gap:12px;max-width:100%;box-sizing:border-box;padding:9px 8px 9px 14px;
    background:${t.popupBg};color:${t.text};border:1px solid ${error ? RED : t.controlBorder};border-radius:7px;
    box-shadow:0 6px 22px rgba(0,0,0,${t.isDark ? ".5" : ".18"});font:12px/1.45 ${t.font};`;
  const said = document.createElement("span");
  said.textContent = text;
  said.style.cssText = "min-width:0;overflow-wrap:anywhere;";
  el.appendChild(said);
  const button = (label, run, name = label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", name);
    b.style.cssText = `flex:none;padding:3px 9px;border:1px solid ${label === "\xD7" ? "transparent" : t.controlBorder};border-radius:5px;background:transparent;color:${label === "\xD7" ? t.textDim : t.accent};font:inherit;cursor:pointer;`;
    b.addEventListener("pointerenter", () => {
      b.style.background = t.hoverBg;
    });
    b.addEventListener("pointerleave", () => {
      b.style.background = "transparent";
    });
    b.addEventListener("click", run);
    el.appendChild(b);
  };
  let timer;
  const gone = () => {
    clearTimeout(timer);
    el.remove();
    live.delete(same2);
  };
  const again = () => {
    clearTimeout(timer);
    if (seconds > 0) timer = setTimeout(gone, seconds * 1e3);
  };
  if (opts.action) {
    const { label, run } = opts.action;
    button(label, () => {
      gone();
      void Promise.resolve(run()).catch((e) => console.error(`${label}:`, e));
    });
  }
  button("\xD7", gone, "Close");
  el.addEventListener("pointerenter", () => clearTimeout(timer));
  el.addEventListener("pointerleave", again);
  live.set(same2, { again });
  stack.appendChild(el);
  while (stack.childElementCount > 4) stack.firstElementChild.querySelector("button[aria-label=Close]").click();
  again();
  return gone;
}
function dialog(o, none, build) {
  const t = o.theme ?? getTheme();
  return new Promise((resolve) => {
    const d = document.createElement("dialog");
    d.dataset.tektoDialog = "";
    d.setAttribute("aria-label", o.title);
    d.style.cssText = `margin:auto;box-sizing:border-box;width:min(400px,calc(100vw - 24px));padding:18px;border:1px solid ${t.controlBorder};border-radius:9px;
      background:${t.popupBg};color:${t.text};font:12px/1.5 ${t.font};box-shadow:0 14px 44px rgba(0,0,0,${t.isDark ? ".6" : ".22"});`;
    const form = document.createElement("form");
    form.method = "dialog";
    form.noValidate = true;
    const title = document.createElement("div");
    title.textContent = o.title;
    title.style.cssText = `font-size:14px;font-weight:600;color:${t.accent};overflow-wrap:anywhere;`;
    form.appendChild(title);
    if (o.text) {
      const p = document.createElement("div");
      p.textContent = o.text;
      p.style.cssText = `margin-top:6px;color:${t.textDim};white-space:pre-line;`;
      form.appendChild(p);
    }
    const { value, focus } = build(form, t);
    const foot = document.createElement("div");
    foot.style.cssText = "display:flex;justify-content:flex-end;gap:8px;margin-top:18px;";
    const button = (label, type, css) => {
      const b = document.createElement("button");
      b.type = type;
      b.textContent = label;
      b.style.cssText = `padding:6px 14px;border-radius:5px;font:inherit;font-weight:500;cursor:pointer;outline-offset:2px;outline-color:${t.accent};${css}`;
      foot.appendChild(b);
      return b;
    };
    const cancel = button(o.cancel ?? "Cancel", "button", `border:1px solid ${t.controlBorder};background:transparent;color:${t.text};`);
    const ok = button(o.ok ?? "OK", "submit", o.danger ? `border:1px solid ${RED};background:${RED};color:#fff;` : `border:1px solid ${t.accent};background:${t.accent};color:${t.isDark ? "#1e1e1e" : "#fff"};`);
    form.appendChild(foot);
    d.appendChild(form);
    let answer = none;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = value();
      if (v === void 0) return;
      answer = v;
      d.close();
    });
    cancel.addEventListener("click", () => d.close());
    d.addEventListener("pointerdown", (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
    d.addEventListener("keydown", (e) => e.stopPropagation());
    d.addEventListener("close", () => {
      d.remove();
      resolve(answer);
    });
    document.body.appendChild(d);
    d.showModal();
    (focus ?? (o.danger ? cancel : ok)).focus();
  });
}
function confirmDialog(opts) {
  return dialog(opts, false, () => ({ value: () => true }));
}
function promptDialog(opts) {
  return dialog(opts, null, (form, t) => {
    const l = document.createElement("label");
    l.style.cssText = `display:block;margin-top:14px;color:${t.textDim};`;
    if (opts.label) l.append(opts.label);
    const input = document.createElement("input");
    input.type = "text";
    input.value = opts.value ?? "";
    input.placeholder = opts.placeholder ?? "";
    if (!opts.label) input.setAttribute("aria-label", opts.title);
    input.style.cssText = `display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:7px 9px;border:1px solid ${t.controlBorder};border-radius:5px;
      background:${t.fieldBg};color:${t.accent};font:13px ${t.font};outline:none;`;
    input.addEventListener("focus", () => {
      input.style.borderColor = t.accent;
    });
    input.addEventListener("blur", () => {
      input.style.borderColor = t.controlBorder;
    });
    const wrong = document.createElement("div");
    wrong.setAttribute("role", "alert");
    wrong.style.cssText = `min-height:18px;margin-top:4px;color:${t.isDark ? "#ff8a8e" : "#b4232a"};`;
    l.append(input);
    form.append(l, wrong);
    input.addEventListener("input", () => {
      wrong.textContent = "";
    });
    queueMicrotask(() => input.select());
    return {
      focus: input,
      value: () => {
        const bad = opts.check?.(input.value);
        if (bad) {
          wrong.textContent = bad;
          input.focus();
          return void 0;
        }
        return input.value;
      }
    };
  });
}

// src/ui/ParamHistory.ts
var same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
var ParamHistory = class {
  constructor(store, limit = 200) {
    this.store = store;
    this.limit = limit;
    this.past = [];
    this.future = [];
    this.applying = false;
    this.last = this.snapshot();
  }
  snapshot() {
    return JSON.parse(JSON.stringify(this.store.getAll() ?? {}));
  }
  /** Controls that appeared since (a sketch declared them) start from their current value: no step. */
  adopt() {
    const now = this.snapshot();
    for (const k of Object.keys(now)) if (!(k in this.last)) this.last[k] = now[k];
  }
  /** Whether the values differ from the last step (a change made in code, not yet committed). */
  dirty(now = this.snapshot()) {
    return Object.keys(now).some((k) => k in this.last && !same(now[k], this.last[k]));
  }
  /** A change is complete: one undo step, if anything differs from the last one. */
  commit() {
    if (this.applying) return;
    const now = this.snapshot();
    const changed = this.dirty(now);
    this.adopt();
    if (!changed) return;
    this.past.push(this.last);
    if (this.past.length > this.limit) this.past.shift();
    this.future = [];
    this.last = { ...this.last, ...now };
  }
  canUndo() {
    return this.past.length > 0 || this.dirty();
  }
  canRedo() {
    return this.future.length > 0;
  }
  undo() {
    this.commit();
    const target = this.past.pop();
    if (!target) return;
    this.future.push(this.last);
    this.restore(target);
  }
  redo() {
    this.commit();
    const target = this.future.pop();
    if (!target) return;
    this.past.push(this.last);
    this.restore(target);
  }
  restore(target) {
    this.apply(target);
    this.last = { ...this.last, ...target };
  }
  /** Write a snapshot's values back; controls that no longer exist are left out. */
  apply(target) {
    this.applying = true;
    try {
      for (const [k, v] of Object.entries(target)) {
        if (this.store.has(k) && !same(this.store.get(k), v)) this.store.set(k, v);
      }
    } finally {
      this.applying = false;
    }
  }
  /** The Edit menu's Undo and Redo, with their keys. */
  commands() {
    return [
      { id: "edit.undo", label: "Undo", keys: "Mod+Z", group: "Edit", run: () => this.undo(), enabled: () => this.canUndo() },
      { id: "edit.redo", label: "Redo", keys: ["Shift+Mod+Z", "Mod+Y"], group: "Edit", run: () => this.redo(), enabled: () => this.canRedo() }
    ];
  }
};

// src/app/panelFrame.ts
var MIN_WIDTH = 180;
var MAX_WIDTH = 800;
var NARROW = 600;
var SHEET_AUTO = 0.42;
var SHEET_MIN = 90;
var SHEET_MAX = 0.8;
var FOLDED_INSET = 32;
function ensureFoldedStyle() {
  if (document.getElementById("tekto-panel-folded")) return;
  const style = document.createElement("style");
  style.id = "tekto-panel-folded";
  const folded = "[data-tekto-panel=folded]:not([data-tekto-narrow])";
  style.textContent = `${folded} [data-tekto-viewer-header]{padding-left:${FOLDED_INSET}px !important}${folded} [data-tekto-shading-bar]:not([data-tekto-viewer-header]){margin-left:${FOLDED_INSET - 6}px}[data-tekto-narrow] .tekto-live{display:none}[data-tekto-narrow] .tekto-titlebar{padding:0 8px !important;gap:4px !important}[data-tekto-narrow] .tekto-markup-word{display:none}`;
  document.head.appendChild(style);
}
var PANEL_TOP_H = 34;
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
  }
}
function panelFrame(o) {
  const { root, panelEl, theme: t } = o;
  const widthKey = `tekto.panelWidth.${o.storageKey}`;
  const foldKey = `tekto.panelCollapsed.${o.storageKey}`;
  const clamp = (w) => Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, Math.round(w)));
  const dragged = parseInt(read(widthKey) ?? "", 10);
  let chosen = Number.isFinite(dragged) ? clamp(dragged) : null;
  let folded = read(foldKey) === "1";
  const defaultWidth = () => clamp(o.width === "auto" ? o.preferred?.() ?? 260 : o.width);
  let width = chosen ?? defaultWidth();
  const heightKey = `tekto.panelHeight.${o.storageKey}`;
  const isNarrow = () => root.clientWidth > 0 && root.clientWidth < NARROW && root.clientHeight > root.clientWidth;
  let narrow = isNarrow();
  const draggedHeight = parseInt(read(heightKey) ?? "", 10);
  let chosenHeight = Number.isFinite(draggedHeight) ? draggedHeight : null;
  let needed = 0;
  const sheetHeight = () => {
    if (chosenHeight !== null) return Math.round(Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_MAX, chosenHeight)));
    return Math.round(Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_AUTO, needed || Infinity)));
  };
  const measure = () => {
    needed = Math.max(needed, PANEL_TOP_H + [...panelEl.children].reduce((h, c) => h + c.offsetHeight, 0));
  };
  const wide = { position: panelEl.style.position, column: panelEl.style.gridColumn, row: panelEl.style.gridRow };
  const handle = document.createElement("div");
  handle.title = "Drag to resize the panel \xB7 double-click to reset";
  const idle = "transparent", hover = t.isDark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.25)";
  handle.style.cssText = `position:absolute;top:${o.top}px;bottom:0;width:6px;cursor:col-resize;z-index:10;background:${idle};transition:background .15s;`;
  handle.addEventListener("mouseenter", () => {
    handle.style.background = hover;
  });
  handle.addEventListener("mouseleave", () => {
    handle.style.background = idle;
  });
  handle.addEventListener("dblclick", () => {
    chosen = null;
    write(widthKey, null);
    width = defaultWidth();
    apply();
  });
  handle.style.touchAction = "none";
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const x0 = e.clientX, w0 = width;
    follow(e, "col-resize", (ev) => {
      chosen = width = clamp(w0 + ev.clientX - x0);
      write(widthKey, String(width));
      apply();
    });
  });
  function follow(e, cursor, move) {
    const mine = (ev) => {
      if (ev.pointerId === e.pointerId) move(ev);
    };
    const up = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      document.removeEventListener("pointermove", mine);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      document.body.style.cursor = "";
    };
    document.body.style.cursor = cursor;
    document.addEventListener("pointermove", mine);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  }
  const top = document.createElement("div");
  top.dataset.tektoPanelTop = "";
  const named = !!o.title;
  top.style.cssText = `
    position:absolute; left:0; top:${o.top}px; height:${PANEL_TOP_H}px; box-sizing:border-box; z-index:9;
    display:flex; align-items:center; padding:0 32px 0 14px; overflow:hidden; user-select:none;
    background:var(--tekto-panel-bg, ${t.panelBg}); border-right:1px solid var(--tekto-panel-border, ${t.border});
    border-bottom:1px solid ${t.plain && !named ? "transparent" : `var(--tekto-panel-border, ${t.border})`};
  `;
  const name = document.createElement("span");
  name.textContent = o.title ?? "";
  name.title = o.title ?? "";
  name.style.cssText = t.plain ? `font:600 13px/1 ${t.font};color:${t.text};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;` : `font:600 12px/1 ${t.font};color:${t.textDim};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;`;
  top.appendChild(name);
  panelEl.style.marginTop = `${PANEL_TOP_H}px`;
  panelEl.dataset.tektoControls = "";
  panelEl.style.background = `var(--tekto-panel-bg, ${t.panelBg})`;
  panelEl.style.borderRightColor = `var(--tekto-panel-border, ${t.border})`;
  const chevron = document.createElement("button");
  chevron.type = "button";
  chevron.dataset.tektoPanelFold = "";
  chevron.style.cssText = `
    position:absolute; top:${o.top + (PANEL_TOP_H - 24) / 2}px; width:20px; height:24px; z-index:11; padding:0;
    display:flex; align-items:center; justify-content:center; cursor:pointer;
    font:13px/1 ui-monospace,monospace; border-radius:4px;
    border:1px solid ${t.controlBorder}; background:${t.panelBg}; color:${t.accent};
  `;
  const fold = (to) => {
    folded = to;
    write(foldKey, folded ? "1" : "0");
    apply();
  };
  chevron.addEventListener("click", () => fold(!folded));
  top.addEventListener("pointerdown", (e) => {
    if (!narrow || e.button !== 0) return;
    e.preventDefault();
    const y0 = e.clientY, h0 = folded ? PANEL_TOP_H : sheetHeight();
    let moved = false;
    follow(e, "row-resize", (ev) => {
      const dy = y0 - ev.clientY;
      if (!moved && Math.abs(dy) < 5) return;
      moved = true;
      if (h0 + dy < SHEET_MIN * 0.75) {
        if (!folded) fold(true);
        return;
      }
      chosenHeight = Math.max(SHEET_MIN, Math.min(root.clientHeight * SHEET_MAX, h0 + dy));
      write(heightKey, String(Math.round(chosenHeight)));
      if (folded) fold(false);
      else apply();
    });
    const tap = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      document.removeEventListener("pointerup", tap);
      if (!moved) fold(!folded);
    };
    document.addEventListener("pointerup", tap);
  });
  const isEmpty = () => !panelEl.textContent?.trim() && !panelEl.querySelector("input,button,select,textarea,canvas,svg,img");
  let empty = isEmpty();
  ensureFoldedStyle();
  const sheet = () => {
    root.dataset.tektoNarrow = "";
    root.style.boxSizing = "border-box";
    root.style.gridTemplateColumns = "0px minmax(0,1fr)";
    const st = panelEl.style;
    st.position = "absolute";
    st.gridColumn = st.gridRow = "auto";
    st.left = st.right = st.bottom = "0";
    st.marginTop = "0";
    st.borderRightWidth = "0";
    if (!folded && !empty) {
      st.height = "auto";
      measure();
    }
    const h = empty ? 0 : folded ? PANEL_TOP_H : sheetHeight();
    st.height = `${Math.max(0, h - PANEL_TOP_H)}px`;
    root.style.paddingBottom = `${h}px`;
    top.style.display = empty ? "none" : "flex";
    Object.assign(top.style, { width: "100%", top: "auto", bottom: `${h - PANEL_TOP_H}px`, borderTop: `1px solid var(--tekto-panel-border, ${t.border})`, cursor: "row-resize", touchAction: "none", zIndex: "24" });
    Object.assign(chevron.style, { left: "auto", right: "8px", top: "auto", bottom: `${h - PANEL_TOP_H + (PANEL_TOP_H - 24) / 2}px`, width: "32px", transform: "none", zIndex: "25" });
    handle.style.display = "none";
  };
  const column = () => {
    delete root.dataset.tektoNarrow;
    root.style.boxSizing = root.style.paddingBottom = "";
    const st = panelEl.style;
    st.position = wide.position;
    st.gridColumn = wide.column;
    st.gridRow = wide.row;
    st.left = st.right = st.bottom = st.height = "";
    st.marginTop = `${PANEL_TOP_H}px`;
    st.borderRightWidth = "1px";
    Object.assign(top.style, { top: `${o.top}px`, bottom: "", borderTop: "", cursor: "", touchAction: "", zIndex: "9" });
    Object.assign(chevron.style, { right: "", top: `${o.top + (PANEL_TOP_H - 24) / 2}px`, bottom: "", width: "20px" });
  };
  const apply = () => {
    root.style.gridTemplateColumns = `${empty || folded ? 0 : width}px 1fr`;
    root.dataset.tektoPanel = empty ? "none" : folded ? "folded" : "open";
    panelEl.style.display = folded || empty ? "none" : "";
    chevron.style.display = empty ? "none" : "flex";
    top.style.display = empty || folded ? "none" : "flex";
    top.style.width = `${width}px`;
    chevron.style.zIndex = folded ? "30" : "11";
    handle.style.display = folded || empty ? "none" : "";
    handle.style.left = `${width - 3}px`;
    chevron.style.left = `${folded ? 6 : width - 26}px`;
    if (narrow) sheet();
    else if (root.dataset.tektoNarrow !== void 0) column();
    chevron.innerHTML = `<span style="display:block;transform:rotate(${narrow ? -90 : 0}deg)">${folded ? "\u203A" : "\u2039"}</span>`;
    chevron.title = folded ? "Show the panel" : "Hide the panel";
    chevron.setAttribute("aria-label", chevron.title);
    chevron.setAttribute("aria-expanded", String(!folded));
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      o.onResize?.();
    });
  };
  root.append(top, handle, chevron);
  apply();
  const sync = () => {
    const now = isEmpty(), more = narrow && !folded && chosenHeight === null ? needed : 0;
    if (more) measure();
    if (now !== empty || needed > more && more) {
      empty = now;
      apply();
    }
  };
  const sizes = new ResizeObserver(() => {
    const now = isNarrow();
    if (now !== narrow || now && root.clientHeight !== lastHeight) {
      narrow = now;
      lastHeight = root.clientHeight;
      apply();
    }
  });
  let lastHeight = root.clientHeight;
  sizes.observe(root);
  let queued = 0;
  const watch = new MutationObserver(() => {
    if (!queued) queued = requestAnimationFrame(() => {
      queued = 0;
      sync();
    });
  });
  watch.observe(panelEl, { childList: true, subtree: true, characterData: true });
  return {
    fit() {
      sync();
      if (chosen !== null || o.width !== "auto") return;
      const w = defaultWidth();
      if (w !== width) {
        width = w;
        apply();
      }
    },
    dispose() {
      watch.disconnect();
      sizes.disconnect();
      if (queued) cancelAnimationFrame(queued);
      top.remove();
      handle.remove();
      chevron.remove();
      if (narrow) column();
      panelEl.style.marginTop = "";
    }
  };
}

// src/app/appTools.ts
var reason = (e) => e instanceof Error ? e.message : String(e);
function appTools(o) {
  const { commands, theme } = o;
  const palette = commandPalette(commands, { theme, keys: o.keys ? "Mod+K" : null, target: o.keys ?? void 0, more: () => o.panel()?.find() ?? [] });
  const bar = o.menuHost ? menuBar(commands, { theme, onSearch: () => palette.open() }) : null;
  if (bar) o.menuHost.appendChild(bar.el);
  const offError = commands.onError((c, err) => {
    message(`${c.label.replace(/…$/, "")}: ${reason(err)}`, { kind: "error", theme });
  });
  let build = null;
  let menu = null;
  const openMenu = (id, at, point, extra = []) => {
    const { renderer, scene } = o.view;
    const object = id ? scene.get(id) : void 0;
    const hit = object ? { id: object.id, object, ...point ? { point } : {}, ...object.key ? { key: object.key } : {} } : null;
    const entry = (e) => {
      if (typeof e !== "string" || e === "-") return [e];
      const c = commands.list().find((x) => x.id === e);
      if (!c) throw new Error(`contextMenu: there is no command "${e}"`);
      return [{ id: c.id, label: c.label, keys: c.keys[0], enabled: c.enabled, run: () => commands.launch(c.id) }];
    };
    const own = (build?.(hit) ?? []).flatMap(entry);
    menu = popupMenu([
      ...own,
      ...extra,
      "-",
      ...viewEntries(renderer, scene, hit),
      "-",
      { label: "Find a command\u2026", keys: "Mod+K", run: () => palette.open() }
    ], at, {
      theme,
      label: "View",
      onError: (item, err) => {
        console.error(`${item.label}:`, err);
        message(`${item.label}: ${reason(err)}`, { kind: "error", theme });
      }
    });
  };
  const offMenu = o.view?.renderer.onContextMenu((id, at) => {
    queueMicrotask(() => openMenu(id, at, id ? o.view.renderer.hitAt(at.x, at.y)?.point : void 0));
  });
  return {
    setContextMenu(b) {
      build = b;
    },
    openMenu: (id, at, extra) => {
      if (o.view) openMenu(id, at, void 0, extra);
    },
    dispose() {
      offMenu?.();
      offError();
      menu?.close();
      palette.dispose();
      bar?.dispose();
    }
  };
}
function meant(renderer, scene, hit) {
  const lit = renderer.highlighted;
  const nameOf = (id) => scene.get(id)?.key ?? id;
  const name = hit && (hit.key ?? hit.id);
  const names = new Set(!name || lit.some((id) => nameOf(id) === name) ? lit.map(nameOf) : [name]);
  const ids = scene.all().filter((x) => names.has(x.key ?? x.id)).map((x) => x.id);
  const parts = scene.all().flatMap((x) => x.key && scene.parentsOf(x.key).some((k) => names.has(k)) ? [x.key] : []);
  return { names: [.../* @__PURE__ */ new Set([...names, ...parts])], ids };
}
var only = (renderer, scene, names) => {
  const keep = new Set(names);
  renderer.setHidden(new Set(scene.all().map((x) => x.key ?? x.id).filter((n) => !keep.has(n))));
};
function viewEntries(renderer, scene, hit) {
  const showAll = renderer.hidden.length ? [{ label: "Show all", run: () => renderer.setHidden([]) }] : [];
  if (!hit) {
    return [
      { label: "Frame all", run: () => renderer.fitAll() },
      ...showAll,
      "-",
      { label: "Plan (top)", run: () => renderer.setView("top", { animate: true }) },
      { label: "Iso", run: () => renderer.setView("iso", { animate: true }) }
    ];
  }
  const { names, ids } = meant(renderer, scene, hit);
  return [
    { label: "Frame", run: () => renderer.fitTo(ids) },
    // An object without a record is made anew by the next run: hiding it would not hold.
    ...hit.key ? [
      { label: "Hide", run: () => renderer.setHidden([...renderer.hidden, ...names]) },
      { label: "Show only this", run: () => only(renderer, scene, names) }
    ] : [],
    ...showAll
  ];
}
function hideCommands(renderer, scene) {
  const some = () => renderer.highlighted.length > 0;
  return [
    { id: "view.hideSelected", label: "Hide selected", group: "View", enabled: some, run: () => renderer.setHidden([...renderer.hidden, ...meant(renderer, scene, null).names]) },
    { id: "view.showOnlySelected", label: "Show only selected", group: "View", enabled: some, run: () => only(renderer, scene, meant(renderer, scene, null).names) },
    { id: "view.showAll", label: "Show all", group: "View", enabled: () => renderer.hidden.length > 0, run: () => renderer.setHidden([]) }
  ];
}

// src/app/Sketch2D.ts
function sketch2d(fn, config) {
  return new Sketch2DInstance(fn, config ?? {});
}
var Sketch2DInstance = class {
  constructor(fn, config) {
    this.logColors = ["", ""];
    this._logHtml = "";
    // Param model: values in the ParamStore, placement in `items` — rendered
    // by the shared ControlPanel.
    this.store = new ParamStore({});
    /** What the sketch can do, with its keys: Undo and Redo over its controls, to begin with. */
    this.commands = new Commands();
    this.history = new ParamHistory(this.store);
    this.menus = null;
    this.unbindKeys = null;
    this.items = /* @__PURE__ */ new Map();
    this.buttons = [];
    this.logs = [];
    this.bridge = null;
    this.drawFn = null;
    this.animateFn = null;
    this.pointerDownFns = [];
    this.pointerMoveFns = [];
    this.pointerUpFns = [];
    this.continuous = false;
    this.drawQueued = 0;
    /** Handle name → its position, and the `x, y` it was declared with (it follows those until dragged). */
    this.handleState = /* @__PURE__ */ new Map();
    /** The handles this run declared, in order. */
    this.handleList = [];
    this.dragging = null;
    this._prevFingerprint = "";
    this._baseLogCount = 0;
    this._onceRan = [];
    this._onceSeq = 0;
    this.rng = createRandom();
    this.disposed = false;
    this.startTime = performance.now();
    this.lastTime = performance.now();
    this.rerunTimer = 0;
    this._running = false;
    // Input state
    this._mouseX = 0;
    this._mouseY = 0;
    this._mousePressed = false;
    this.fn = fn;
    this.config = config;
    if (typeof config.container === "string") {
      this.container = document.querySelector(config.container);
    } else if (config.container) {
      this.container = config.container;
    } else {
      this.container = document.body;
    }
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.buildDOM();
    this.wireInput();
    this.runSketch();
    this.startLoop();
    this.bridge = installAgentBridge({
      owner: this,
      harness: "sketch2d",
      store: this.store,
      commands: this.commands,
      snapshot: (opts) => plainBundle({
        ...opts,
        title: this.config.title ?? "sketch2d",
        harness: "sketch2d",
        png: this.canvas.toDataURL("image/png"),
        viewport: { width: this.canvas.clientWidth, height: this.canvas.clientHeight },
        context: {
          params: this.store.getAll(),
          // The body's lines plus this frame's: keep the latest value per label.
          logs: [...new Map(this.logs.map((l) => [l.label, { ...l }])).values()],
          errors: this.bridge?.errors() ?? []
        }
      })
    });
  }
  // ── DOM ──
  buildDOM() {
    const paper = this.config.style === "paper";
    const t = getTheme(paper ? "paper" : this.config.theme);
    const inShell = this.container.dataset.shell != null;
    const showHeader = this.config.showHeader ?? (!paper && !inShell);
    const headerH = showHeader ? 44 : 0;
    const root = document.createElement("div");
    root.style.cssText = `
      display:grid; grid-template-columns:280px 1fr; grid-template-rows:${showHeader ? "44px " : ""}1fr;
      height:100%; width:100%; overflow:hidden; position:relative;
      background:${t.bg}; color:${t.text};
      font-family:${t.font};
    `;
    let menuHost = null;
    if (showHeader) {
      const header = document.createElement("div");
      header.className = "tekto-titlebar";
      header.style.cssText = `
        grid-column:1/-1; display:flex; align-items:center; padding:0 16px; gap:12px;
        background:${t.panelBg}; border-bottom:1px solid ${t.border};
      `;
      header.innerHTML = `
        <span style="font-weight:600;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${t.accent}">
          &#x2B21; ${escapeHtml(this.config.title ?? "Tekto Sketch2D")}
        </span>
        <span class="tekto-live" style="font-size:10px;padding:2px 6px;border-radius:3px;
          background:${t.hoverBg};color:${t.accent}">2D</span>
      `;
      root.appendChild(header);
      menuHost = header;
    }
    this.commands.add(this.history.commands());
    const keys = this.config.keys ?? "page";
    if (keys === "app") {
      root.tabIndex = -1;
      root.style.outline = "none";
    }
    if (keys) this.unbindKeys = this.commands.bindKeys(keys === "app" ? root : window);
    const slot = paper ? null : menuSlot(menuHost);
    this.menus = appTools({ commands: this.commands, theme: t, panel: () => this.panel, menuHost: slot, keys: !keys ? null : keys === "app" ? root : window });
    this.panelEl = document.createElement("div");
    this.panelEl.style.cssText = `
      grid-column:1; grid-row:${showHeader ? 2 : 1}; overflow-y:auto; overflow-x:hidden; padding:0;
      background:${t.panelBg}; border-right:1px solid ${t.border};
    `;
    root.appendChild(this.panelEl);
    let frame = null;
    this.panel = new ControlPanel({
      store: this.store,
      theme: t,
      getButtons: () => this.buttons,
      onAction: () => this.scheduleRerun(),
      onCommit: () => this.history.commit(),
      // a finished change: one undo step
      tabs: this.config.tabs,
      sections: this.config.sections,
      onRender: () => frame?.fit()
    });
    this.panelEl.appendChild(this.panel.el);
    this.store.onChange(() => this.scheduleRerun());
    const view = document.createElement("div");
    view.style.cssText = `grid-column:2;grid-row:${showHeader ? 2 : 1};display:flex;flex-direction:column;min-width:0;min-height:0;`;
    const vpWrap = document.createElement("div");
    vpWrap.style.cssText = "flex:1;min-height:0;position:relative;overflow:hidden;";
    this.canvas.style.cssText = `
      width:100%; height:100%; display:block;
      background:${this.config.background ?? (t.isDark ? "#0b0b0b" : "#ffffff")};
    `;
    vpWrap.appendChild(this.canvas);
    this.logEl = document.createElement("div");
    this.logEl.dataset.tektoStatus = "";
    this.logEl.style.cssText = `
      flex:none; display:none; flex-wrap:wrap; column-gap:20px; padding:5px 12px;
      background:var(--tekto-status-bg, ${t.panelBg}); border-top:1px solid var(--tekto-panel-border, ${t.border});
      font-size:11px; line-height:1.55; color:${t.text};
    `;
    this.logColors = [t.textFaint, t.text];
    view.append(vpWrap, this.logEl);
    root.appendChild(view);
    if (this.container === document.body) {
      this.container.style.margin = "0";
      this.container.style.height = "100vh";
      this.container.style.overflow = "hidden";
    }
    this.container.appendChild(root);
    frame = panelFrame({
      root,
      panelEl: this.panelEl,
      theme: t,
      top: headerH,
      width: this.config.panelWidth ?? (paper ? "auto" : 280),
      // A paper figure has no bar: its title is the panel's name (a shell names it already).
      title: this.config.panelTitle ?? (paper ? inShell ? "" : this.config.title ?? "" : "Parameters"),
      storageKey: this.config.title ?? "sketch2d",
      preferred: () => this.panel.preferredWidth()
    });
    const ro = new ResizeObserver(() => this.resizeCanvas());
    ro.observe(vpWrap);
    this.resizeCanvas();
  }
  resizeCanvas() {
    const parent = this.canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w > 0 && h > 0) {
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.redraw();
    }
  }
  wireInput() {
    this.canvas.style.touchAction = "none";
    const sample = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, id: e.pointerId };
    };
    const run = (fns, p) => {
      if (!fns.length) return;
      for (const fn of fns) fn(p);
      this.queueDraw();
    };
    this.canvas.addEventListener("pointerdown", (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      this._mousePressed = true;
      const hit = this.handleAt(p.x, p.y);
      if (hit) {
        this.dragging = { name: hit.name, id: p.id };
        try {
          this.canvas.setPointerCapture(p.id);
        } catch {
        }
        this.canvas.style.cursor = "grabbing";
        this.queueDraw();
        return;
      }
      run(this.pointerDownFns, p);
    });
    this.canvas.addEventListener("pointermove", (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      if (this.dragging && this.dragging.id === p.id) {
        const h = this.handleList.find((x) => x.name === this.dragging.name);
        const st = this.handleState.get(this.dragging.name);
        if (h && st) {
          st.value = this.fromScreen(p.x, p.y, h.opts);
          this.scheduleRerun();
        }
        return;
      }
      if (this.handleList.length) this.canvas.style.cursor = this.handleAt(p.x, p.y) ? "grab" : "";
      run(this.pointerMoveFns, p);
    });
    const onUp = (e) => {
      const p = sample(e);
      this._mouseX = p.x;
      this._mouseY = p.y;
      this._mousePressed = false;
      if (this.dragging && this.dragging.id === p.id) {
        this.dragging = null;
        this.canvas.style.cursor = this.handleAt(p.x, p.y) ? "grab" : "";
        this.queueDraw();
        return;
      }
      run(this.pointerUpFns, p);
    };
    this.canvas.addEventListener("pointerup", onUp);
    this.canvas.addEventListener("pointercancel", onUp);
  }
  // ── Sketch execution ──
  runSketch() {
    this.buttons = [];
    this.logs = [];
    this.drawFn = null;
    this.animateFn = null;
    this.continuous = false;
    this.pointerDownFns = [];
    this.pointerMoveFns = [];
    this.pointerUpFns = [];
    this.handleList = [];
    this._onceSeq = 0;
    const usedParams = /* @__PURE__ */ new Set();
    const lab = this.buildLab(usedParams);
    this._running = true;
    try {
      this.fn(lab);
    } catch (e) {
      console.error("Sketch2D error:", e);
      this.logs.push({ label: "ERROR", value: String(e) });
    }
    this._running = false;
    for (const key of this.store.keys()) {
      if (!usedParams.has(key)) {
        this.store.remove(key);
        this.items.delete(key);
      }
    }
    const fingerprint = [...this.items.keys()].sort().join("|") + "\u2016" + this.buttons.map((b) => `${b.group}:${b.label}`).join("|");
    if (fingerprint !== this._prevFingerprint) {
      this._prevFingerprint = fingerprint;
      this.panel.render([...this.items.values()]);
    }
    this.history.adopt();
    this._baseLogCount = this.logs.length;
    this.updateLog();
    this.redraw();
  }
  redraw() {
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = this.canvas.width / dpr;
    const h = this.canvas.height / dpr;
    if (w > 0 && h > 0 && this.drawFn) {
      this.ctx.save();
      this.drawFn(this.ctx, w, h);
      this.ctx.restore();
    }
    if (w > 0 && h > 0) this.drawHandles();
  }
  /** Draw on the next frame, once however often it is asked for. */
  queueDraw() {
    if (this.drawQueued || this.disposed) return;
    this.drawQueued = requestAnimationFrame(() => {
      this.drawQueued = 0;
      if (!this.continuous) {
        this.redraw();
        this.updateLog();
      }
    });
  }
  // ── Drag handles ──
  viewOf(opts) {
    return typeof opts.view === "function" ? opts.view() : opts.view ?? null;
  }
  toScreen(p, opts) {
    const v = this.viewOf(opts);
    return v ? new Vec2(v.x + p.x * v.scale, v.y - p.y * v.scale) : p;
  }
  fromScreen(x, y, opts) {
    const v = this.viewOf(opts);
    const p = v ? new Vec2((x - v.x) / v.scale, (v.y - y) / v.scale) : new Vec2(x, y);
    if (!opts.constrain) return p;
    const [cx, cy] = opts.constrain(p.x, p.y);
    return new Vec2(cx, cy);
  }
  /** The topmost handle within reach of a canvas point, or null. */
  handleAt(x, y) {
    for (let i = this.handleList.length - 1; i >= 0; i--) {
      const h = this.handleList[i];
      const st = this.handleState.get(h.name);
      if (!st) continue;
      const q = this.toScreen(st.value, h.opts);
      if (Math.hypot(q.x - x, q.y - y) <= (h.opts.size ?? 6) + 5) return h;
    }
    return null;
  }
  drawHandles() {
    if (!this.handleList.length) return;
    const ctx = this.ctx;
    ctx.save();
    for (const h of this.handleList) {
      const st = this.handleState.get(h.name);
      if (!st) continue;
      const q = this.toScreen(st.value, h.opts);
      const r = h.opts.size ?? 6;
      const active = this.dragging?.name === h.name;
      ctx.beginPath();
      ctx.arc(q.x, q.y, active ? r + 1.5 : r, 0, Math.PI * 2);
      ctx.fillStyle = h.opts.color ?? "#ffffff";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#1a1a1a";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(q.x, q.y, (active ? r + 1.5 : r) + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }
  scheduleRerun() {
    if (this._running || this.rerunTimer) return;
    this.rerunTimer = requestAnimationFrame(() => {
      this.rerunTimer = 0;
      this.runSketch();
    });
  }
  buildLab(usedParams) {
    const self = this;
    function makeParam(key, def, item) {
      usedParams.add(key);
      if (!self.store.has(key)) {
        self.store.define(key, def);
        self.items.set(key, item);
      }
      return { get value() {
        return self.store.get(key);
      }, set(v) {
        self.store.set(key, v);
      } };
    }
    return {
      message: (text, opts) => message(text, { theme: getTheme(self.config.theme), ...opts }),
      slider(label, min, max, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `slider:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "float", min, max, default: def, step: opts?.step ?? (max - min) / 100, unit: opts?.unit, label },
          { key, group, tab: opts?.tab }
        );
      },
      number(label, def, opts) {
        const key = `number:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "number", default: def, min: opts?.min, max: opts?.max, step: opts?.step, unit: opts?.unit, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab }
        );
      },
      toggle(label, def = false, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `toggle:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "bool", default: def, label }, { key, group, tab: opts?.tab });
      },
      select(label, options, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `select:${opts?.group ?? ""}:${label}`;
        return makeParam(
          key,
          { type: "select", options, default: def ?? options[0], label },
          { key, group, tab: opts?.tab }
        );
      },
      colorPicker(label, def = "#38d9a9", opts) {
        const group = opts?.group ?? "Display";
        const key = `color:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "color", default: def, label }, { key, group, tab: opts?.tab });
      },
      button(label, action, opts) {
        self.buttons.push({ label, action, group: opts?.group ?? "Actions", tab: opts?.tab });
      },
      draw(fn) {
        self.drawFn = fn;
      },
      redraw() {
        self.queueDraw();
      },
      dragHandle(x, y, opts = {}) {
        const name = opts.name ?? `handle:${self.handleList.length}`;
        if (self.handleList.some((h) => h.name === name)) throw new Error(`lab.dragHandle: two handles named "${name}"; give each its own name`);
        const declared = new Vec2(x, y);
        let st = self.handleState.get(name);
        if (!st || self.dragging?.name !== name && st.declared.distTo(declared) > 1e-12) {
          st = { value: declared, declared };
          self.handleState.set(name, st);
        }
        self.handleList.push({ name, opts });
        return {
          get value() {
            return self.handleState.get(name)?.value ?? declared;
          },
          set(v) {
            const cur = self.handleState.get(name);
            if (cur) {
              cur.value = new Vec2(v.x, v.y);
              self.scheduleRerun();
            }
          }
        };
      },
      animate(fn) {
        self.animateFn = fn;
        self.continuous = true;
      },
      once(fn) {
        const i = self._onceSeq++;
        if (!self._onceRan[i]) {
          self._onceRan[i] = true;
          fn();
        }
      },
      get canvas() {
        return self.canvas;
      },
      get ctx() {
        return self.ctx;
      },
      get width() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.width / dpr;
      },
      get height() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.height / dpr;
      },
      get dpr() {
        return Math.min(window.devicePixelRatio, 2);
      },
      log(label, value) {
        self.logs.push({ label, value: value != null ? String(value) : "" });
      },
      // Math
      vec2: (x, y) => new Vec2(x, y),
      PI: Math.PI,
      TWO_PI: Math.PI * 2,
      sin: Math.sin,
      cos: Math.cos,
      atan2: Math.atan2,
      abs: Math.abs,
      sqrt: Math.sqrt,
      floor: Math.floor,
      ceil: Math.ceil,
      round: Math.round,
      min: Math.min,
      max: Math.max,
      lerp: MathUtils.lerp,
      clamp: MathUtils.clamp,
      noise(x, y, z) {
        return noise(x, y ?? 0, z ?? 0);
      },
      random(min, max) {
        return self.rng.random(min, max);
      },
      randomSeed(seed) {
        self.rng = createRandom(seed);
      },
      // Input
      get mouseX() {
        return self._mouseX;
      },
      get mouseY() {
        return self._mouseY;
      },
      get mousePressed() {
        return self._mousePressed;
      },
      onPointerDown(fn) {
        self.pointerDownFns.push(fn);
      },
      onPointerMove(fn) {
        self.pointerMoveFns.push(fn);
      },
      onPointerUp(fn) {
        self.pointerUpFns.push(fn);
      }
    };
  }
  updateLog() {
    const [dim, ink] = this.logColors;
    const html = this.logs.map(
      (l) => `<div style="display:flex;gap:8px;white-space:nowrap;"><span style="color:${dim}">${escapeHtml(l.label)}</span><span style="color:${ink}">${escapeHtml(l.value)}</span></div>`
    ).join("");
    if (html === this._logHtml) return;
    this._logHtml = html;
    this.logEl.style.display = this.logs.length ? "flex" : "none";
    this.logEl.innerHTML = html;
  }
  // ── Animation Loop ──
  startLoop() {
    const loop = () => {
      if (this.disposed) return;
      if (this.continuous && this.animateFn) {
        const now = performance.now();
        const dt = (now - this.lastTime) / 1e3;
        this.lastTime = now;
        this.logs.length = this._baseLogCount;
        this.animateFn((now - this.startTime) / 1e3, Math.min(dt, 1 / 15));
        this.redraw();
        this.updateLog();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  /** The current value of every control, keyed for `setParams` — save it to reopen a design. */
  getParams() {
    return { ...this.store.getAll() };
  }
  /** Set controls by label, "Group:Label" or key, and re-run once; reports what it couldn't apply. */
  setParams(values) {
    return this.store.setByName(values);
  }
  /** Tear down the sketch */
  dispose() {
    this.disposed = true;
    if (this.drawQueued) cancelAnimationFrame(this.drawQueued);
    this.bridge?.dispose();
    this.unbindKeys?.();
    this.menus?.dispose();
    this.panel.dispose();
    this.container.innerHTML = "";
  }
};

// src/ui/viewButtons.ts
var viewIcon = (body) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
var ZOOM_ICONS = {
  // A magnifier with a plus or a minus.
  zoomIn: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/>`),
  zoomOut: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5"/>`),
  // The corners of a view around a dot.
  frame: viewIcon(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>`)
};
var ZOOM_STEP = 1.25;
function ensureStyle() {
  if (document.getElementById("tekto-view-buttons")) return;
  const style = document.createElement("style");
  style.id = "tekto-view-buttons";
  style.textContent = "@media (pointer:coarse){.tekto-view-button{min-width:32px;min-height:30px;}.tekto-view-column .tekto-view-button{min-width:38px;min-height:38px;}}";
  document.head.appendChild(style);
}
function viewButton(icon, title, on, run) {
  ensureStyle();
  const b = document.createElement("button");
  b.className = "tekto-view-button";
  b.type = "button";
  b.title = title;
  b.setAttribute("aria-label", title);
  b.innerHTML = icon;
  b.style.cssText = "display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;border-radius:5px;cursor:pointer;";
  const paint = () => {
    const active = on();
    b.setAttribute("aria-pressed", String(active));
    b.style.background = active ? "#e8ebf0" : "transparent";
    b.style.color = active ? "#1e1e1e" : "rgba(232,235,240,.72)";
  };
  b.onmouseenter = () => {
    if (!on()) b.style.color = "#fff";
  };
  b.onmouseleave = paint;
  b.onclick = run;
  paint();
  return { el: b, paint };
}
function viewButtonColumn() {
  const nav = document.createElement("div");
  nav.className = "tekto-view-column";
  nav.style.cssText = "position:absolute;z-index:5;display:flex;flex-direction:column;gap:2px;padding:3px;border-radius:7px;background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);user-select:none;";
  return nav;
}

// src/viewer/SheetCanvas.ts
var FONT = "Helvetica, Arial, sans-serif";
var MIN_PEN_PX = 0.75;
var HIGHLIGHT = "#1e88e5";
function fitSheet(bounds, width, height, margin = 24) {
  if (!bounds) return { scale: 1, x: width / 2, y: height / 2 };
  const bw = Math.max(bounds.max.x - bounds.min.x, 1e-9), bh = Math.max(bounds.max.y - bounds.min.y, 1e-9);
  const scale = Math.max(1e-9, Math.min((width - 2 * margin) / bw, (height - 2 * margin) / bh));
  const cx = (bounds.min.x + bounds.max.x) / 2, cy = (bounds.min.y + bounds.max.y) / 2;
  return { scale, x: width / 2 - cx * scale, y: height / 2 + cy * scale };
}
function drawSheet(ctx, sheet, t, opts = {}) {
  const prims = opts.prims ?? sheet.explode();
  const hl = opts.highlight ? new Set(opts.highlight) : null;
  const hlColor = opts.highlightColor ?? HIGHLIGHT;
  const mmPx = sheet.scale / 1e3 * t.scale;
  const X = (p) => t.x + p.x * t.scale, Y = (p) => t.y - p.y * t.scale;
  const pen = (s, lit) => {
    ctx.strokeStyle = lit ? hlColor : s.color;
    ctx.lineWidth = Math.max(MIN_PEN_PX, s.weight * mmPx) + (lit ? 1.5 : 0);
    ctx.setLineDash(s.dash === "solid" ? [] : DASH_PATTERNS[s.dash].map((d) => Math.max(d * mmPx, 0.5)));
  };
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of prims) {
    const lit = !!(hl && p.key && hl.has(p.key));
    if (p.kind === "fill") {
      ctx.beginPath();
      for (const r of p.rings) r.forEach((q, i) => i ? ctx.lineTo(X(q), Y(q)) : ctx.moveTo(X(q), Y(q)));
      ctx.fillStyle = p.color;
      ctx.fill("evenodd");
      if (lit) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = hlColor;
        ctx.fill("evenodd");
        ctx.globalAlpha = 1;
      }
    } else if (p.kind === "polyline") {
      pen(p.style, lit);
      ctx.beginPath();
      p.points.forEach((q, i) => i ? ctx.lineTo(X(q), Y(q)) : ctx.moveTo(X(q), Y(q)));
      if (p.closed) ctx.closePath();
      ctx.stroke();
    } else if (p.kind === "circle") {
      pen(p.style, lit);
      ctx.beginPath();
      ctx.arc(X(p.center), Y(p.center), p.radius * t.scale, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.kind === "arc") {
      let sweep = (p.endDeg - p.startDeg) % 360;
      if (sweep <= 0) sweep += 360;
      const a0 = -p.startDeg * Math.PI / 180, a1 = -(p.startDeg + sweep) * Math.PI / 180;
      pen(p.style, lit);
      ctx.beginPath();
      ctx.arc(X(p.center), Y(p.center), p.radius * t.scale, a0, a1, true);
      ctx.stroke();
    } else {
      const px = p.height * t.scale;
      if (px < 0.5) continue;
      ctx.save();
      ctx.translate(X(p.at), Y(p.at));
      if (p.rotation) ctx.rotate(-p.rotation * Math.PI / 180);
      ctx.font = `${px}px ${FONT}`;
      ctx.fillStyle = lit ? hlColor : p.style.color;
      ctx.textAlign = p.align;
      ctx.textBaseline = p.baseline === "bottom" ? "alphabetic" : p.baseline === "middle" ? "middle" : "hanging";
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}
var SheetCanvas = class {
  constructor(container, opts = {}) {
    this._sheet = null;
    this.prims = [];
    this.t = { scale: 1, x: 0, y: 0 };
    this.fitted = false;
    this.highlight = [];
    this.pickFns = [];
    this.drawFns = [];
    this.frame = 0;
    this.buttons = null;
    this.opts = opts;
    this.canvas = document.createElement("canvas");
    this.canvas.dataset.tektoOverlay = "";
    this.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;";
    if (getComputedStyle(container).position === "static") container.style.position = "relative";
    container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.off = this.wire();
    if (opts.zoomButtons !== false) {
      this.buttons = viewButtonColumn();
      this.buttons.dataset.tektoSheetButtons = "";
      const add = (icon, title, run) => this.buttons.appendChild(viewButton(icon, title, () => false, run).el);
      add(ZOOM_ICONS.zoomIn, "Zoom in", () => this.zoomBy(ZOOM_STEP));
      add(ZOOM_ICONS.zoomOut, "Zoom out", () => this.zoomBy(1 / ZOOM_STEP));
      add(ZOOM_ICONS.frame, "Fit the drawing", () => this.fit());
      container.appendChild(this.buttons);
    }
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();
    if (opts.sheet) this.setSheet(opts.sheet);
  }
  get sheet() {
    return this._sheet;
  }
  /** The primitives on screen (the sheet, exploded once per `setSheet`). */
  get primitives() {
    return this.prims;
  }
  get transform() {
    return { ...this.t };
  }
  /** Show a sheet. The first one is fitted; later ones keep the zoom, so a sheet rebuilt on
   *  every edit stays put (`fit: true` to refit). */
  setSheet(sheet, opts = {}) {
    this._sheet = sheet;
    this.prims = sheet ? sheet.explode() : [];
    if (opts.fit || !this.fitted) this.fit();
    else this.redraw();
  }
  setTransform(t) {
    this.t = { ...t };
    this.redraw();
  }
  fit() {
    const { width, height } = this.size();
    if (!this._sheet || !width || !height) {
      this.redraw();
      return;
    }
    const top = this.headerInset();
    const t = fitSheet(boundsOf(this.prims), width, height - top, this.opts.margin ?? 24);
    this.t = { ...t, y: t.y + top };
    this.fitted = true;
    this.redraw();
  }
  /** Zoom in (`factor` > 1) or out (< 1) about a point of the canvas (CSS pixels; default: its middle). */
  zoomBy(factor, at) {
    if (!(factor > 0)) throw new Error(`zoomBy: factor must be > 0 (got ${factor})`);
    const { width, height } = this.size(), top = this.headerInset();
    const p = at ?? { x: width / 2, y: top + (height - top) / 2 };
    this.t = { scale: this.t.scale * factor, x: p.x - (p.x - this.t.x) * factor, y: p.y - (p.y - this.t.y) * factor };
    this.redraw();
  }
  toSheet(x, y) {
    return { x: (x - this.t.x) / this.t.scale, y: (this.t.y - y) / this.t.scale };
  }
  toScreen(p) {
    return { x: this.t.x + p.x * this.t.scale, y: this.t.y - p.y * this.t.scale };
  }
  /** The primitive at a canvas position (CSS pixels), or null. */
  pick(x, y) {
    return pickPrim(this.prims, this.toSheet(x, y), (this.opts.pickTolerance ?? 6) / this.t.scale);
  }
  /** Clicks (not drags): the picked primitive, or null for paper. Returns the unsubscribe. */
  onPick(fn) {
    this.pickFns.push(fn);
    return () => {
      this.pickFns = this.pickFns.filter((f) => f !== fn);
    };
  }
  /** Draw primitives with these keys highlighted (a selection); null clears. */
  setHighlight(keys) {
    this.highlight = keys ? [...keys] : [];
    this.redraw();
  }
  /** Paint over the sheet in screen pixels after every redraw. Returns the unsubscribe. */
  onDraw(fn) {
    this.drawFns.push(fn);
    this.redraw();
    return () => {
      this.drawFns = this.drawFns.filter((f) => f !== fn);
      this.redraw();
    };
  }
  /** Redraw on the next frame (calls coalesce). */
  redraw() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.paint();
    });
  }
  /** Draw now — before reading the canvas back. */
  paint() {
    const { width, height, dpr } = this.size();
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const bg = this.opts.background ?? "#ffffff";
    if (bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    }
    if (this._sheet) drawSheet(ctx, this._sheet, this.t, { prims: this.prims, highlight: this.highlight, highlightColor: this.opts.highlightColor });
    for (const fn of this.drawFns) {
      ctx.save();
      fn(ctx, this.transform);
      ctx.restore();
    }
  }
  dispose() {
    cancelAnimationFrame(this.frame);
    this.ro.disconnect();
    this.off();
    this.buttons?.remove();
    this.canvas.remove();
  }
  size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return { width: this.canvas.clientWidth, height: this.canvas.clientHeight, dpr };
  }
  /** How much of the canvas's top is under an app's view header (laid over a 3D view, it reaches below it). */
  headerInset() {
    const c = this.canvas.getBoundingClientRect();
    for (const h of document.querySelectorAll("[data-tekto-viewer-header]")) {
      const r = h.getBoundingClientRect();
      if (r.height && r.left < c.right && r.right > c.left && r.top <= c.top + 1 && r.bottom > c.top && r.bottom < c.bottom) return r.bottom - c.top;
    }
    return 0;
  }
  resize() {
    const { width, height, dpr } = this.size();
    if (!width || !height) return;
    if (this.buttons) {
      this.buttons.style.top = `${this.headerInset() + 8}px`;
      this.buttons.style.right = "12px";
    }
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    if (!this.fitted && this._sheet) this.fit();
    else this.paint();
  }
  wire() {
    const c = this.canvas;
    const local = (e) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onWheel = (e) => {
      e.preventDefault();
      this.zoomBy(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 15e-4)), local(e));
    };
    const down = /* @__PURE__ */ new Map();
    let start = { x: 0, y: 0 }, moved = false;
    const grip = () => {
      const [a, b] = [...down.values()];
      return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) } : { ...a, d: 0 };
    };
    const onDown = (e) => {
      if (e.button !== 0 && e.button !== 1) return;
      if (down.size === 2) return;
      down.set(e.pointerId, local(e));
      if (down.size === 1) {
        start = local(e);
        moved = false;
      } else moved = true;
      c.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!down.has(e.pointerId)) return;
      const p = local(e);
      if (!moved) {
        if (Math.hypot(p.x - start.x, p.y - start.y) < 4) return;
        moved = true;
      }
      const from = grip();
      down.set(e.pointerId, p);
      const to = grip(), k = from.d > 0 && to.d > 0 ? to.d / from.d : 1;
      this.t = { scale: this.t.scale * k, x: to.x - (from.x - this.t.x) * k, y: to.y - (from.y - this.t.y) * k };
      this.redraw();
    };
    const onUp = (e) => {
      if (!down.delete(e.pointerId) || down.size || moved || e.button !== 0) return;
      const p = local(e), prim = this.pick(p.x, p.y);
      for (const fn of this.pickFns) fn(prim, { shiftKey: e.shiftKey, metaKey: e.metaKey, ctrlKey: e.ctrlKey });
    };
    const onCancel = (e) => {
      down.delete(e.pointerId);
    };
    const onDbl = () => this.fit();
    c.addEventListener("wheel", onWheel, { passive: false });
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onCancel);
    c.addEventListener("dblclick", onDbl);
    return () => {
      c.removeEventListener("wheel", onWheel);
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onCancel);
      c.removeEventListener("dblclick", onDbl);
    };
  }
};

export {
  ensureSliderStyle,
  ControlPanel,
  panelFrame,
  keyMatches,
  formatKeys,
  viewCommands,
  Commands,
  isTouch,
  longPress,
  popupMenu,
  menuBar,
  menuSlot,
  commandPalette,
  message,
  confirmDialog,
  promptDialog,
  appTools,
  hideCommands,
  ParamHistory,
  sketch2d,
  Sketch2DInstance,
  viewIcon,
  ZOOM_ICONS,
  ZOOM_STEP,
  viewButton,
  viewButtonColumn,
  fitSheet,
  drawSheet,
  SheetCanvas
};
