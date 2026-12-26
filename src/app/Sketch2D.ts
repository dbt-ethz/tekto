/**
 * Tekto Sketch2D API
 *
 * Lightweight 2D canvas sketch — same panel/controls as Sketch,
 * but renders to a raw CanvasRenderingContext2D instead of Three.js.
 * No WebGL, no Three.js dependency.
 *
 * ─── Usage ───────────────────────────────────
 *
 *   import { sketch2d } from "tekto";
 *
 *   sketch2d((lab) => {
 *     const r = lab.slider("Radius", 1, 100, 30);
 *     const color = lab.colorPicker("Fill", "#38d9a9");
 *
 *     lab.draw((ctx, w, h) => {
 *       ctx.clearRect(0, 0, w, h);
 *       ctx.fillStyle = color.value;
 *       ctx.beginPath();
 *       ctx.arc(w / 2, h / 2, r.value, 0, Math.PI * 2);
 *       ctx.fill();
 *     });
 *   });
 *
 * ─── How it works ────────────────────────────
 *
 *   Like Sketch, the function re-runs when any parameter changes.
 *   The draw callback receives a 2D context and canvas dimensions.
 *   Use lab.animate() for continuous rendering; lab.redraw() to draw once more;
 *   lab.dragHandle() for points the person drags.
 *
 *   Params live in a ParamStore and the panel is rendered by the shared
 *   ControlPanel (src/ui/) — the same system the 3D sketch API and
 *   appShell use.
 */

import { Vec2, MathUtils } from "../kernel/math/vectors";
import { noise } from "../kernel/math/noise";
import { createRandom, SeededRandom } from "../kernel/math/random";
import { ParamStore, ParamDef } from "../doc/Params";
import { ControlPanel, ControlItem, PanelButton } from "../ui/ControlPanel";
import { ownKey } from "./sketchLayout";
import { escapeHtml, getTheme, type UiStyle } from "../ui/theme";
import { panelFrame, type PanelFrame } from "./panelFrame";
import { Commands } from "../ui/Commands";
import { menuSlot } from "../ui/MenuBar";
import { appTools, type AppTools } from "./appTools";
import { message, type MessageOptions } from "../ui/messages";
import { ParamHistory } from "../ui/ParamHistory";
import type { Reactive, SliderOpts, NumberOpts, SelectOpts } from "./SketchTypes";
import { installAgentBridge, plainBundle, type AgentBridge } from "./AgentBridge";
import type { MarkupCaptureOptions } from "./Markup";
export type { Reactive, SliderOpts, NumberOpts, SelectOpts } from "./SketchTypes";

// ═══════════════════════════════════════════════
// Public Types
// ═══════════════════════════════════════════════

/** Options for `sketch2d()`: where to mount it, title, style, canvas background, panel width and tabs. */
export interface Sketch2DConfig {
  /** DOM element or CSS selector to mount into */
  container?: HTMLElement | string;
  /** Title shown in the header */
  title?: string;
  /** Canvas background color (CSS) */
  background?: string;
  /** Panel width in pixels (default 280), or "auto" (the default on paper): as wide as its controls need. A width dragged by hand wins. */
  panelWidth?: number | "auto";
  /** The name in the panel's top row, beside the chevron that folds it. Default "Parameters"; on paper the app's title, or nothing inside a shell. "" leaves the row free. */
  panelTitle?: string;
  /** Dark or light theme (the studio style) */
  theme?: "dark" | "light";
  /**
   * The look of the whole app. "studio" (default): tekto's tool chrome. "paper": a figure
   * in a book, white and minimal: no title bar, one ink, the drawing first.
   */
  style?: UiStyle;
  /** Tabs one under the other as an accordion (default), as a bar on top of the panel ("top": a few short names), or as a list down its left side. */
  tabs?: "stack" | "top" | "side";
  /** Sections open in the panel: "auto" (default) all while they fit its height, else one at a time (Shift+click keeps others open); "one" or "all": always so. */
  sections?: "auto" | "one" | "all";
  /**
   * Where the app's keys (Undo, Redo, its commands) are heard. "page" (default): anywhere on
   * the page. "app": only while the app has focus (a click in it gives it) — for several
   * apps on one page, a book chapter, where one Cmd-Z must not undo them all. false: nowhere
   * (the menus still run them).
   */
  keys?: "page" | "app" | false;
  /** Show the 44 px title bar. Default: yes, except on paper and inside a shell that has its own bar (`<div data-shell>`). */
  showHeader?: boolean;
}

