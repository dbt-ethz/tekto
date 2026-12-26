/**
 * The number field of tekto's panels: type an exact value, a sum or a length in another unit;
 * step it with the arrows (keys or buttons); drag it sideways. A slider's value is one too.
 *
 * Pure DOM; the look comes from the theme and the shared stylesheet in ControlPanel.ts.
 */
import { METRES, type LengthUnit } from "../io/units";
import type { Theme } from "./theme";

/**
 * What a person typed into a number field, as a number: `"2.735"`, `"2,735"`, `"3*0.625"`,
 * `"(4 + 1.2) / 2"`, `"pi/4"`. In a field with a length `unit` ("m", "mm" …) a number may carry
 * its own: `"275 cm"` is 2.75 in metres, `"2 m + 35 mm"` 2.035. `undefined` when it is not a number.
 *
 *   parseNumber("275 cm", "m");   // 2.75
 */
export function parseNumber(text: string, unit?: string): number | undefined {
  // A comma is a decimal point (there are no functions here whose arguments it could separate).
  const s = text.trim().toLowerCase().replace(/,/g, ".").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  const own = unit?.trim().toLowerCase() ?? "";
  let i = 0;
  const space = () => { while (s[i] === " ") i++; };
  const take = (c: string): boolean => { space(); if (s[i] !== c) return false; i++; return true; };
  const fail = (): never => { throw new Error("not a number"); };

  /** A unit right after a number: how many of the field's own units it is. */
  const factor = (): number => {
    const m = /^\s*([a-z°"'%]+)/.exec(s.slice(i));
    if (!m) return 1;
    i += m[0].length;
    const u = m[1] === '"' ? "in" : m[1] === "'" ? "ft" : m[1];
    if (u === own || (own === "°" && u === "deg")) return 1;
    if (u in METRES && own in METRES) return METRES[u as LengthUnit] / METRES[own as LengthUnit];
    return fail();
  };
  const atom = (): number => {
    space();
    if (take("(")) { const v = sum(); if (!take(")")) fail(); return v; }
    if (/^(pi|π)/.test(s.slice(i))) { i += s[i] === "π" ? 1 : 2; return Math.PI; }
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i));
    if (!m) return fail();
    i += m[0].length;
    return Number(m[0]) * factor();
  };
  const power = (): number => { const b = atom(); return take("^") ? b ** signed() : b; };
  const signed = (): number => take("-") ? -signed() : take("+") ? signed() : power();
  const product = (): number => {
    let v = signed();
    for (;;) { if (take("*")) v *= signed(); else if (take("/")) v /= signed(); else return v; }
  };
  const sum = (): number => {
    let v = product();
    for (;;) { if (take("+")) v += product(); else if (take("-")) v -= product(); else return v; }
  };
  try {
    const v = sum();
    space();
    return i === s.length && Number.isFinite(v) ? v : undefined;
  } catch { return undefined; }
}

/** Decimals a value moved in steps of `step` is written with: enough to show each step (0.625 in steps of 0.025, not 0.63). */
export function stepDecimals(step: number): number {
  if (step >= 1 && Number.isInteger(step)) return 0;
  if (step >= 0.001) return Math.abs(step * 100 - Math.round(step * 100)) < 1e-9 ? 2 : 3;
  return Math.min(-Math.floor(Math.log10(step) + 1e-9), 10);
}

/**
 * A value as a field shows it: with the decimals of its step, and with more (up to six) when it
 * was typed off the steps, so that 2.735 does not read 2.74. `from` is where the steps start.
 */
export function formatNumber(v: number, step: number, from = 0): string {
  const decimals = stepDecimals(step);
  const k = (v - from) / step;
  if (Math.abs(k - Math.round(k)) < 1e-6) return v.toFixed(decimals);
  const shown = v.toFixed(decimals), exact = v.toFixed(Math.max(6, decimals));
  return Number(shown) === Number(exact) ? shown : exact.replace(/0+$/, "");
}

/** Options for `numberField`. Internal: apps declare a `number` or `float` param instead. */
export interface NumberFieldOptions {
  theme: Theme;
  value: number;
  /** What it is called, for a screen reader. */
  label: string;
  step: number;
  min?: number;
  max?: number;
  /** Written behind the value, and the unit a bare number is in. */
  unit?: string;
  integer?: boolean;
  /** The up / down arrows, and dragging it sideways. Off for the value beside a slider. */
  spinner?: boolean;
  /** Each change while it goes on (a drag, a key held). */
  onInput(v: number): void;
  /** The change is complete: one undo step. */
  onCommit(): void;
}

/** How far a drag goes for one step, in px. */
const PX_PER_STEP = 4;

