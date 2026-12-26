/**
 * The shading bar: a small strip of icons in a corner of the 3D view, as Blender has one in
 * its viewport header. The render style (solid, wireframe, hidden line, ghost), the lighting
 * (Flat, Studio) and the sun (Morning, Noon, Sunset, or a date and a place). The renderer draws it in its own view,
 * so an app only switches it on (`shadingBar: true`); it follows changes made in code. In a
 * strict-2D view (orbit rotation off) it is the 2D palette instead: the hand (drag the view along),
 * zoom in, zoom out, zoom to bounds.
 */
import type { RenderMode, LightingMode } from "../../scene/Scene";
import type { SunPreset } from "./viewRules";
import { viewModeIconSvg } from "../../ui/viewModeIcons";
import type { RendererCore } from "./RendererCore";
import type { Lighting } from "./Lighting";
import type { Marks } from "./Marks";
import type { AmbientOcclusion } from "./AmbientOcclusion";
import { ensureSliderStyle } from "../../ui/ControlPanel";
import { SUN_PLACES, hhmm, sunFor, sunNow, sunTimeZone, type SunSite } from "../../environment/sunSite";
import { SKIES, skySwatch, type SkyName } from "../../environment/skies";

const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" `
  + `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

// The sun's rays, and a half sun on a horizon with an arrow up (morning) or down (sunset).
const RAYS = "M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4";
const HORIZON = (arrow: string) => svg(
  `<path d="M3 19h18M7.5 19a4.5 4.5 0 0 1 9 0M12 9.5V3M4.6 13.6l1.4 1.4M19.4 13.6 18 15"/><path d="${arrow}"/>`);

/** Minimal icons for the lighting and the sun, in `currentColor` on a 24 grid. */
export const SHADING_ICONS = {
  flat: svg(`<circle cx="12" cy="12" r="8" fill="currentColor" fill-opacity="0.35"/>`),
  studio: svg(`<circle cx="12" cy="12" r="8"/><path d="M20 12a8 8 0 0 1-8 8a10 10 0 0 0 8-8z" fill="currentColor" fill-opacity="0.55" stroke="none"/>`
    + `<circle cx="9" cy="9" r="1.7" fill="currentColor" stroke="none"/>`),
  noon: svg(`<circle cx="12" cy="12" r="4"/><path d="${RAYS}"/>`),
  morning: HORIZON("M9 5.5 12 2.5l3 3"),
  sunset: HORIZON("M9 6.5l3 3 3-3"),
  // The sun for a date: a calendar sheet.
  date: svg(`<rect x="4" y="5.5" width="16" height="14" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>`),
  // The sky: a dome over a horizon.
  sky: svg(`<path d="M3 17.5h18M5 17.5a7 7 0 0 1 14 0"/><path d="M8.2 17.5a3.8 3.8 0 0 1 7.6 0" fill="currentColor" fill-opacity="0.4" stroke="none"/>`),
  // Ambient occlusion: two faces meeting, darkened into the corner.
  ao: svg(`<path d="M5 4v15h15"/><path d="M5 9.5v9.5h9.5A9.5 9.5 0 0 0 5 9.5z" fill="currentColor" fill-opacity="0.5" stroke="none"/>`),
  // Overlays: two overlapping rings, as Blender draws it.
  overlays: svg(`<circle cx="9.5" cy="12" r="5.5"/><circle cx="14.5" cy="12" r="5.5"/>`),
  // Frame: the corners of a view around a dot.
  frame: svg(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>`),
  // Snapshot: a camera.
  snapshot: svg(`<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>`),
  // A box with a slice through it.
  section: svg(`<path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5z"/><path d="M4 12.5 12 16l8-3.5M4 12.5 12 9l8 3.5" fill="currentColor" fill-opacity="0.35"/>`),
  flip: svg(`<path d="M8 4v15M5 7l3-3 3 3M16 20V5M13 17l3 3 3-3"/>`),
  // Zoom in / out: a magnifier with a plus or a minus.
  zoomIn: svg(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/>`),
  zoomOut: svg(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5"/>`),
  // The hand: four fingers up, the thumb out to the left.
  hand: svg(`<path d="M7 14V7.3a1.3 1.3 0 0 1 2.6 0V11M9.6 11V5.3a1.3 1.3 0 0 1 2.6 0V11M12.2 11V6.3a1.3 1.3 0 0 1 2.6 0V11`
    + `M14.8 11.5V8.3a1.3 1.3 0 0 1 2.6 0V15a6 6 0 0 1-6 6h-1a5 5 0 0 1-3.9-1.9L3.6 15.4a1.4 1.4 0 0 1 2.1-1.8L7 15"/>`),
};

/** How much one click of the 2D palette's zoom in / out zooms. */
const ZOOM_STEP = 1.25;

const MODES: [RenderMode, string][] = [["solid", "Solid"], ["wireframe", "Wireframe"], ["hiddenline", "Hidden line"], ["ghost", "Ghost"]];
const LIGHTS: [LightingMode, string][] = [["flat", "Flat lighting"], ["studio", "Studio lighting: soft shadows"]];
/** Where the sun menu remembers the place last chosen. */
const SUN_PLACE_KEY = "tekto.sunPlace";
const SUNS: [SunPreset, string][] = [["morning", "Morning"], ["noon", "Noon"], ["sunset", "Sunset"]];

/** What the bar asks of its renderer beyond the parts: overlays, framing, zooming, a snapshot,
 *  and whether the view is strict 2D (orbit rotation off). */