/** The `lab.draw` callback: paint the canvas, given its 2D context and size in CSS pixels; runs on every re-run and animation frame. */
export type DrawFn = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
/** The `lab.animate` callback, run every frame with the time since start and the frame step, both in seconds (the step capped at 1/15 s). */
export type AnimateFn = (time: number, dt: number) => void;

/** A single pointer (mouse / touch / pen) sample in CSS pixels relative to the canvas. */
export interface Pointer2D {
  /** X in CSS pixels, relative to the canvas top-left. */
  x: number;
  /** Y in CSS pixels, relative to the canvas top-left. */
  y: number;
  /** Stable id for this pointer — match it across down/move/up to track one finger. */
  id: number;
}
/** A handler for `lab.onPointerDown` / `onPointerMove` / `onPointerUp`. */
export type PointerFn = (p: Pointer2D) => void;

/**
 * Model coordinates on the canvas, y up: a model point (mx, my) is drawn at
 * (`x + mx * scale`, `y - my * scale`) CSS pixels. `fitSheet(bounds, w, h)` makes one.
 */
export interface View2D { scale: number; x: number; y: number; }

/** Options for `lab.dragHandle`. */
export interface DragHandle2DOpts {
  /** Keeps the handle across re-runs (default: its place among the sketch's handles). */
  name?: string;
  /**
   * The handle's coordinates are the model's, drawn through this view (read at every frame
   * and every pointer event, so a view the draw callback recomputes is followed). Default:
   * canvas pixels, y down.
   */
  view?: View2D | (() => View2D);
  /** Moves a dragged position, e.g. onto a line or a grid: gets and returns `[x, y]` in the handle's coordinates. */
  constrain?: (x: number, y: number) => [number, number];
  /** Radius in CSS pixels (default 6). */
  size?: number;
  /** Fill colour (default white, with a dark ring so it shows on any drawing). */
  color?: string;
}

/** The lab context passed to the sketch function */
export interface Lab2D {
  // ── GUI Controls ──
  slider(label: string, min: number, max: number, defaultValue: number, opts?: SliderOpts): Reactive<number>;
  /** A number field, for an exact size or a value without a natural range: typed ("2.735", "3*0.625", "275 cm" in metres), stepped with its arrows, or dragged sideways. */
  number(label: string, defaultValue: number, opts?: Omit<NumberOpts, "display">): Reactive<number>;
  toggle(label: string, defaultValue?: boolean, opts?: { group?: string; tab?: string }): Reactive<boolean>;
  /** Say something briefly at the bottom of the window, from a button or an event: `lab.message("Saved")`. */
  message(text: string, opts?: MessageOptions): () => void;
  select<T extends string>(label: string, options: readonly T[], defaultValue?: T, opts?: SelectOpts): Reactive<T>;
  colorPicker(label: string, defaultValue?: string, opts?: { group?: string; tab?: string }): Reactive<string>;
  button(label: string, action: () => void, opts?: { group?: string; tab?: string }): void;

  /** Register the draw callback. Called on every re-run and animation frame. */
  draw(fn: DrawFn): void;
  /**
   * Draw again, once, on the next frame: after state the sketch keeps itself changed (a
   * timer, a fetch). Pointer handlers need no call: after one runs, the canvas is redrawn.
   */
  redraw(): void;
  /**
   * A point the person drags on the canvas, drawn over the drawing. Returns its position
   * (`.value`); dragging it re-runs the sketch, as moving a slider does. It follows `x, y`
   * until it is dragged, and again when `x, y` change (a slider moved it). A press on a
   * handle does not reach the sketch's own `onPointerDown`.
   *
   *   const view = { scale: 40, x: 60, y: 400 };                 // model metres, y up
   *   const a = lab.dragHandle(2, 3, { name: "attractor", view: () => view });
   *   lab.draw((ctx) => { const p = a.value; … });
   */
  dragHandle(x: number, y: number, opts?: DragHandle2DOpts): Reactive<Vec2>;
  /** Enable continuous animation. Callback runs each frame. */
  animate(fn: AnimateFn): void;
  /**
   * Run `fn` on the FIRST sketch run only — skipped on re-runs. Use for
   * one-shot setup (loading data, attaching listeners to lab.canvas)
   * without guard flags. Calls are matched by declaration order, so keep
   * `once` calls unconditional at the top level of the sketch body.
   */
  once(fn: () => void): void;

