/**
 * The icon buttons that lie on a view, and the column of them for zooming (＋, −, frame):
 * the same in the 3D view (`ShadingBar`) and on a drawing (`SheetCanvas`).
 */

/** An icon for a view's button: lines in a 24 × 24 field, drawn 16 px large. */
export const viewIcon = (body: string) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" `
  + `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const ZOOM_ICONS = {
  // A magnifier with a plus or a minus.
  zoomIn: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/>`),
  zoomOut: viewIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5"/>`),
  // The corners of a view around a dot.
  frame: viewIcon(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>`),
};

/** How much one click on zoom in / out zooms. */
export const ZOOM_STEP = 1.25;

/** On a touch screen the buttons on a view are larger: once per document. */
function ensureStyle(): void {
  if (document.getElementById("tekto-view-buttons")) return;
  const style = document.createElement("style");
  style.id = "tekto-view-buttons";
  style.textContent = "@media (pointer:coarse){.tekto-view-button{min-width:32px;min-height:30px;}.tekto-view-column .tekto-view-button{min-width:38px;min-height:38px;}}";
  document.head.appendChild(style);
}

/** An icon button on a view, and `paint` to show again whether it is `on`. */
export function viewButton(icon: string, title: string, on: () => boolean, run: () => void): { el: HTMLButtonElement; paint: () => void } {
  ensureStyle();
  const b = document.createElement("button");
  b.className = "tekto-view-button";
  b.type = "button";
  b.title = title;
  b.setAttribute("aria-label", title);
  b.innerHTML = icon;
  b.style.cssText = "display:flex;flex:none;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;"
    + "border-radius:5px;cursor:pointer;";
  const paint = () => {
    const active = on();
    b.setAttribute("aria-pressed", String(active));
    b.style.background = active ? "#e8ebf0" : "transparent";
    b.style.color = active ? "#1e1e1e" : "rgba(232,235,240,.72)";
  };
  b.onmouseenter = () => { if (!on()) b.style.color = "#fff"; };
  b.onmouseleave = paint;
  b.onclick = run;
  paint();
  return { el: b, paint };
}

/** The empty column the zoom buttons stand in: place it with `top` and `right`. */
export function viewButtonColumn(): HTMLDivElement {
  const nav = document.createElement("div");
  nav.className = "tekto-view-column";
  nav.style.cssText = "position:absolute;z-index:5;display:flex;flex-direction:column;gap:2px;padding:3px;border-radius:7px;"
    + "background:rgba(30,30,30,.9);border:1px solid rgba(255,255,255,.08);user-select:none;";
  return nav;
}