export interface ShadingBarHost {
  readonly overlays: Record<string, boolean>;
  setOverlays(overlays: Record<string, boolean>): void;
  frame(): void;
  zoomBy(factor: number): void;
  readonly orbitRotateEnabled: boolean;
  /** The hand (a strict-2D view's tool): the left button drags the view along. */
  readonly handMode: boolean;
  setHandMode(on: boolean): void;
  /** Hidden line inverse: light lines on a dark page, not dark lines on paper. */
  readonly hiddenLineInverse: boolean;
  setHiddenLineInverse(on: boolean): void;
  saveSnapshot(fileName?: string): void;
  /** The axis widget's element, if there is one: in the header layout the nav column sits under it. */
  readonly navGizmoEl: HTMLElement | null;
}

const OVERLAY_LABELS: Record<string, string> = { grid: "Grid", axes: "Axes", wireframe: "Wireframe", labels: "Labels", notes: "Notes" };

/** Corner of the view the bar sits in. */
export type ShadingBarCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

/** Where the bar sits: a corner of the view, or `"header"` — a strip across the top of the view, as
 *  Blender's viewport header: the app's own controls on its left (`renderer.viewerHeader.left`), the
 *  shading icons, the snapshot and ✎ Markup on its right, and zoom in / out / to bounds in a column
 *  under the axis widget (the hand above them in a strict-2D view). */
export type ShadingBarPlacement = ShadingBarCorner | "header";

/**
 * Which of the viewer's tools an app shows; each is on unless set to false. An app without
 * daylight drops `sun`, a drawing viewer drops `light`, and so on: fewer tools, same places.
 */
export interface ViewerTools {
  /** The render style: solid, wireframe, hidden line, ghost. */
  modes?: boolean;
  /** Flat / Studio lighting, and ambient occlusion beside it. */
  light?: boolean;
  /** Ambient occlusion: false leaves its button out and keeps Flat / Studio. */
  ao?: boolean;
  /** The sun: morning, noon, sunset, or a date, an hour and a place. */
  sun?: boolean;
  /** The sky: a sample sky that lights the model and stands behind it. */
  sky?: boolean;
  /** The section through the model. */
  section?: boolean;
  /** The overlays' switches: grid, axes, wireframe, labels, notes. A list offers only those it
   *  names, for an app with its own control for one of them: `["grid", "axes"]`. */
  overlays?: boolean | readonly string[];
  /** Save the view as a PNG. */
  snapshot?: boolean;
  /** Zoom in / out / to bounds (the column under the axis widget in the header layout). */
  zoom?: boolean;
}

/** The header strip's height in pixels (`shadingBar: "header"`). */
export const VIEWER_HEADER_H = 34;

export class ShadingBar {
  private root = document.createElement("div");
  // Two palettes, one shown: the 3D one (style, lighting, sun, section, overlays) and, in a
  // strict-2D view, the 2D one (the hand, zoom in, zoom out, zoom to bounds).
  private full = document.createElement("div");
  private flat = document.createElement("div");
  private group: HTMLElement = this.full;
  private openPop: HTMLDivElement | null = null;
  /** The header layout's slots: the app's controls (left, right) and where ✎ Markup goes (end). */
  readonly header: { left: HTMLElement; right: HTMLElement; end: HTMLElement } | null = null;
  // The header layout's nav column (zoom in / out / to bounds; the hand in 2D), under the axis widget.
  private nav: HTMLDivElement | null = null;
  private openers = new Map<HTMLDivElement, HTMLButtonElement>();
  // Storeys for the section: a chip each (a plan cut `cutHeight` above its floor), ticks on the slider.
  private levels: { name: string; elevation: number }[] = [];
  private cutHeight = 1.2;
  private levelRow = document.createElement("div");
  private levelPaints: (() => void)[] = [];
  private overlayPaints: (() => void)[] = [];
  private setCut: ((axis: "x" | "y" | "z" | null, coordinate?: number) => void) | null = null;
  private paints: (() => void)[] = [];
  private off: () => void;