  /** Get the raw canvas element (for advanced use like multiple canvases) */
  readonly canvas: HTMLCanvasElement;
  /** Get the 2D rendering context */
  readonly ctx: CanvasRenderingContext2D;
  /** Canvas width in CSS pixels */
  readonly width: number;
  /** Canvas height in CSS pixels */
  readonly height: number;
  /** Device pixel ratio */
  readonly dpr: number;

  // ── Info ──
  log(label: string, value?: string | number): void;

  // ── Math ──
  vec2(x: number, y: number): Vec2;
  PI: number;
  TWO_PI: number;
  sin: typeof Math.sin;
  cos: typeof Math.cos;
  atan2: typeof Math.atan2;
  abs: typeof Math.abs;
  sqrt: typeof Math.sqrt;
  floor: typeof Math.floor;
  ceil: typeof Math.ceil;
  round: typeof Math.round;
  min: typeof Math.min;
  max: typeof Math.max;
  lerp: typeof MathUtils.lerp;
  clamp: typeof MathUtils.clamp;
  noise(x: number, y?: number, z?: number): number;
  random(min?: number, max?: number): number;
  randomSeed(seed: number): void;

  // ── Input ──
  readonly mouseX: number;
  readonly mouseY: number;
  readonly mousePressed: boolean;

  /**
   * Pointer input (mouse + touch + pen, unified). Register a handler that
   * fires on every pointer-down. Coordinates are CSS pixels relative to the
   * canvas; `id` is stable across the down/move/up of one finger so multi-touch
   * gestures can be tracked. Handlers are re-collected on each sketch re-run,
   * so register them at the top level of the sketch body (like `draw`).
   *
   * To keep a drag tracking outside the canvas bounds, call
   * `lab.canvas.setPointerCapture(id)` inside the down handler.
   */
  onPointerDown(fn: PointerFn): void;
  /** Fires on pointer-move for any active pointer. See {@link onPointerDown}. */
  onPointerMove(fn: PointerFn): void;
  /** Fires on pointer-up / pointer-cancel. See {@link onPointerDown}. */
  onPointerUp(fn: PointerFn): void;
}

/** The function `sketch2d()` runs with the `Lab2D` API, and re-runs whenever a control changes. */
export type Sketch2DFn = (lab: Lab2D) => void;

// ═══════════════════════════════════════════════
// Internal state
// ═══════════════════════════════════════════════

interface LogEntry {
  label: string;
  value: string;
}

// ═══════════════════════════════════════════════
// Implementation
// ═══════════════════════════════════════════════

/**
 * One function = one interactive 2D canvas app, p5-style: controls in the panel, a `draw`
 * callback with the canvas context, pointer events. No three.js — also in `tekto/2d`.
 *
 *   sketch2d((lab) => { const n = lab.slider("Count", 3, 12, 6, { step: 1 });
 *     lab.draw((ctx, w, h) => { … }); });
 */
export function sketch2d(fn: Sketch2DFn, config?: Sketch2DConfig): Sketch2DInstance {
  return new Sketch2DInstance(fn, config ?? {});
}

/** What `sketch2d()` returns: the running 2D sketch, with `getParams` / `setParams` to save and restore its controls and `dispose()` to tear it down. */
export class Sketch2DInstance {
  private fn: Sketch2DFn;
  private config: Sketch2DConfig;
  private container: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private panelEl!: HTMLElement;
  private logEl!: HTMLElement;
  private logColors: [string, string] = ["", ""];
  private _logHtml = "";

