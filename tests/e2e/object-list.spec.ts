/** The object list (appShell's Objects tab): names, the view's selection, the eye, filter, rename. */
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, blocks = 4) {
  await page.goto("/testbench.html?page=site-editor");
  await page.waitForFunction(() => (window as any).siteEditor?.doc.count("blocks") >= 1, null, { timeout: 15_000 });
  await page.evaluate((n) => {
    const { doc } = (window as any).siteEditor;
    doc.transact("Fill", () => { for (let i = 1; i < n; i++) doc.add("blocks", { x: i * 6, y: 0, w: 4, d: 3, h: 5, name: `House ${i}` }); });
  }, blocks);
  await page.locator(".tekto-panel").getByRole("button", { name: "Objects", exact: true }).click();
}
const list = (page: Page) => page.locator("[data-tekto-objects]");
const row = (page: Page, name: string) => list(page).getByRole("option", { name });
const selected = (page: Page) => page.evaluate(() => { const { doc, selection } = (window as any).siteEditor; return selection.ids("blocks").map((id: string) => doc.get("blocks", id).name ?? "?").sort(); });

test("one selection for the list and the view, by click, by key and by range", async ({ page }) => {
  await open(page);
  await row(page, "House 1").click();
  expect(await selected(page)).toEqual(["House 1"]);
  await row(page, "House 3").click({ modifiers: ["Shift"] });
  expect(await selected(page)).toEqual(["House 1", "House 2", "House 3"]);
  await row(page, "House 2").click({ modifiers: ["ControlOrMeta"] });
  expect(await selected(page)).toEqual(["House 1", "House 3"]);
  await row(page, "House 1").click();
  await page.keyboard.press("ArrowDown");                            // the list's, not the app's "Move south"
  expect(await selected(page)).toEqual(["House 2"]);
  expect(await page.evaluate(() => { const { doc, selection } = (window as any).siteEditor; return doc.get("blocks", selection.ids("blocks")[0]).y; })).toBe(0);
  await page.keyboard.press("Delete");                               // the app's
  await expect(row(page, "House 2")).toHaveCount(0);
  await page.evaluate(() => { const { doc, selection } = (window as any).siteEditor; selection.select([`blocks/${doc.ids("blocks").find((i: string) => doc.get("blocks", i).name === "House 3")}`]); });
  await expect(row(page, "House 3")).toHaveAttribute("aria-selected", "true");
});

test("the eye hides in the view only, for one, for a heading; the filter narrows", async ({ page }) => {
  await open(page);
  const hidden = () => page.evaluate(() => (window as any).__tekto.owner.renderer.hidden.length);
  await row(page, "House 1").getByRole("button", { name: "Hide House 1" }).click();
  expect(await hidden()).toBe(1);
  expect(await selected(page)).toEqual([]);                          // the eye does not select
  await row(page, "House 1").getByRole("button", { name: "Show House 1" }).click();
  expect(await hidden()).toBe(0);
  await list(page).getByRole("button", { name: "Hide Blocks" }).click();
  expect(await hidden()).toBe(4);
  await page.evaluate(() => (window as any).__tekto.run("view.showAll"));
  await expect(list(page).getByRole("button", { name: "Hide Blocks" })).toBeVisible();

  await list(page).getByRole("textbox", { name: "Filter the objects" }).fill("house 3");
  await expect(list(page).getByRole("option")).toHaveText(["House 3"]);
});

test("rename from the menu, one undo step", async ({ page }) => {
  await open(page);
  await row(page, "House 1").click({ button: "right" });
  await page.getByRole("menuitem", { name: "Rename" }).click();
  await page.keyboard.type("Mill");
  await page.keyboard.press("Enter");
  await expect(row(page, "Mill")).toBeVisible();
  await page.evaluate(() => (window as any).siteEditor.doc.undo());
  await expect(row(page, "House 1")).toBeVisible();
});

test("ten thousand rows: only those in sight are drawn, and the one selected in the view is brought there", async ({ page }) => {
  await page.goto("/testbench.html?page=primitives");
  const src = "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, "src/index.ts");
  await page.evaluate(async (url) => {
    const { ObjectList, Selection } = await import(/* @vite-ignore */ url);
    const host = document.createElement("div");
    host.id = "own";
    host.style.cssText = "position:fixed;left:0;top:80px;width:260px;height:400px;overflow-y:auto;z-index:9999;background:#1e1e1e";
    document.body.appendChild(host);
    const selection = new Selection(), rows = Array.from({ length: 10_000 }, (_, i) => ({ key: `p/${i}`, label: `Part ${i}`, group: `Floor ${i % 4}` }));
    host.appendChild(new ObjectList({ rows: () => rows, selection }).el);
    (window as any).sel = selection;
  }, src);
  const rows = page.locator("#own [role=option]");
  await expect.poll(() => rows.count()).toBeGreaterThan(10);
  expect(await rows.count()).toBeLessThan(60);
  await page.evaluate(() => (window as any).sel.select(["p/9001"]));
  await expect(page.locator("#own").getByRole("option", { name: "Part 9001", exact: true })).toBeInViewport();
  expect(await rows.count()).toBeLessThan(60);
});