  constructor(private core: RendererCore, private lighting: Lighting, private marks: Marks, private ao: AmbientOcclusion,
    private view: ShadingBarHost, placement: ShadingBarPlacement = "top-left", headerHost: HTMLElement | null = null,
    tools: ViewerTools = {}) {
    const host = core.container;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    // The header may sit outside the view's own stacking context (above overlays laid over the view);
    // the nav column stays with the view, under the axis widget.
    const rootHost = placement === "header" && headerHost ? headerHost : host;
    if (rootHost !== host && getComputedStyle(rootHost).position === "static") rootHost.style.position = "relative";
    const isHeader = placement === "header";
    const corner: ShadingBarCorner = isHeader ? "top-left" : placement;
    const [v, h] = [corner.startsWith("top") ? "top" : "bottom", corner.endsWith("left") ? "left" : "right"];
    this.root.dataset.tektoShadingBar = "";
    this.full.style.display = "contents";
    this.flat.style.display = "contents";
    if (isHeader) {
      // Above the ✎ Markup drawing layer (z 20–22), so its Done stays in reach while drawing.
      this.root.style.cssText = `position:absolute;top:0;left:0;right:0;height:${VIEWER_HEADER_H}px;box-sizing:border-box;z-index:23;`
        + "display:flex;align-items:center;gap:2px;padding:0 6px;background:rgba(30,30,30,.96);"
        + "border-bottom:1px solid rgba(255,255,255,.08);user-select:none;";
      this.root.dataset.tektoViewerHeader = "";
      const slot = () => { const d = document.createElement("div"); d.style.cssText = "display:flex;align-items:center;gap:6px;"; return d; };
      const left = slot(), right = slot(), end = slot(), spacer = document.createElement("div");
      spacer.style.cssText = "flex:1;min-width:8px;";
      right.style.marginLeft = end.style.marginLeft = "8px";
      left.dataset.tektoHeaderSlot = "left"; right.dataset.tektoHeaderSlot = "right"; end.dataset.tektoHeaderSlot = "end";
      this.header = { left, right, end };
      this.root.append(left, spacer, this.full, this.flat, right, end);
      this.nav = document.createElement("div");
      this.nav.dataset.tektoNavColumn = "";
      this.nav.style.cssText = "position:absolute;z-index:5;display:flex;flex-direction:column;gap:2px;padding:3px;border-radius:7px;"
        + "background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);user-select:none;";
      host.appendChild(this.nav);
    } else {
      this.root.style.cssText = `position:absolute;${v}:10px;${h}:10px;z-index:5;display:flex;align-items:center;gap:2px;`
        + "padding:3px;border-radius:7px;background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);"
        + "box-shadow:0 2px 8px rgba(0,0,0,.3);user-select:none;";
      this.root.append(this.full, this.flat);
    }

    const scene = core.gScene;
    // Groups of tools with a separator between those that are shown.
    let any = false;
    const group = (shown: boolean | undefined, build: () => void) => {
      if (shown === false) return;
      if (any) this.separator();
      any = true;
      build();
    };
    group(tools.modes, () => {
      for (const [mode, label] of MODES) {
        // Hidden line, clicked again: the drawing turns inverse (light lines on dark) and back.
        const again = mode === "hiddenline";
        this.button(viewModeIconSvg(mode, 16), again ? `${label}: dark lines on paper (click again for the inverse)` : label, () => scene.renderMode === mode,
          () => { if (again && scene.renderMode === mode) this.view.setHiddenLineInverse(!this.view.hiddenLineInverse); else scene.setRenderMode(mode); });
      }
    });
    group(tools.light, () => {
      for (const [mode, label] of LIGHTS) this.button(SHADING_ICONS[mode], label, () => scene.lightingMode === mode, () => scene.setLightingMode(mode));
      if (tools.ao !== false) this.button(SHADING_ICONS.ao, "Ambient occlusion: darker where surfaces meet (Solid, perspective)", () => this.ao.enabled, () => this.ao.set(!this.ao.enabled));
    });
    const sunAndSection = tools.sun !== false || tools.sky !== false || tools.section !== false;
    group(sunAndSection, () => {
      if (tools.sun !== false) {
        const sunPop = this.popover(v, h);
        sunPop.style.flexDirection = "column";
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:2px;";
        sunPop.appendChild(row);
        const sun = this.button(SHADING_ICONS.noon, "Sun: morning, noon, sunset, or a date and a place", () => this.openPop === sunPop, () => this.toggle(sunPop));
        this.openers.set(sunPop, sun);
        this.paints.push(() => { sun.innerHTML = SHADING_ICONS[this.sunIcon()]; });
        const tile = (b: HTMLButtonElement) => {
          b.style.width = "54px";
          b.style.height = "42px";
          b.style.flexDirection = "column";
          b.style.gap = "4px";
        };
        const caption = (label: string) => `<span style="font:500 9.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label}</span>`;
        for (const [preset, label] of SUNS) {
          tile(this.button(`${SHADING_ICONS[preset]}${caption(label)}`,
            `${label}: Studio, the light following the sun`, () => this.lighting.currentSunPreset === preset,
            () => { this.lighting.sunPreset(preset); this.toggle(null); }, row));
        }
        // The fourth sun: a date, an hour and a place (its fields open under the row).
        tile(this.button(`${SHADING_ICONS.date}${caption("Date")}`,
          "Date: the sun for a date, an hour and a place", () => !!this.lighting.currentSunSite,
          () => this.lighting.sunAt(this.sunState), row));
        this.sunControls(sunPop);
      }

      // The sky: a sample sky to light the model and stand behind it, how strong, and whether it shows.
      if (tools.sky !== false) {
        const skyPop = this.popover(v, h);
        skyPop.style.flexDirection = "column";
        skyPop.dataset.tektoSky = "";
        this.openers.set(skyPop, this.button(SHADING_ICONS.sky, "Sky: light the model with a sky, and show it behind", () => this.openPop === skyPop || !!this.lighting.skyName, () => this.toggle(skyPop)));
        this.skyControls(skyPop);
      }

      // The section: which way it cuts, where (a slider in metres), which side stays.
      if (tools.section !== false) {
        const cutPop = this.popover(v, h);
        cutPop.style.flexDirection = "column";
        cutPop.style.gap = "6px";
        this.openers.set(cutPop, this.button(SHADING_ICONS.section, "Section: cut the model", () => this.openPop === cutPop || !!this.marks.section, () => this.toggle(cutPop)));
        this.sectionControls(cutPop);
      }
    });

    // Overlays: a switch each for what is drawn over the model (and any the app registered).
    group(tools.overlays !== false || tools.snapshot !== false || (!isHeader && tools.zoom !== false), () => {
      if (tools.overlays !== false) {
        const overlayPop = this.popover(v, h);
        overlayPop.style.flexDirection = "column";
        overlayPop.style.minWidth = "120px";
        this.openers.set(overlayPop, this.button(SHADING_ICONS.overlays, typeof tools.overlays === "object" ? "Overlays: what is drawn over the model" : "Overlays: grid, axes, wireframe, labels, notes", () => this.openPop === overlayPop, () => this.toggle(overlayPop)));
        let listed = "";
        this.paints.push(() => {
          const offered = tools.overlays;
          const names = Object.keys(this.view.overlays).filter((n) => typeof offered !== "object" || offered.includes(n));
          if (names.join() === listed) return;                          // rebuilt only when the list changes
          listed = names.join();
          overlayPop.replaceChildren();
          this.overlayPaints = [];
          for (const name of names) {
            const label = OVERLAY_LABELS[name] ?? name[0].toUpperCase() + name.slice(1);
            const b = this.button(`<span style="width:14px;font:600 11px/1 system-ui,sans-serif">${"✓"}</span>`
              + `<span style="font:500 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${escapeHtml(label)}</span>`,
              `${label}: show or hide`, () => false,                     // a checklist: a tick, not a filled button
              () => this.view.setOverlays({ [name]: !(this.view.overlays[name] ?? false) }), overlayPop, this.overlayPaints);
            b.style.width = "auto";
            b.style.justifyContent = "flex-start";
            b.style.gap = "6px";
            b.style.padding = "0 10px 0 6px";
            const tick = b.firstElementChild as HTMLElement;
            this.overlayPaints.push(() => {
              const on = !!this.view.overlays[name];
              tick.style.visibility = on ? "visible" : "hidden";
              b.style.color = on ? "#e8ebf0" : "rgba(232,235,240,.5)";
              b.setAttribute("aria-pressed", String(on));
            });
          }
        });
        this.paints.push(() => { for (const p of this.overlayPaints) p(); });
      }

      // Frame the selection or everything (the header layout has it in the nav column); save the view.
      if (!isHeader && tools.zoom !== false) this.button(SHADING_ICONS.frame, "Frame: the selection, or everything", () => false, () => this.view.frame());
      if (tools.snapshot !== false) this.button(SHADING_ICONS.snapshot, "Snapshot: save the view as a PNG", () => false, () => this.view.saveSnapshot());
    });

    // The 2D palette, for a strict-2D view (orbit rotation off): a flat sheet has no style,
    // lighting, sun or section to choose — only how much of it to see. In the header layout the
    // zoom is in the nav column (in 2D and 3D), and the 2D header keeps just the snapshot.
    this.group = this.flat;
    if (isHeader && tools.snapshot !== false) this.button(SHADING_ICONS.snapshot, "Snapshot: save the view as a PNG", () => false, () => this.view.saveSnapshot());
    this.group = this.nav ?? this.flat;
    const hand = this.button(SHADING_ICONS.hand, "Hand: drag the view along (click again to stop)",
      () => this.view.handMode, () => this.view.setHandMode(!this.view.handMode));
    this.button(SHADING_ICONS.zoomIn, "Zoom in", () => false, () => this.view.zoomBy(ZOOM_STEP));
    this.button(SHADING_ICONS.zoomOut, "Zoom out", () => false, () => this.view.zoomBy(1 / ZOOM_STEP));
    this.button(SHADING_ICONS.frame, "Zoom to bounds: the selection, or everything", () => false, () => this.view.frame());
    this.paints.push(() => {
      const flat = !this.view.orbitRotateEnabled;
      this.root.dataset.palette = flat ? "2d" : "3d";
      this.full.style.display = flat || this.toolsHidden ? "none" : "contents";
      this.flat.style.display = flat && !this.toolsHidden ? "contents" : "none";
      if (this.nav) this.nav.style.display = this.toolsHidden || tools.zoom === false ? "none" : "flex";
      hand.style.display = flat ? "flex" : "none";            // a flat sheet's tool (the nav column shows in 3D too)
      if (flat && this.openPop) { this.openPop.style.display = "none"; this.openPop = null; }
      if (this.nav) this.placeNav();
    });
    rootHost.appendChild(this.root);
    if (this.nav) requestAnimationFrame(() => this.placeNav());   // once laid out

    // Follow the state wherever it is changed.
    this.off = scene.on((e) => { if (e.type === "scene:renderMode" || e.type === "scene:lightingMode") this.paint(); });
    this.paint();
  }