  // Param model: values in the ParamStore, placement in `items` — rendered
  // by the shared ControlPanel.
  private store: ParamStore = new ParamStore({});
  /** What the sketch can do, with its keys: Undo and Redo over its controls, to begin with. */
  readonly commands = new Commands();
  private history = new ParamHistory(this.store);
  private menus: AppTools | null = null;
  private unbindKeys: (() => void) | null = null;
  private panel!: ControlPanel;
  private items = new Map<string, ControlItem>();
  private buttons: PanelButton[] = [];
  private logs: LogEntry[] = [];
  private bridge: AgentBridge | null = null;
  private drawFn: DrawFn | null = null;
  private animateFn: AnimateFn | null = null;
  private pointerDownFns: PointerFn[] = [];
  private pointerMoveFns: PointerFn[] = [];
  private pointerUpFns: PointerFn[] = [];
  private continuous = false;
  private drawQueued = 0;
  /** Handle name → its position, and the `x, y` it was declared with (it follows those until dragged). */
  private handleState = new Map<string, { value: Vec2; declared: Vec2 }>();
  /** The handles this run declared, in order. */
  private handleList: { name: string; opts: DragHandle2DOpts }[] = [];
  private dragging: { name: string; id: number } | null = null;
  private _prevFingerprint = "";
  private _baseLogCount = 0;
  private _onceRan: boolean[] = [];
  private _onceSeq = 0;

  private rng: SeededRandom = createRandom();
  private disposed = false;
  private startTime = performance.now();
  private lastTime = performance.now();
  private rerunTimer = 0;
  private _running = false;

  // Input state
  private _mouseX = 0;
  private _mouseY = 0;
  private _mousePressed = false;

  constructor(fn: Sketch2DFn, config: Sketch2DConfig) {
    this.fn = fn;
    this.config = config;

    if (typeof config.container === "string") {
      this.container = document.querySelector(config.container) as HTMLElement;
    } else if (config.container) {
      this.container = config.container;
    } else {
      this.container = document.body;
    }

    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d")!;
    this.buildDOM();
    this.wireInput();
    this.runSketch();
    this.startLoop();
    // window.__tekto for agents (tools/snap.mjs): the canvas plus params, logs and errors.
    this.bridge = installAgentBridge({
      owner: this,
      harness: "sketch2d",
      store: this.store,
      commands: this.commands,
      snapshot: (opts?: MarkupCaptureOptions) => plainBundle({
        ...opts,
        title: this.config.title ?? "sketch2d",
        harness: "sketch2d",
        png: this.canvas.toDataURL("image/png"),
        viewport: { width: this.canvas.clientWidth, height: this.canvas.clientHeight },
        context: {
          params: this.store.getAll(),
          // The body's lines plus this frame's: keep the latest value per label.
          logs: [...new Map(this.logs.map(l => [l.label, { ...l }])).values()],
          errors: this.bridge?.errors() ?? [],
        },
      }),
    });
  }

  // ── DOM ──

