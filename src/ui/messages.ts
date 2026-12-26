/**
 * What an app says to the person: a short message that goes by itself (`message`), and a dialog
 * that waits for an answer (`confirmDialog`, `promptDialog`) in place of the browser's own
 * `alert`, `confirm` and `prompt`, which stop the page and look like an error.
 */
import { getTheme, type Theme } from "./theme";

/** Options for `message`. */
export interface MessageOptions {
  /** `"error"` stays longer, is marked red and read out at once. Default `"info"`. */
  kind?: "info" | "error";
  /** One button in it: `{ label: "Undo", run: () => doc.undo() }`. */
  action?: { label: string; run(): unknown };
  /** How long it stays (default 4, an error or one with a button 8). It stays on while the pointer is over it; 0: until closed. */
  seconds?: number;
  theme?: Theme;
}

const RED = "#e5484d";
let stack: HTMLElement | null = null;
const live = new Map<string, { again(): void }>();

/**
 * Say something briefly at the bottom of the window: "Saved site.json". The same text again
 * while it shows only keeps it up longer. Returns a function that takes it away.
 *
 *   message("3 parts deleted", { action: { label: "Undo", run: () => doc.undo() } });
 *   message("Couldn't read plan.dxf: no lines in it", { kind: "error" });
 */
export function message(text: string, opts: MessageOptions = {}): () => void {
  const t = opts.theme ?? getTheme();
  const error = opts.kind === "error";
  const same = `${opts.kind ?? "info"}|${text}|${opts.action?.label ?? ""}`;
  const seconds = opts.seconds ?? (error || opts.action ? 8 : 4);
  if (live.has(same) && !opts.action) { live.get(same)!.again(); return () => { /* the first one's to take away */ }; }

  if (!stack?.isConnected) {
    stack = document.createElement("div");
    stack.dataset.tektoMessages = "";
    stack.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100002;display:flex;flex-direction:column;align-items:center;gap:8px;"
      + "max-width:min(560px,calc(100vw - 24px));pointer-events:none;";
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
  const button = (label: string, run: () => void, name = label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", name);
    b.style.cssText = `flex:none;padding:3px 9px;border:1px solid ${label === "×" ? "transparent" : t.controlBorder};border-radius:5px;background:transparent;color:${label === "×" ? t.textDim : t.accent};font:inherit;cursor:pointer;`;
    b.addEventListener("pointerenter", () => { b.style.background = t.hoverBg; });
    b.addEventListener("pointerleave", () => { b.style.background = "transparent"; });
    b.addEventListener("click", run);
    el.appendChild(b);
  };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const gone = () => { clearTimeout(timer); el.remove(); live.delete(same); };
  const again = () => { clearTimeout(timer); if (seconds > 0) timer = setTimeout(gone, seconds * 1000); };
  if (opts.action) {
    const { label, run } = opts.action;
    button(label, () => { gone(); void Promise.resolve(run()).catch((e) => console.error(`${label}:`, e)); });
  }
  button("×", gone, "Close");
  el.addEventListener("pointerenter", () => clearTimeout(timer));
  el.addEventListener("pointerleave", again);
  live.set(same, { again });
  stack.appendChild(el);
  while (stack.childElementCount > 4) stack.firstElementChild!.querySelector<HTMLButtonElement>("button[aria-label=Close]")!.click();
  again();
  return gone;
}

/** Options for `confirmDialog`. */
export interface ConfirmOptions {
  /** The question, in full: "Delete 12 walls?" */
  title: string;
  /** What it means, if the question does not say: "The openings in them go too." */
  text?: string;
  /** The button that does it, named for what it does: "Delete". Default "OK". */
  ok?: string;
  cancel?: string;
  /** What is lost cannot be had back: the button is red, and Enter does not press it. */
  danger?: boolean;
  theme?: Theme;
}

/** Options for `promptDialog`. */
export interface PromptOptions extends Omit<ConfirmOptions, "danger"> {
  /** What is asked for, beside the field. */
  label?: string;
  value?: string;
  placeholder?: string;
  /** Says what is wrong with a text, or nothing if it will do: `(s) => s ? null : "A name, please"`. */
  check?(text: string): string | null | undefined;
}

function dialog<T>(o: PromptOptions & { danger?: boolean }, none: T, build: (form: HTMLFormElement, t: Theme) => { value(): T | undefined; focus?: HTMLElement }): Promise<T> {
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
    const button = (label: string, type: "button" | "submit", css: string) => {
      const b = document.createElement("button");
      b.type = type;
      b.textContent = label;
      b.style.cssText = `padding:6px 14px;border-radius:5px;font:inherit;font-weight:500;cursor:pointer;outline-offset:2px;outline-color:${t.accent};${css}`;
      foot.appendChild(b);
      return b;
    };
    const cancel = button(o.cancel ?? "Cancel", "button", `border:1px solid ${t.controlBorder};background:transparent;color:${t.text};`);
    const ok = button(o.ok ?? "OK", "submit", o.danger
      ? `border:1px solid ${RED};background:${RED};color:#fff;`
      : `border:1px solid ${t.accent};background:${t.accent};color:${t.isDark ? "#1e1e1e" : "#fff"};`);
    form.appendChild(foot);
    d.appendChild(form);

    let answer = none;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = value();
      if (v === undefined) return;
      answer = v;
      d.close();
    });
    cancel.addEventListener("click", () => d.close());
    d.addEventListener("pointerdown", (e) => {
      if (e.target !== d) return;                // a press beside it, on the veil
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
    d.addEventListener("keydown", (e) => e.stopPropagation());      // the app's own keys rest
    d.addEventListener("close", () => { d.remove(); resolve(answer); });
    document.body.appendChild(d);
    d.showModal();
    (focus ?? (o.danger ? cancel : ok)).focus();
  });
}

/**
 * Ask a yes-or-no question and wait: true if the person agrees, false if they cancel, press
 * Escape or click beside it. For what cannot be undone; for the rest, do it and offer Undo in a
 * `message`.
 *
 *   if (await confirmDialog({ title: "Replace the model?", text: "Unsaved changes are lost.", ok: "Replace", danger: true })) load(file);
 */
export function confirmDialog(opts: ConfirmOptions): Promise<boolean> {
  return dialog(opts, false, () => ({ value: () => true }));
}

/** Ask for a line of text and wait: the text, or null if the person cancels. */
export function promptDialog(opts: PromptOptions): Promise<string | null> {
  return dialog<string | null>(opts, null, (form, t) => {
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
    input.addEventListener("focus", () => { input.style.borderColor = t.accent; });
    input.addEventListener("blur", () => { input.style.borderColor = t.controlBorder; });
    const wrong = document.createElement("div");
    wrong.setAttribute("role", "alert");
    wrong.style.cssText = `min-height:18px;margin-top:4px;color:${t.isDark ? "#ff8a8e" : "#b4232a"};`;
    l.append(input);
    form.append(l, wrong);
    input.addEventListener("input", () => { wrong.textContent = ""; });
    queueMicrotask(() => input.select());
    return {
      focus: input,
      value: () => {
        const bad = opts.check?.(input.value);
        if (bad) { wrong.textContent = bad; input.focus(); return undefined; }
        return input.value;
      },
    };
  });
}