  private toolsHidden = false;
  /** Hide or show the tools (the header strip itself stays, with the app's slots and ✎ Markup). */
  setToolsVisible(visible: boolean): void {
    this.toolsHidden = !visible;
    if (!visible && this.openPop) { this.openPop.style.display = "none"; this.openPop = null; }
    this.paint();
  }

  /** Redraw which buttons are on (after a change made elsewhere, such as the sun moved in code). */
  paint(): void { for (const p of this.paints) p(); }

  /** The nav column under the axis widget, or right under the header without one (a strict-2D view). */
  private placeNav(): void {
    const nav = this.nav!, g = this.view.navGizmoEl;
    const under = !!g && g.style.display !== "none" && g.offsetHeight > 0;
    nav.style.top = `${under ? g!.offsetTop + g!.offsetHeight + 6 : VIEWER_HEADER_H + 8}px`;
    nav.style.right = `${under ? 12 + Math.max(0, (g!.offsetWidth - nav.offsetWidth) / 2) : 12}px`;
  }

  /** A popover under the bar (above it when the bar sits at the bottom). */
  private popover(v: string, h: string): HTMLDivElement {
    const pop = document.createElement("div");
    pop.style.cssText = `position:absolute;${v === "top" ? "top" : "bottom"}:calc(100% + 6px);${h}:0;display:none;gap:2px;`
      + "padding:4px;border-radius:7px;background:rgba(37,37,38,.98);border:1px solid rgba(255,255,255,.08);"
      + "box-shadow:0 4px 14px rgba(0,0,0,.4);";
    this.root.appendChild(pop);
    return pop;
  }

