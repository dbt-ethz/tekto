/**
 * Numbers in the panel: typed into a slider's value or a number field, stepped and dragged,
 * each change one undo step; and the keyboard finds every control, with its label.
 */
import { expect, test, type Page } from "@playwright/test";

/** An app with one of each, in a page of the playground's dev server. */
async function open(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/testbench.html?page=site-editor");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
  const root = "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, "src/");
  await page.evaluate(async (src) => {
    const { ControlPanel } = await import(/* @vite-ignore */ src + "ui/ControlPanel.ts");
    const { ParamStore } = await import(/* @vite-ignore */ src + "doc/Params.ts");
    const { ParamHistory } = await import(/* @vite-ignore */ src + "ui/ParamHistory.ts");
    const store = new ParamStore({
      thick: { type: "float", min: 0, max: 1, default: 0.14, step: 0.005, label: "Thickness", unit: "m" },
      width: { type: "number", default: 2.4, min: 0, max: 100, step: 0.1, label: "Width", unit: "m" },
      free: { type: "number", default: 0, step: 1, label: "Offset" },
      on: { type: "bool", default: true, label: "Shown" },
      at: { type: "vec3", default: [1, 2, 3], label: "At" },
    });
    const history = new ParamHistory(store);
    const panel = new ControlPanel({ store, onCommit: () => history.commit() });
    panel.el.id = "test-panel";
    panel.el.style.cssText += "position:fixed;top:60px;left:0;width:300px;z-index:100000;background:#111;";
    document.body.appendChild(panel.el);
    panel.render(["thick", "width", "free", "on", "at"].map((key) => ({ key })));
    Object.assign(window, { testStore: store, testHistory: history });
  }, root);
  return errors;
}
const value = (page: Page, key: string) => page.evaluate((k) => (window as any).testStore.get(k), key);
const undo = (page: Page) => page.evaluate(() => (window as any).testHistory.undo());
const field = (page: Page, name: string) => page.locator("#test-panel").getByRole("spinbutton", { name, exact: true });

test("a value is typed exactly: beside a slider, with a comma, a sum, another unit", async ({ page }) => {
  const errors = await open(page);
  const thick = field(page, "Thickness (m)"), width = field(page, "Width (m)");
  await thick.click();
  await page.keyboard.type("0,1625");                 // between two of the slider's steps
  await page.keyboard.press("Enter");
  expect(await value(page, "thick")).toBe(0.1625);
  await expect(thick).toHaveValue("0.1625");
  await undo(page);
  expect(await value(page, "thick")).toBe(0.14);      // one step

  await width.click();
  await page.keyboard.type("3*0.625");
  await page.keyboard.press("Tab");                   // leaving the field takes it too
  expect(await value(page, "width")).toBe(1.875);
  await expect(width).toHaveValue("1.875");
  await width.fill("275 cm");
  await width.press("Enter");
  expect(await value(page, "width")).toBe(2.75);
  await width.fill("500");
  await width.press("Enter");
  expect(await value(page, "width")).toBe(100);       // its limit
  expect(errors).toEqual([]);
});

test("what is no number is marked and changes nothing; Escape goes back", async ({ page }) => {
  await open(page);
  const width = field(page, "Width (m)");
  await width.fill("2.4 bananas");
  await width.press("Enter");
  await expect(width).toHaveAttribute("aria-invalid", "true");
  expect(await value(page, "width")).toBe(2.4);
  await width.press("Escape");
  await expect(width).toHaveValue("2.40");
  await expect(width).not.toHaveAttribute("aria-invalid", "true");
  await width.fill("9");
  await width.press("Enter");
  await width.press("Escape");                        // back to what it was when the field was entered
  expect(await value(page, "width")).toBe(2.4);
});

test("arrow keys, the arrows and dragging step it, each one undo step", async ({ page }) => {
  await open(page);
  const width = field(page, "Width (m)");
  await width.focus();
  await width.press("ArrowUp");
  expect(await value(page, "width")).toBe(2.5);
  await width.press("Shift+ArrowUp");
  expect(await value(page, "width")).toBe(3.5);
  await width.press("Alt+ArrowDown");
  expect(await value(page, "width")).toBe(3.49);
  await width.blur();

  const down = page.locator("#test-panel .tekto-spinner").first().locator("button").nth(1);
  await down.click();
  expect(await value(page, "width")).toBe(3.39);
  await undo(page);
  expect(await value(page, "width")).toBe(3.49);

  const box = (await width.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + 10, { steps: 5 });
  await page.mouse.move(box.x + 60, box.y + 10, { steps: 5 });     // 40 px: ten steps
  await page.mouse.up();
  expect(await value(page, "width")).toBe(4.49);
  await expect(width).not.toBeFocused();
  await undo(page);
  expect(await value(page, "width")).toBe(3.49);

  // No range of its own: below zero, and far.
  const free = field(page, "Offset");
  await free.fill("-1234567");
  await free.press("Enter");
  expect(await value(page, "free")).toBe(-1234567);
  await field(page, "At y").fill("7.25");
  await field(page, "At y").press("Enter");
  expect(await value(page, "at")).toEqual([1, 7.25, 3]);
});

test("the keyboard finds every control, shows where it is, and labels are tied to them", async ({ page }) => {
  await open(page);
  await page.locator("#test-panel input").first().focus();
  const seen: string[] = [];
  for (let i = 0; i < 8; i++) {
    seen.push(await page.evaluate(() => {
      const e = document.activeElement as HTMLInputElement, marked = e.type === "checkbox" ? e.nextElementSibling! : e.closest(".tekto-number") ?? e;
      const s = getComputedStyle(marked);
      const ring = s.outlineStyle !== "none" || (marked !== e && s.borderColor === "rgb(255, 255, 255)");
      return `${e.type} ${e.getAttribute("aria-label") ?? e.labels![0].textContent}${ring ? "" : " (no mark)"}`;
    }));
    await page.keyboard.press("Tab");
  }
  expect(seen).toEqual(["range Thickness", "text Thickness (m)", "text Width (m)", "text Offset", "checkbox Shown", "text At x", "text At y", "text At z"]);
  await page.locator("#test-panel label", { hasText: "Shown" }).click();
  expect(await value(page, "on")).toBe(false);
});