  private buildDOM() {
    const paper = this.config.style === "paper";
    const t = getTheme(paper ? "paper" : this.config.theme);
    // A shell (the testbench: `<div data-shell>`) shows the title in its own bar, and the
    // paper style has no bar at all: the title is then the first line of the panel.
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

    let menuHost: HTMLElement | null = null;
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

    // Edit ▸ Undo / Redo over the controls, by key in every style; the menu bar in the title
    // bar or a shell's slot (a paper figure has neither).
    this.commands.add(this.history.commands());
    const keys = this.config.keys ?? "page";
    if (keys === "app") { root.tabIndex = -1; root.style.outline = "none"; }   // a click in the app focuses it
    if (keys) this.unbindKeys = this.commands.bindKeys(keys === "app" ? root : window);
    const slot = paper ? null : menuSlot(menuHost);
    this.menus = appTools({ commands: this.commands, theme: t, panel: () => this.panel, menuHost: slot, keys: !keys ? null : keys === "app" ? root : window });

    // Panel
    this.panelEl = document.createElement("div");
    this.panelEl.style.cssText = `
      grid-column:1; grid-row:${showHeader ? 2 : 1}; overflow-y:auto; overflow-x:hidden; padding:0;
      background:${t.panelBg}; border-right:1px solid ${t.border};
    `;
    root.appendChild(this.panelEl);

    let frame: PanelFrame | null = null;
    this.panel = new ControlPanel({
      store: this.store,
      theme: t,
      getButtons: () => this.buttons,
      onAction: () => this.scheduleRerun(),
      onCommit: () => this.history.commit(),   // a finished change: one undo step
      tabs: this.config.tabs,
      sections: this.config.sections,
      onRender: () => frame?.fit(),
    });
    this.panelEl.appendChild(this.panel.el);
    this.store.onChange(() => this.scheduleRerun());

    // The view: the canvas, and under it the status line (lab.log) as a row of its own,
    // so it never covers the drawing. Pinned to its cell: a folded panel leaves the grid flow.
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

    // The panel's frame, as in a 3D sketch: drag its edge, fold it at its corner, or let it
    // size itself to its controls (the default on paper).
    frame = panelFrame({
      root, panelEl: this.panelEl, theme: t, top: headerH,
      width: this.config.panelWidth ?? (paper ? "auto" : 280),
      // A paper figure has no bar: its title is the panel's name (a shell names it already).
      title: this.config.panelTitle ?? (paper ? (inShell ? "" : this.config.title ?? "") : "Parameters"),
      storageKey: this.config.title ?? "sketch2d",
      preferred: () => this.panel.preferredWidth(),
      extra: () => this.panel.sideWidth,
    });

    // Resize canvas to match viewport
    const ro = new ResizeObserver(() => this.resizeCanvas());
    ro.observe(vpWrap);
    this.resizeCanvas();
  }

  private resizeCanvas() {
    const parent = this.canvas.parentElement!;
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

  private wireInput() {
    // Stop touch-drags from scrolling/zooming the page so a sketch can own the gesture.
    this.canvas.style.touchAction = "none";

    const sample = (e: PointerEvent): Pointer2D => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, id: e.pointerId };
    };

    // After a pointer handler the sketch's state may have changed: draw again (once a frame).
    const run = (fns: PointerFn[], p: Pointer2D) => { if (!fns.length) return; for (const fn of fns) fn(p); this.queueDraw(); };

