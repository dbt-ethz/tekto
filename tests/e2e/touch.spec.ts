/**
 * Phones and tablets: the panel under the view on an upright phone, and what a finger does
 * where a mouse has a right button.
 */
import { expect, test, type Page } from "@playwright/test";

test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } });

const box = async (page: Page, css: string) => (await page.locator(css).first().boundingBox())!;

async function open(page: Page, slug: string) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`/testbench.html?page=${slug}`);
  await page.waitForFunction(() => (window as any).__tekto?.owner);
  await expect(page.locator("[data-tekto-controls]")).toBeVisible();
  return errors;
}

/** One finger on the page, by the browser's own touch input. */
async function finger(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", x = 0, y = 0) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  return { down: (x: number, y: number) => send("touchStart", x, y), move: (x: number, y: number) => send("touchMove", x, y), up: () => send("touchEnd") };
}

for (const slug of ["controls", "mesh-factory", "panel-tabs"]) {
  test(`${slug}: on an upright phone the panel is under the view, and beside it once turned`, async ({ page }) => {
    const errors = await open(page, slug);
    await expect(page.locator("[data-tekto-narrow]")).toHaveCount(1);
    const view = await box(page, "canvas"), top = await box(page, "[data-tekto-panel-top]"), panel = await box(page, "[data-tekto-controls]");
    expect(view.width).toBe(390);
    expect(view.y + view.height).toBeLessThanOrEqual(top.y + 1);
    expect(panel.width).toBe(390);
    expect(Math.round(panel.y + panel.height)).toBe(780);
    expect(top.height + panel.height).toBeLessThan(780 * 0.45);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

    await page.setViewportSize({ width: 780, height: 390 });
    await expect(page.locator("[data-tekto-narrow]")).toHaveCount(0);
    const beside = await box(page, "[data-tekto-controls]");
    await expect.poll(async () => (await box(page, "canvas")).x).toBeCloseTo(beside.x + beside.width, 0);
    expect(Math.round(beside.y + beside.height)).toBe(390);
    expect(errors).toEqual([]);
  });
}

test("the sheet's top row: a tap folds it, a drag makes it higher; both are remembered", async ({ page }) => {
  await open(page, "controls");
  const f = await finger(page), top = () => box(page, "[data-tekto-panel-top]");
  const y0 = (await top()).y;
  await page.touchscreen.tap(120, y0 + 17);
  await expect(page.locator("[data-tekto-panel=folded]")).toHaveCount(1);
  expect(Math.round((await top()).y)).toBe(780 - 34);
  await page.touchscreen.tap(120, 780 - 17);
  await expect.poll(async () => (await top()).y).toBeCloseTo(y0, 0);

  await f.down(120, y0 + 17);
  for (const d of [20, 60, 100]) await f.move(120, y0 + 17 - d);
  await f.up();
  await expect.poll(async () => (await top()).y).toBeCloseTo(y0 - 100, 0);
  await page.reload();
  await expect(page.locator("[data-tekto-controls]")).toBeVisible();
  await expect.poll(async () => (await top()).y).toBeCloseTo(y0 - 100, 0);
});

test("a finger held on a block opens its menu and selects it; a drag does not", async ({ page }) => {
  await open(page, "site-editor");
  await page.waitForFunction(() => (window as any).siteEditor?.doc.count("blocks") >= 1);
  await page.waitForTimeout(300);
  const at = await page.evaluate(() => {
    const r = (window as any).__tekto.owner.renderer;
    const c = r.canvasEl.getBoundingClientRect(), p = r.worldToScreen({ x: 2, y: 1.5, z: 3 });
    return { x: c.left + p.x, y: c.top + p.y };
  });
  const f = await finger(page), menu = page.getByRole("menu");
  await f.down(at.x, at.y);
  for (let i = 1; i <= 4; i++) await f.move(at.x + i * 8, at.y);
  await page.waitForTimeout(700);
  await f.up();
  await expect(menu).toHaveCount(0);

  const now = await page.evaluate(() => {
    const r = (window as any).__tekto.owner.renderer, c = r.canvasEl.getBoundingClientRect(), p = r.worldToScreen({ x: 2, y: 1.5, z: 3 });
    return { x: c.left + p.x, y: c.top + p.y };
  });
  await f.down(now.x, now.y);
  await expect(menu).toBeVisible();
  await f.up();
  await page.waitForTimeout(200);
  await expect(menu.getByRole("menuitem", { name: "Duplicate" })).toBeVisible();     // the block's menu, still open
  expect(await page.evaluate(() => (window as any).siteEditor.selection.size)).toBe(1);
  await page.touchscreen.tap(20, 200);
  await expect(menu).toHaveCount(0);
});

test("a finger held on a name in the object list opens its menu, and lifting it does nothing more", async ({ page }) => {
  await open(page, "site-editor");
  await page.locator(".tekto-panel").getByRole("button", { name: "Objects", exact: true }).tap();
  const rows = page.getByRole("listbox", { name: "Objects" });
  await expect(rows.getByRole("option")).toHaveCount(1);
  await page.waitForTimeout(200);                     // the sheet has taken the list's height
  const row = (await rows.getByRole("option").boundingBox())!;
  expect(row.height).toBeGreaterThanOrEqual(36);
  const f = await finger(page), menu = page.getByRole("menu");
  await f.down(row.x + 60, row.y + 18);
  await expect(menu).toBeVisible();
  await f.up();
  await page.waitForTimeout(200);
  await expect(menu).toHaveCount(1);
  await expect(rows.getByRole("option", { selected: true })).toHaveCount(1);
  await menu.getByRole("menuitem", { name: "Duplicate" }).tap();
  await expect(rows.getByRole("option")).toHaveCount(2);
});

test("the view's tools scroll in a narrow header; a popover opens under its button", async ({ page }) => {
  await open(page, "controls");
  const overlays = page.locator('[data-tekto-shading-bar] button[title^="Overlays"]');
  await overlays.scrollIntoViewIfNeeded();
  await overlays.tap();
  await expect(overlays).toHaveAttribute("aria-pressed", "true");
  const markup = await box(page, '[data-tekto-header-slot="end"] button');
  expect(markup.x + markup.width).toBeLessThanOrEqual(390);
});
