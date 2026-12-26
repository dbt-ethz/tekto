/** What a finger needs that a mouse does not: a long press for the right click, and larger things to hit. */

/** Is a finger the main pointer (a phone, a tablet)? */
export const isTouch = (): boolean => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

const HOLD_MS = 500, SLACK_PX = 8;

/**
 * A finger held still on `el` for half a second: on a touch screen, what a right click is for a
 * mouse. `fn` gets where; answer `false` to let the press go on as if nothing had happened.
 * What the browser would make of the same press (a click as the finger lifts, a `contextmenu`
 * of its own on Android) is kept from the page. Returns the unsubscribe.
 */
export function longPress(el: HTMLElement, fn: (at: { x: number; y: number }, target: EventTarget | null) => boolean | void): () => void {
  const fingers = new Set<number>();              // those that went down on it
  let timer = 0, from = { x: 0, y: 0 }, quietUntil = 0;
  const stop = () => { if (timer) clearTimeout(timer); timer = 0; };
  const down = (e: PointerEvent) => {
    if (e.pointerType !== "touch") return;
    fingers.add(e.pointerId);
    stop();
    if (fingers.size > 1) return;                       // two fingers zoom
    from = { x: e.clientX, y: e.clientY };
    const target = e.target;
    timer = window.setTimeout(() => {
      timer = 0;
      if (fn(from, target) !== false) quietUntil = Infinity;    // until the finger lifts, and a moment more
    }, HOLD_MS);
  };
  const move = (e: PointerEvent) => { if (timer && Math.hypot(e.clientX - from.x, e.clientY - from.y) > SLACK_PX) stop(); };
  const up = (e: PointerEvent) => {
    if (!fingers.delete(e.pointerId)) return;
    stop();
    if (quietUntil === Infinity) quietUntil = performance.now() + 400;
  };
  const quiet = (e: Event) => { if (performance.now() < quietUntil) { e.preventDefault(); e.stopPropagation(); } else if (e.type === "contextmenu") stop(); };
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