    this.canvas.addEventListener("pointerdown", (e) => {
      const p = sample(e);
      this._mouseX = p.x; this._mouseY = p.y; this._mousePressed = true;
      const hit = this.handleAt(p.x, p.y);
      if (hit) {                                               // a handle takes the press
        this.dragging = { name: hit.name, id: p.id };
        try { this.canvas.setPointerCapture(p.id); } catch { /* synthetic events have no capture */ }
        this.canvas.style.cursor = "grabbing";
        this.queueDraw();
        return;
      }
      run(this.pointerDownFns, p);
    });
    this.canvas.addEventListener("pointermove", (e) => {
      const p = sample(e);
      this._mouseX = p.x; this._mouseY = p.y;
      if (this.dragging && this.dragging.id === p.id) {
        const h = this.handleList.find((x) => x.name === this.dragging!.name);
        const st = this.handleState.get(this.dragging.name);
        if (h && st) { st.value = this.fromScreen(p.x, p.y, h.opts); this.scheduleRerun(); }
        return;
      }
      if (this.handleList.length) this.canvas.style.cursor = this.handleAt(p.x, p.y) ? "grab" : "";
      run(this.pointerMoveFns, p);
    });
    const onUp = (e: PointerEvent) => {
      const p = sample(e);
      this._mouseX = p.x; this._mouseY = p.y; this._mousePressed = false;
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

  private runSketch() {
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

    const usedParams = new Set<string>();
    const lab = this.buildLab(usedParams);

    // Param writes during the run (store.define / defaults) must not
    // re-trigger scheduleRerun via the onChange subscription.
    this._running = true;
    try { this.fn(lab); } catch (e) {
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

    // Only rebuild panel DOM when param structure changes (not on value changes).
    // This preserves slider focus during drag.
    const fingerprint = [...this.items.keys()].sort().join("|")
      + "‖" + this.buttons.map(b => `${b.group}:${b.label}`).join("|");
    if (fingerprint !== this._prevFingerprint) {
      this._prevFingerprint = fingerprint;
      this.panel.render([...this.items.values()]);
    }
    this.history.adopt();                   // controls declared by this run start from their value
    // Logs pushed by the sketch BODY are the persistent baseline; logs pushed
    // inside draw()/animate() are per-frame and reset each frame (see loop).
    this._baseLogCount = this.logs.length;
    this.updateLog();
    this.redraw();
  }

  private redraw() {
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
  private queueDraw() {
    if (this.drawQueued || this.disposed) return;
    this.drawQueued = requestAnimationFrame(() => {
      this.drawQueued = 0;
      if (!this.continuous) { this.redraw(); this.updateLog(); }   // a running animation draws anyway
    });
  }

  // ── Drag handles ──

  private viewOf(opts: DragHandle2DOpts): View2D | null {
    return typeof opts.view === "function" ? opts.view() : opts.view ?? null;
  }
  private toScreen(p: Vec2, opts: DragHandle2DOpts): Vec2 {
    const v = this.viewOf(opts);
    return v ? new Vec2(v.x + p.x * v.scale, v.y - p.y * v.scale) : p;
  }
  private fromScreen(x: number, y: number, opts: DragHandle2DOpts): Vec2 {
    const v = this.viewOf(opts);
    const p = v ? new Vec2((x - v.x) / v.scale, (v.y - y) / v.scale) : new Vec2(x, y);
    if (!opts.constrain) return p;
    const [cx, cy] = opts.constrain(p.x, p.y);
    return new Vec2(cx, cy);
  }
  /** The topmost handle within reach of a canvas point, or null. */
  private handleAt(x: number, y: number): { name: string; opts: DragHandle2DOpts } | null {
    for (let i = this.handleList.length - 1; i >= 0; i--) {
      const h = this.handleList[i];
      const st = this.handleState.get(h.name);
      if (!st) continue;
      const q = this.toScreen(st.value, h.opts);
      if (Math.hypot(q.x - x, q.y - y) <= (h.opts.size ?? 6) + 5) return h;
    }
    return null;
  }
  private drawHandles() {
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
      ctx.strokeStyle = "rgba(255,255,255,.85)";               // a light halo: the ring shows on dark drawings too
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  private scheduleRerun() {
    if (this._running || this.rerunTimer) return;
    this.rerunTimer = requestAnimationFrame(() => {
      this.rerunTimer = 0;
      this.runSketch();
    });
  }

  private buildLab(usedParams: Set<string>): Lab2D {
    const self = this;

    function makeParam<T>(key: string, def: ParamDef, item: ControlItem): Reactive<T> {
      key = ownKey(key, item, usedParams, self.items);
      usedParams.add(key);
      if (!self.store.has(key)) {
        self.store.define(key, def);
        self.items.set(key, item);
      }
      return { get value() { return self.store.get(key) as T; }, set(v: T) { self.store.set(key, v as any); } };
    }

    return {
      message: (text, opts) => message(text, { theme: getTheme(self.config.theme), ...opts }),

      slider(label, min, max, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `slider:${opts?.group ?? ""}:${label}`;
        return makeParam(key,
          { type: "float", min, max, default: def, step: opts?.step ?? (max - min) / 100, unit: opts?.unit, label },
          { key, group, tab: opts?.tab });
      },
      number(label, def, opts) {
        const key = `number:${opts?.group ?? ""}:${label}`;
        return makeParam(key,
          { type: "number", default: def, min: opts?.min, max: opts?.max, step: opts?.step, unit: opts?.unit, label },
          { key, group: opts?.group ?? "Parameters", tab: opts?.tab });
      },
      toggle(label, def = false, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `toggle:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "bool", default: def, label }, { key, group, tab: opts?.tab });
      },
      select(label, options, def, opts) {
        const group = opts?.group ?? "Parameters";
        const key = `select:${opts?.group ?? ""}:${label}`;
        return makeParam(key,
          { type: "select", options, default: def ?? options[0], label },
          { key, group, tab: opts?.tab });
      },
      colorPicker(label, def = "#38d9a9", opts) {
        const group = opts?.group ?? "Display";
        const key = `color:${opts?.group ?? ""}:${label}`;
        return makeParam(key, { type: "color", default: def, label }, { key, group, tab: opts?.tab });
      },
      button(label, action, opts) {
        self.buttons.push({ label, action, group: opts?.group ?? "Actions", tab: opts?.tab });
      },

      draw(fn) { self.drawFn = fn; },
      redraw() { self.queueDraw(); },
      dragHandle(x, y, opts = {}) {
        const name = opts.name ?? `handle:${self.handleList.length}`;
        if (self.handleList.some((h) => h.name === name)) throw new Error(`lab.dragHandle: two handles named "${name}"; give each its own name`);
        const declared = new Vec2(x, y);
        let st = self.handleState.get(name);
        // It follows its declared place until dragged, and again when that place changes.
        if (!st || (self.dragging?.name !== name && st.declared.distTo(declared) > 1e-12)) {
          st = { value: declared, declared };
          self.handleState.set(name, st);
        }
        self.handleList.push({ name, opts });
        return {
          get value() { return self.handleState.get(name)?.value ?? declared; },
          set(v: Vec2) { const cur = self.handleState.get(name); if (cur) { cur.value = new Vec2(v.x, v.y); self.scheduleRerun(); } },
        };
      },
      animate(fn) { self.animateFn = fn; self.continuous = true; },
      once(fn) {
        const i = self._onceSeq++;
        if (!self._onceRan[i]) {
          self._onceRan[i] = true;
          fn();
        }
      },

      get canvas() { return self.canvas; },
      get ctx() { return self.ctx; },
      get width() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.width / dpr;
      },
      get height() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        return self.canvas.height / dpr;
      },
      get dpr() { return Math.min(window.devicePixelRatio, 2); },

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
      noise(x, y?, z?) { return noise(x, y ?? 0, z ?? 0); },
      random(min?, max?) { return self.rng.random(min, max); },
      randomSeed(seed) { self.rng = createRandom(seed); },

      // Input
      get mouseX() { return self._mouseX; },
      get mouseY() { return self._mouseY; },
      get mousePressed() { return self._mousePressed; },
      onPointerDown(fn) { self.pointerDownFns.push(fn); },
      onPointerMove(fn) { self.pointerMoveFns.push(fn); },
      onPointerUp(fn) { self.pointerUpFns.push(fn); },
    };
  }

  private updateLog() {
    const [dim, ink] = this.logColors;
    const html = this.logs.map(l =>
      `<div style="display:flex;gap:8px;white-space:nowrap;">` +
      `<span style="color:${dim}">${escapeHtml(l.label)}</span>` +
      `<span style="color:${ink}">${escapeHtml(l.value)}</span></div>`
    ).join('');
    if (html === this._logHtml) return;   // an animated sketch logs the same lines most frames
    this._logHtml = html;
    this.logEl.style.display = this.logs.length ? "flex" : "none";
    this.logEl.innerHTML = html;
  }

  // ── Animation Loop ──

  private startLoop() {
    const loop = () => {
      if (this.disposed) return;
      if (this.continuous && this.animateFn) {
        const now = performance.now();
        const dt = (now - this.lastTime) / 1000;
        this.lastTime = now;
        // Drop last frame's draw()/animate() logs so per-frame lab.log calls
        // replace instead of accumulate (body-level logs stay).
        this.logs.length = this._baseLogCount;
        this.animateFn((now - this.startTime) / 1000, Math.min(dt, 1 / 15));
        this.redraw();
        this.updateLog();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /** The current value of every control, keyed for `setParams` — save it to reopen a design. */
  getParams(): Record<string, unknown> { return { ...this.store.getAll() }; }

  /** Set controls by label, "Group:Label" or key, and re-run once; reports what it couldn't apply. */
  setParams(values: Record<string, unknown>) { return this.store.setByName(values); }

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
}
