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
const row = (page: Page, name: string) => list(page).getByRole("treeitem", { name });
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
  await expect(list(page).locator("[data-key]")).toHaveText(["House 3"]);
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
  const rows = page.locator("#own [data-key]");
  await expect.poll(() => rows.count()).toBeGreaterThan(10);
  expect(await rows.count()).toBeLessThan(60);
  await page.evaluate(() => (window as any).sel.select(["p/9001"]));
  await expect(page.locator("#own").getByRole("treeitem", { name: "Part 9001", exact: true })).toBeInViewport();
  expect(await rows.count()).toBeLessThan(60);
});

test("a house as a tree: a storey selects and hides what is in it, and gives back what was hidden before", async ({ page }) => {
  await page.goto("/testbench.html?page=house&empty");
  await page.waitForFunction(() => (window as any).house?.doc, null, { timeout: 15_000 });
  await page.evaluate(() => {
    const { doc } = (window as any).house;
    doc.transact("Two storeys", () => {
      doc.add("storeys", { name: "Ground", elevation: 0, height: 3 }, { id: "g" });
      doc.add("storeys", { name: "Upper", elevation: 3, height: 3 }, { id: "u" });
      doc.add("walls", { storey: "g", path: [[0, 0], [6, 0]], name: "South" }, { id: "a" });
      doc.add("walls", { storey: "g", path: [[0, 5], [6, 5]], name: "North" }, { id: "b" });
      doc.add("walls", { storey: "u", path: [[0, 0], [6, 0]], name: "Gable" }, { id: "c" });
      doc.add("openings", { wall: "a", kind: "window", at: 2, width: 1, name: "Kitchen" }, { id: "o" });
    });
  });
  await page.locator(".tekto-panel").getByRole("button", { name: "Objects", exact: true }).click();
  const names = () => list(page).getByRole("treeitem").evaluateAll((els) => els.map((e) => `${e.getAttribute("aria-level")} ${e.getAttribute("aria-label")}`));
  await expect.poll(names).toEqual(["1 Ground", "2 Walls", "3 South", "3 North", "1 Upper", "2 Walls", "3 Gable"]);
  const hidden = () => page.evaluate(() => (window as any).__tekto.owner.renderer.hidden.sort());
  const picked = () => page.evaluate(() => (window as any).house.selection.keys().sort());

  await row(page, "Ground").click();
  expect(await picked()).toEqual(["openings/o", "walls/a", "walls/b"]);
  await row(page, "North").getByRole("button", { name: "Hide North" }).click();
  // selected with the rest of its storey: the eye is the selection's
  expect(await hidden()).toEqual(["openings/o", "walls/a", "walls/b"]);
  await page.evaluate(() => { (window as any).__tekto.run("view.showAll"); (window as any).house.selection.clear(); });

  await row(page, "North").getByRole("button", { name: "Hide North" }).click();
  await row(page, "Ground").getByRole("button", { name: "Hide Ground" }).click();
  expect(await hidden()).toEqual(["openings/o", "walls/a", "walls/b"]);
  // what is added to a hidden storey is hidden with it
  await page.evaluate(() => (window as any).house.doc.add("walls", { storey: "g", path: [[0, 0], [0, 5]], name: "West" }, { id: "d" }));
  await expect.poll(hidden).toContain("walls/d");
  await row(page, "Ground").getByRole("button", { name: "Show Ground" }).click();
  expect(await hidden()).toEqual(["walls/b"]);

  // picked in the view: the window's wall opens to show it; ← folds and goes up, → goes in
  await page.evaluate(() => (window as any).house.selection.select(["openings/o"]));
  await expect(row(page, "Kitchen")).toHaveAttribute("aria-selected", "true");
  await row(page, "Kitchen").click();
  await page.keyboard.press("ArrowLeft");
  expect(await picked()).toEqual(["walls/a"]);
  await page.keyboard.press("ArrowLeft");
  await expect(row(page, "Kitchen")).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(row(page, "Kitchen")).toBeVisible();

  // a wall hidden from the menu takes its window with it
  await page.evaluate(() => (window as any).__tekto.run("view.showAll"));
  await row(page, "South").click({ button: "right" });
  await page.getByRole("menuitem", { name: "Hide", exact: true }).click();
  expect(await hidden()).toEqual(["openings/o", "walls/a"]);
});

test("the IFC page shows a file's own structure, with colours and types", async ({ page }) => {
  await page.goto("/testbench.html?page=ifc");
  await expect(row(page, "Ground floor").first()).toBeVisible({ timeout: 30_000 });
  await list(page).getByRole("textbox", { name: "Filter the objects" }).fill("entrance");
  await expect(list(page).locator("[data-key]")).toHaveText([/South/, /Entrance.*Door/]);
  await expect(list(page).locator("[data-swatch]")).toHaveCount(2);
  await row(page, "Entrance").click();
  await expect(page.locator("[data-tekto-status]")).toContainText("IfcDoor");
});