/** Build a number field. `set` shows a value that changed elsewhere. */
export function numberField(o: NumberFieldOptions): { el: HTMLElement; input: HTMLInputElement; set(v: number): void } {
  const t = o.theme;
  const min = o.min ?? -Infinity, max = o.max ?? Infinity;
  let value = o.value;
  let before = value;            // when the field was entered: what Escape goes back to
  const format = (v: number) => o.integer ? String(Math.round(v)) : formatNumber(v, o.step, Number.isFinite(min) ? min : 0);

  const el = document.createElement("span");
  el.className = o.spinner ? "tekto-number tekto-spinner" : "tekto-number";
  el.style.cssText = `--tekto-line:${o.spinner ? t.controlBorder : "transparent"};--tekto-line-over:${t.textFaint};`
    + `background:${o.spinner ? t.fieldBg : "transparent"};color:${t.accent};`;
  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "decimal";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("role", "spinbutton");
  input.setAttribute("aria-label", o.unit ? `${o.label} (${o.unit})` : o.label);
  if (Number.isFinite(min)) input.setAttribute("aria-valuemin", String(min));
  if (Number.isFinite(max)) input.setAttribute("aria-valuemax", String(max));
  el.appendChild(input);

  const paint = () => {
    input.value = format(value);
    input.setAttribute("aria-valuenow", String(value));
  };
  const valid = (ok: boolean) => {
    el.classList.toggle("tekto-invalid", !ok);
    if (ok) input.removeAttribute("aria-invalid"); else input.setAttribute("aria-invalid", "true");
  };
  /** Take a value: kept in the range, passed on when it differs. */
  const change = (v: number) => {
    v = Math.min(max, Math.max(min, o.integer ? Math.round(v) : v));
    v = Number(v.toPrecision(12));              // 0.1 + 0.2 is 0.3 to a person
    const moved = v !== value;
    value = v;
    if (moved) o.onInput(v);
    return moved;
  };
  const by = (e: { shiftKey: boolean; altKey: boolean }) => o.step * (e.shiftKey ? 10 : e.altKey && !o.integer ? 0.1 : 1);

  /** Read what is typed. False (and marked) when it is no number. */
  const read = (): boolean => {
    if (input.value === format(value)) { valid(true); return true; }
    const v = parseNumber(input.value, o.unit);
    if (v === undefined) { valid(false); return false; }
    valid(true);
    if (change(v)) o.onCommit();
    paint();
    return true;
  };

  let entered = false;
  input.addEventListener("focus", () => { before = value; entered = true; input.select(); });
  input.addEventListener("input", () => { if (el.classList.contains("tekto-invalid")) valid(parseNumber(input.value, o.unit) !== undefined); });
  input.addEventListener("blur", () => { entered = false; if (!read()) { valid(true); paint(); } });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { if (read()) input.select(); e.preventDefault(); }
    else if (e.key === "Escape") {
      valid(true);
      if (change(before)) o.onCommit();
      paint(); input.blur(); e.stopPropagation();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (!read()) return;
      change(value + by(e) * (e.key === "ArrowUp" ? 1 : -1));
      paint(); input.select();
    }
  });
  // A key held down is one change: one undo step when it is let go.
  input.addEventListener("keyup", (e) => { if (e.key === "ArrowUp" || e.key === "ArrowDown") o.onCommit(); });

  if (o.unit) {
    const unit = document.createElement("span");
    unit.className = "tekto-unit";
    unit.style.color = t.textFaint;
    unit.textContent = o.unit;
    el.appendChild(unit);
  }

  if (o.spinner) {
    // The arrows: a press is one step, held down it goes on.
    const arrows = document.createElement("span");
    arrows.className = "tekto-arrows";
    for (const dir of [1, -1]) {
      const b = document.createElement("button");
      b.type = "button";
      b.tabIndex = -1;                          // the keys do the same from the field itself
      b.setAttribute("aria-hidden", "true");
      b.style.color = t.textDim;
      b.innerHTML = `<svg width="7" height="4" viewBox="0 0 7 4" fill="currentColor"><path d="${dir > 0 ? "M0 4 3.5 0 7 4z" : "M0 0 3.5 4 7 0z"}"/></svg>`;
      let timer = 0;
      const stop = () => { if (!timer) return; clearTimeout(timer); timer = 0; o.onCommit(); };
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault(); e.stopPropagation();
        if (entered) read();
        try { b.setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ }
        const step = (wait: number) => {
          change(value + by(e) * dir); paint();
          timer = window.setTimeout(() => step(60), wait);
        };
        step(400);
      });
      b.addEventListener("pointerup", stop);
      b.addEventListener("pointercancel", stop);
      b.addEventListener("lostpointercapture", stop);
      arrows.appendChild(b);
    }
    el.appendChild(arrows);

    // Drag sideways; a press that does not move is a click into the field.
    input.addEventListener("pointerdown", (e) => {
      if (entered || e.button !== 0) return;
      e.preventDefault();
      const x0 = e.clientX, start = value;
      let dragging = false;
      const move = (m: PointerEvent) => {
        if (!dragging && Math.abs(m.clientX - x0) < 3) return;
        if (!dragging) { dragging = true; try { input.setPointerCapture(e.pointerId); } catch { /* gone */ } }
        change(start + Math.round((m.clientX - x0) / PX_PER_STEP) * by(m));
        paint();
      };
      const up = (u: PointerEvent) => {
        input.removeEventListener("pointermove", move);
        input.removeEventListener("pointerup", up);
        input.removeEventListener("pointercancel", up);
        if (dragging) o.onCommit(); else if (u.type === "pointerup") input.focus();
      };
      input.addEventListener("pointermove", move);
      input.addEventListener("pointerup", up);
      input.addEventListener("pointercancel", up);
    });
  }

  paint();
  return {
    el, input,
    set(v) {
      value = v;
      // Not under the hands of someone typing, unless it is their own arrow key.
      if (!entered) paint(); else input.setAttribute("aria-valuenow", String(v));
    },
  };
}