  /** Open one popover (closing the other), or close it if it is open; null closes. */
  private toggle(pop: HTMLDivElement | null): void {
    const next = pop && this.openPop !== pop ? pop : null;
    if (this.openPop) this.openPop.style.display = "none";
    if (next) next.style.display = "flex";
    this.openPop = next;
    if (next) this.placePop(next);
    this.paint();
  }

  /** In the header: a popover under its button, kept inside the header's width. */
  private placePop(pop: HTMLDivElement): void {
    const opener = this.header ? this.openers.get(pop) : undefined;
    if (opener) pop.style.left = `${Math.max(0, Math.min(opener.offsetLeft, this.root.clientWidth - pop.offsetWidth - 4))}px`;
  }

  // ── The sky ─────────────────────────────────────────────────────────────────────────────
  /** The sky popover: a tile per sample sky (and none), how strong, and whether it shows behind the model. */
  private skyControls(pop: HTMLDivElement): void {
    ensureSliderStyle(document);
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:2px;";
    pop.appendChild(row);
    const caption = (label: string) => `<span style="font:500 9.5px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label}</span>`;
    const swatch = (css: string) => `<span style="width:34px;height:18px;border-radius:3px;border:1px solid rgba(255,255,255,.18);background:${css}"></span>`;
    const tile = (b: HTMLButtonElement) => { b.style.width = "54px"; b.style.height = "44px"; b.style.flexDirection = "column"; b.style.gap = "5px"; };
    // how the sky up now is shown, kept when another is picked
    const shown = () => ({ intensity: this.lighting.skyName ? this.lighting.skyIntensity : 1, background: this.lighting.skyName ? this.lighting.skyBackground : true });
    const pick = (name: SkyName | null) => {
      if (!name) { this.lighting.setSky(null); this.paint(); return; }
      // a sky lights only Studio's materials
      this.core.gScene.setLightingMode("studio");
      this.lighting.setSky(name, shown());
      this.paint();
    };
    const none = this.button(`${swatch("transparent")}${caption("None")}`, "No sky: the plain page behind the model", () => !this.lighting.skyName, () => pick(null), row);
    tile(none);
    none.dataset.sky = "none";
    for (const sky of SKIES) {
      const b = this.button(`${swatch(skySwatch(sky.name))}${caption(sky.label)}`, `${sky.label}: ${sky.hint}`, () => this.lighting.skyName === sky.name, () => pick(sky.name), row);
      tile(b);
      b.dataset.sky = sky.name;
    }

    const form = document.createElement("div");
    form.style.cssText = "display:flex;align-items:center;gap:8px;padding:7px 4px 4px;margin-top:2px;"
      + "border-top:1px solid rgba(255,255,255,.1);color:rgba(232,235,240,.72);"
      + "font:11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
    const label = document.createElement("span");
    label.textContent = "Strength";
    const strength = document.createElement("input");
    strength.type = "range";
    [strength.min, strength.max, strength.step] = ["0", "2", "0.05"];
    strength.className = "tekto-slider";
    strength.title = "How strongly the sky lights the model (lower it inside a building: this light passes through walls)";
    strength.setAttribute("aria-label", "Sky strength");
    strength.style.cssText = "flex:1;width:0;min-width:60px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    const value = document.createElement("span");
    value.style.cssText = "flex:0 0 28px;text-align:right;color:#e8ebf0;font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
    const behind = document.createElement("label");
    behind.title = "Show the sky behind the model, or keep the plain page and only its light";
    behind.style.cssText = "display:flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap;";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.style.cssText = "margin:0;accent-color:#e8ebf0;";
    behind.append(box, "Behind the model");
    form.append(label, strength, value, behind);
    pop.appendChild(form);

    const again = (change: { intensity?: number; background?: boolean }) => {
      const name = this.lighting.skyName;
      if (!name) return;
      if (name === "custom") {
        // the app's own image: only how it is shown is the bar's to change
        const s = this.core.threeScene as unknown as { environmentIntensity?: number; backgroundIntensity?: number };
        if (change.intensity !== undefined) { this.lighting.skyIntensity = s.environmentIntensity = s.backgroundIntensity = change.intensity; this.core.requestRender(); }
        if (change.background !== undefined) this.lighting.setEnvironmentBackground(change.background);
      } else this.lighting.setSky(name, { ...shown(), ...change });
      this.paint();
    };
    strength.addEventListener("input", () => again({ intensity: Number(strength.value) }));
    box.addEventListener("change", () => again({ background: box.checked }));
    this.paints.push(() => {
      const on = !!this.lighting.skyName;
      form.style.opacity = on ? "1" : "0.4";
      strength.disabled = box.disabled = !on;
      const s = shown();
      if (document.activeElement !== strength) strength.value = String(s.intensity);
      value.textContent = s.intensity.toFixed(2);
      box.checked = on && s.background;
    });
  }

