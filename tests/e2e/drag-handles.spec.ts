/**
 * Drag handles: a drag re-runs the sketch at every move, unless `lab.onHandleDrag` takes the
 * moves over; then the sketch runs once, on release, and `handles()` still hands the moved
 * position to `onDrag` (the playground's drag-handles page counts its runs in the log).
 */
import { expect, test, type Page } from "@playwright/test";

function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}

/** The page's run counter, from its "Runs" log line. */
async function runs(page: Page): Promise<number> {
  const text = await page.locator("div").filter({ hasText: /^Runs\s*\d+$/ }).last().textContent();
  return Number(text!.replace(/\D/g, ""));
}

/** Screen position of a drag handle (the renderer is reachable through window.__tekto). */
async function handleAt(page: Page, key: string) {
  return page.evaluate((key) => {
    const r = (window as any).__tekto.owner.renderer;
    const h = r.pointer.dragHandles.get(key);
    const w = h.getWorldPosition(h.position.clone());
    const s = r.worldToScreen({ x: w.x, y: w.y, z: w.z });
    const rect = r.canvasEl.getBoundingClientRect();
    return { x: s.x + rect.left, y: s.y + rect.top };
  }, key);
}

/** Press on a handle and move the pointer in `steps` moves, without releasing. */
async function dragWithoutRelease(page: Page, key: string, dx: number, dy: number, steps: number) {
  const at = await handleAt(page, key);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x + dx, at.y + dy, { steps });
  return { x: at.x + dx, y: at.y + dy };
}

test.beforeEach(async ({ page }) => {
  await page.goto("/testbench.html?page=drag-handles");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("div").filter({ hasText: /^Runs\s*\d+$/ }).last()).toBeVisible();
  await page.waitForTimeout(400); // first frames
});

test("by default every move of a handle re-runs the sketch", async ({ page }) => {
  const errors = watchErrors(page);
  const before = await runs(page);
  await dragWithoutRelease(page, "cp-2", 60, 40, 10);
  expect(await runs(page) - before, "runs during the drag").toBeGreaterThanOrEqual(5);
  await page.mouse.up();
  expect(errors).toEqual([]);
});

test("onHandleDrag: the moves pass without a run, the release runs once with the new position", async ({ page }) => {
  const errors = watchErrors(page);
  // "Rebuild while dragging" off: the page's onHandleDrag returns true
  // (the page's only switch; its checkbox is visually hidden inside a label)
  await page.locator("label").filter({ has: page.locator("input[type=checkbox]") }).first().click();
  await expect(page.locator("input[type=checkbox]").first()).not.toBeChecked();

  const before = await runs(page);
  const start = await handleAt(page, "cp-2");
  const dropped = await dragWithoutRelease(page, "cp-2", 60, 40, 10);
  // the handle follows the pointer, but the sketch has not run
  const during = await handleAt(page, "cp-2");
  expect(Math.hypot(during.x - start.x, during.y - start.y), "handle moved during the drag").toBeGreaterThan(30);
  expect(await runs(page), "runs during the drag").toBe(before);

  await page.mouse.up();
  await expect.poll(() => runs(page), { timeout: 5_000 }).toBe(before + 1);
  // onDrag got the position: the release run keeps the handle where it was dropped, where
  // re-seeding it from an unchanged model would have put it back at the start
  const after = await handleAt(page, "cp-2");
  expect(Math.hypot(after.x - dropped.x, after.y - dropped.y), "handle stays where it was dropped").toBeLessThan(4);

  // and the model keeps it: another run leaves the handle there
  await page.evaluate(() => (window as any).__tekto.owner.rerun());
  await expect.poll(() => runs(page), { timeout: 5_000 }).toBe(before + 2);
  const later = await handleAt(page, "cp-2");
  expect(Math.hypot(later.x - dropped.x, later.y - dropped.y), "handle still where it was dropped").toBeLessThan(4);
  expect(errors).toEqual([]);
});