  // ── The sun for a date and a place ──────────────────────────────────────────────────────
  /** What the Date sun's fields hold: the place last chosen (remembered), today, 13:30. */
  private sunState: SunSite = (() => {
    const z = SUN_PLACES[0];
    let place: Partial<SunSite> = { place: z.name, latitude: z.latitude, longitude: z.longitude, timeZone: z.timeZone };
    try {
      const stored = JSON.parse(localStorage.getItem(SUN_PLACE_KEY) ?? "null");
      if (stored && Number.isFinite(stored.latitude) && Number.isFinite(stored.longitude)) {
        place = { place: stored.place, latitude: stored.latitude, longitude: stored.longitude, timeZone: stored.timeZone };
      }
    } catch { /* no storage: Zurich */ }
    return { ...place, date: new Date().toISOString().slice(0, 10), hour: 13.5 } as SunSite;
  })();

  /** The sun button's icon: the named sun, or for a date the one nearest its hour. */
  private sunIcon(): "morning" | "noon" | "sunset" {
    const site = this.lighting.currentSunSite;
    if (!site) return this.lighting.currentSunPreset ?? "noon";
    return this.lighting.sunAltitude() > 20 ? "noon" : site.hour < 12 ? "morning" : "sunset";
  }

  /** The Date sun's fields under the sun popover's row: place, latitude and longitude, north, date, hour. */
  private sunControls(pop: HTMLDivElement): void {
    ensureSliderStyle(document);
    const form = document.createElement("div");
    form.dataset.tektoSunDate = "";
    form.style.cssText = "display:none;flex-direction:column;gap:6px;padding:6px 4px 4px;margin-top:2px;"
      + "border-top:1px solid rgba(255,255,255,.1);color:rgba(232,235,240,.72);"
      + "font:11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
    const FIELD = "box-sizing:border-box;height:22px;min-width:0;padding:0 5px;border:1px solid rgba(255,255,255,.14);"
      + "border-radius:4px;background:#141414;color:#e8ebf0;font:inherit;color-scheme:dark;";
    const line = (label: string, ...controls: HTMLElement[]) => {
      const l = document.createElement("div");
      l.style.cssText = "display:flex;align-items:center;gap:6px;";
      const name = document.createElement("span");
      name.textContent = label;
      name.style.cssText = "flex:0 0 38px;";
      l.append(name, ...controls);
      form.appendChild(l);
    };
    const field = <K extends "input" | "select">(tag: K, label: string, type?: string): HTMLElementTagNameMap[K] => {
      const f = document.createElement(tag);
      if (type) (f as HTMLInputElement).type = type;
      f.setAttribute("aria-label", label);
      f.title = label;
      f.style.cssText = `${FIELD}flex:1;`;
      return f;
    };

    const place = field("select", "Place");
    for (const p of SUN_PLACES) place.add(new Option(p.name, p.name));
    place.add(new Option("Other", ""));
    const lat = field("input", "Latitude, north positive", "number");
    const lon = field("input", "Longitude, east positive", "number");
    lat.step = lon.step = "0.01";
    [lat.min, lat.max, lon.min, lon.max] = ["-85", "85", "-180", "180"];
    const north = field("input", "North: degrees clockwise from the model's +Y axis (up on the plan)", "range");
    [north.min, north.max, north.step] = ["0", "360", "1"];
    const date = field("input", "Date", "date");
    const time = field("input", "Time of day (standard time)", "range");
    [time.min, time.max, time.step] = ["0", "24", "0.25"];
    const value = () => {
      const v = document.createElement("span");
      v.style.cssText = "flex:0 0 38px;text-align:right;color:#e8ebf0;font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
      return v;
    };
    for (const slider of [time, north]) {
      slider.className = "tekto-slider";
      slider.style.cssText = "flex:1;width:0;min-width:40px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    }
    const clock = value(), bearing = value();
    const readout = document.createElement("span");
    readout.dataset.tektoSunReadout = "";
    readout.style.cssText = "flex:1;white-space:nowrap;";
    const now = document.createElement("button");
    now.type = "button";
    now.textContent = "Now";
    now.title = "Today, at this hour";
    now.style.cssText = `${FIELD}cursor:pointer;padding:0 9px;`;
    line("Place", place);
    line("Lat", lat, lon);
    line("North", north, bearing);
    line("Date", date);
    line("Time", time, clock);
    const foot = document.createElement("div");
    foot.style.cssText = "display:flex;align-items:center;gap:6px;padding-top:2px;";
    foot.append(readout, now);
    form.appendChild(foot);
    pop.appendChild(form);

    const apply = (change: Partial<SunSite>) => {
      this.sunState = { ...this.sunState, ...change };
      const { place: name, latitude, longitude, timeZone } = this.sunState;
      try { localStorage.setItem(SUN_PLACE_KEY, JSON.stringify({ place: name, latitude, longitude, timeZone })); } catch { /* not remembered */ }
      this.lighting.sunAt(this.sunState);
      this.paint();
    };
    const num = (el: HTMLInputElement, fallback: number) => {
      const v = Number(el.value);
      return el.value === "" || !Number.isFinite(v) ? fallback : Math.min(Number(el.max), Math.max(Number(el.min), v));
    };
    place.addEventListener("change", () => {
      const p = SUN_PLACES.find((q) => q.name === place.value);
      if (p) apply({ place: p.name, latitude: p.latitude, longitude: p.longitude, timeZone: p.timeZone });
      else apply({ place: undefined, timeZone: undefined });           // the hour by the longitude
    });
    const moved = () => apply({ place: undefined, timeZone: undefined, latitude: num(lat, this.sunState.latitude), longitude: num(lon, this.sunState.longitude) });
    lat.addEventListener("change", moved);
    lon.addEventListener("change", moved);
    date.addEventListener("change", () => { if (date.value) apply({ date: date.value }); });
    time.addEventListener("input", () => apply({ hour: Number(time.value) }));
    north.addEventListener("input", () => apply({ north: Number(north.value) % 360 }));
    now.addEventListener("click", () => apply(sunNow(this.sunState)));

    const set = (el: HTMLInputElement | HTMLSelectElement, value: string) => { if (document.activeElement !== el && el.value !== value) el.value = value; };
    this.paints.push(() => {
      const site = this.lighting.currentSunSite;
      const shown = form.style.display !== "none";
      form.style.display = site ? "flex" : "none";
      if (!site) return;
      this.sunState = { ...site };                                     // also when set in code (renderer.setSunAt)
      set(place, site.place && SUN_PLACES.some((p) => p.name === site.place) ? site.place : "");
      set(lat, site.latitude.toFixed(2));
      set(lon, site.longitude.toFixed(2));
      set(date, site.date);
      set(time, String(site.hour));
      clock.textContent = hhmm(site.hour);
      const turned = ((site.north ?? 0) % 360 + 360) % 360;
      set(north, String(turned));
      bearing.textContent = `${Math.round(turned)}°`;
      const s = sunFor(site), deg = (r: number) => Math.round(r * 180 / Math.PI), tz = sunTimeZone(site);
      readout.textContent = `${s.isDaytime ? `Alt ${deg(s.altitude)}° · Az ${deg(s.azimuth)}°` : "Below the horizon"} · UTC${tz < 0 ? "−" : "+"}${Math.abs(tz)}`;
      if (!shown && this.openPop === pop) this.placePop(pop);          // wider now: keep it inside the header
    });
  }

  /** The section popover's controls, kept in step with the cut however it was set. */
  private sectionControls(pop: HTMLDivElement): void {
    const up = this.core.isZUp ? "z" : "y";
    const axes: [string, "x" | "y" | "z" | null, string][] = [
      ["Off", null, "No section"], ["Plan", up, "Plan: a horizontal cut"],
      ["X", "x", "A cut across X"], ...(this.core.isZUp ? [["Y", "y", "A cut across Y"]] : [["Z", "z", "A cut across Z"]]) as [string, "x" | "y" | "z", string][],
    ];
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:2px;align-items:center;";
    pop.appendChild(row);
    const range = (axis: "x" | "y" | "z"): [number, number] | null => {
      const b = this.core.contentBox();
      return b.isEmpty() ? null : [b.min[axis], b.max[axis]];
    };
    // In the scene's units a cut is a coordinate; without them, a share of the content (`at`),
    // which stays where it is relative to the content as the content changes.
    const units = this.core.config.units;
    type Where = { coordinate: number } | { at: number };
    const here = (): Where | undefined => {
      const sec = this.marks.section;
      return !sec ? undefined : sec.coordinate !== undefined ? { coordinate: sec.coordinate } : { at: sec.at ?? 0.5 };
    };
    const set = (axis: "x" | "y" | "z" | null, where?: Where, flip = this.marks.section?.flip ?? false) => {
      if (!axis) { this.marks.setSection(null); this.paint(); return; }
      const r = range(axis);
      const w: Where = where ?? (units ? { coordinate: r ? (r[0] + r[1]) / 2 : 0 } : { at: 0.5 });
      this.marks.setSection({ axis, ...w, ...(flip ? { flip } : {}) });
      this.paint();
    };
    /** The readout: the coordinate in the scene's units, or its share of the content. */
    const show = (c: number, r: [number, number]) => units
      ? `${c.toFixed(2)} ${units}`
      : `${Math.round(((c - r[0]) / Math.max(r[1] - r[0], 1e-12)) * 100)} %`;
    for (const [label, axis, title] of axes) {
      const b = this.button(`<span style="font:600 10px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${label}</span>`,
        title, () => (this.marks.section?.axis ?? null) === axis, () => set(axis, axis === this.marks.section?.axis ? here() : undefined), row);
      b.style.width = label.length > 1 ? "36px" : "26px";
    }
    const sep = document.createElement("div");
    sep.style.cssText = "width:1px;height:16px;margin:0 3px;background:rgba(255,255,255,.14);";
    row.appendChild(sep);
    this.setCut = (axis, coordinate) => set(axis, coordinate === undefined ? undefined : { coordinate });
    this.levelRow.style.cssText = "display:none;flex-wrap:wrap;gap:2px;max-width:220px;";
    this.paints.push(() => { for (const p of this.levelPaints) p(); });
    this.button(SHADING_ICONS.flip, "Keep the other side", () => !!this.marks.section?.flip,
      () => { const sec = this.marks.section; if (sec) set(sec.axis, here(), !sec.flip); }, row);

    // Where: a slider over the content's extent along the axis (in scene coordinates).
    ensureSliderStyle(document);
    const line = document.createElement("div");
    line.style.cssText = "display:flex;gap:8px;align-items:center;padding:2px 4px 4px;";
    const slider = document.createElement("input");
    slider.type = "range";
    slider.className = "tekto-slider";
    slider.setAttribute("aria-label", "Section position");
    slider.style.cssText = "width:150px;--tekto-track:rgba(255,255,255,.18);--tekto-thumb:#e8ebf0;";
    const value = document.createElement("span");
    value.style.cssText = "min-width:52px;text-align:right;color:rgba(232,235,240,.8);font:11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;";
    // The levels as ticks under the slider (plan cuts only).
    const track = document.createElement("div");
    track.style.cssText = "position:relative;width:150px;height:16px;display:flex;align-items:center;";
    const ticks = document.createElement("div");
    ticks.style.cssText = "position:absolute;left:3px;right:3px;bottom:-3px;height:4px;pointer-events:none;";
    track.append(slider, ticks);
    line.append(track, value);
    pop.append(this.levelRow, line);
    const planAxis = this.core.isZUp ? "z" : "y";
    /** Where a plan cut snaps: each storey's floor plus the cut height. */
    const planCuts = () => this.levels.map((l) => l.elevation + this.cutHeight);

    // Moving it re-cuts every object: at most once a frame; the plane shows while it moves.
    let pending: number | null = null, frame = 0, hide = 0;
    slider.addEventListener("input", () => {
      pending = Number(slider.value);
      // Near a storey's plan height: snap to it.
      if (this.marks.section?.axis === planAxis && this.levels.length) {
        const span = Number(slider.max) - Number(slider.min);
        const near = planCuts().reduce((best, c) => Math.abs(c - pending!) < Math.abs(best - pending!) ? c : best, Infinity);
        if (Math.abs(near - pending) < span * 0.02) { pending = near; slider.value = String(near); }
      }
      value.textContent = show(pending, [Number(slider.min), Number(slider.max)]);
      this.marks.showSectionPlane(true);
      clearTimeout(hide);
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        const sec = this.marks.section;
        if (sec && pending !== null) {
          const { at: _share, coordinate: _c, ...rest } = sec;
          const lo = Number(slider.min), hi = Number(slider.max);
          this.marks.setSection(units || hi <= lo ? { ...rest, coordinate: pending } : { ...rest, at: (pending - lo) / (hi - lo) });
          this.paint();                                                  // a storey's chip lights when it lands on one
        }
        this.marks.showSectionPlane(true);
      });
    });
    const settle = () => { clearTimeout(hide); hide = window.setTimeout(() => this.marks.showSectionPlane(false), 600); };
    slider.addEventListener("change", settle);
    slider.addEventListener("pointerup", settle);

    this.paints.push(() => {
      const sec = this.marks.section;
      const r = sec ? range(sec.axis) : null;
      line.style.opacity = sec && r ? "1" : "0.35";
      slider.disabled = !(sec && r);
      if (sec && r) {
        slider.min = String(r[0]);
        slider.max = String(r[1]);
        slider.step = String(Math.max((r[1] - r[0]) / 500, 1e-4));
        const c = this.marks.sectionCoordinate() ?? r[0];
        if (document.activeElement !== slider) slider.value = String(c);
        value.textContent = show(c, r);
      } else {
        value.textContent = "—";
      }
      ticks.replaceChildren();
      if (sec && r && sec.axis === planAxis && r[1] > r[0]) {
        for (const l of this.levels) {
          const f = (l.elevation - r[0]) / (r[1] - r[0]);
          if (f < -1e-9 || f > 1 + 1e-9) continue;
          const t = document.createElement("div");
          t.dataset.level = l.name;
          t.style.cssText = `position:absolute;left:${(f * 100).toFixed(2)}%;width:1px;height:4px;background:rgba(232,235,240,.6);`;
          ticks.appendChild(t);
        }
      }
    });
  }

  /** The storeys: a chip each in the section popover, cutting its plan `cutHeight` above the floor. */
  setLevels(levels: readonly { name: string; elevation: number }[], cutHeight: number): void {
    this.levels = [...levels].sort((a, b) => a.elevation - b.elevation);
    this.cutHeight = cutHeight;
    this.levelRow.replaceChildren();
    this.levelPaints = [];
    this.levelRow.style.display = this.levels.length ? "flex" : "none";
    const planAxis = this.core.isZUp ? "z" : "y";
    for (const l of this.levels) {
      const at = l.elevation + cutHeight;
      const b = this.button(`<span style="font:600 10px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">${escapeHtml(l.name)}</span>`,
        `Plan of ${l.name}: cut ${cutHeight} m above ${l.elevation} m`,
        () => this.marks.section?.axis === planAxis && Math.abs((this.marks.sectionCoordinate() ?? NaN) - at) < 1e-6,
        () => this.setCut?.(planAxis, at), this.levelRow, this.levelPaints);
      b.style.width = "auto";
      b.style.padding = "0 8px";
    }
    this.paint();
  }

  private button(icon: string, title: string, on: () => boolean, run: () => void, parent: HTMLElement = this.group, paints = this.paints): HTMLButtonElement {
    const b = document.createElement("button");
    b.type = "button";
    b.title = title;
    b.setAttribute("aria-label", title);
    b.innerHTML = icon;
    b.style.cssText = "display:flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;"
      + "border-radius:5px;cursor:pointer;";
    const paint = () => {
      const active = on();
      b.setAttribute("aria-pressed", String(active));
      b.style.background = active ? "#e8ebf0" : "transparent";
      b.style.color = active ? "#1e1e1e" : "rgba(232,235,240,.72)";
    };
    b.onmouseenter = () => { if (!on()) b.style.color = "#fff"; };
    b.onmouseleave = paint;
    b.onclick = () => { run(); this.paint(); };
    paints.push(paint);
    parent.appendChild(b);
    return b;
  }

  private separator(): void {
    const s = document.createElement("div");
    s.style.cssText = "width:1px;height:18px;margin:0 3px;background:rgba(255,255,255,.14);";
    this.group.appendChild(s);
  }

  dispose(): void {
    this.off();
    this.marks.showSectionPlane(false);
    this.root.remove();
    this.nav?.remove();
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
