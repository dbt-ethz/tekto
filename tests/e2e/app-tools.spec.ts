/** The command search, the menus (bar and right click), hiding in the view, messages and dialogs. */
import { expect, test, type Page } from "@playwright/test";

const srcUrl = (f: string) => "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, `src/${f}`);

async function openSite(page: Page) {
  await page.goto("/testbench.html?page=site-editor");
  await page.waitForFunction(() => (window as any).siteEditor?.doc.count("blocks") >= 1, null, { timeout: 15_000 });
  await page.evaluate(() => (window as any).__tekto.owner.renderer.render());
}
/** Where a block is on the page. */
const blockAt = (page: Page, i = 0) => page.evaluate((i) => {
  const { doc } = (window as any).siteEditor, r = (window as any).__tekto.owner.renderer;
  const b = doc.get("blocks", doc.ids("blocks")[i]);
  const p = r.worldToScreen({ x: b.x, y: b.y, z: b.h / 2 }), rect = r.canvasEl.getBoundingClientRect();
  return { x: rect.left + p.x, y: rect.top + p.y };
}, i);
const menu = (page: Page) => page.getByRole("menu");
const count = (page: Page) => page.evaluate(() => (window as any).siteEditor.doc.count("blocks"));

test("⌘K finds a command and runs it, and finds a control and goes to it", async ({ page }) => {
  await openSite(page);
  await page.keyboard.press("ControlOrMeta+k");
  const search = page.getByRole("combobox", { name: /^Find a command/ });
  await expect(search).toBeFocused();
  await search.fill("add bl");
  await expect(page.locator("[data-tekto-palette]").getByRole("option").first()).toContainText("Add block");
  await page.keyboard.press("Enter");
  await expect(search).toHaveCount(0);
  expect(await count(page)).toBe(2);

  await page.getByRole("button", { name: "Find a command" }).click();
  await search.fill("heig");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("spinbutton", { name: "Height (m)" })).toBeFocused();

  // its keys are its own: Backspace in the search deletes no block
  await page.keyboard.press("ControlOrMeta+k");
  await search.fill("x");
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Escape");
  await expect(search).toHaveCount(0);
  expect(await count(page)).toBe(2);
});

test("the menu bar works from the keyboard", async ({ page }) => {
  await openSite(page);
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  await page.keyboard.press("ArrowDown");                     // Undo is greyed on a fresh site: skipped
  await expect(menu(page).getByRole("menuitem", { name: "Add block" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(menu(page).getByRole("menuitem", { name: "Frame all" })).toBeVisible();
  await page.keyboard.press("p");
  await expect(menu(page).getByRole("menuitem", { name: "Plan (top)" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu(page)).toHaveCount(0);
  // the same button opens and closes it
  const edit = page.getByRole("button", { name: "Edit", exact: true });
  for (const n of [1, 0, 1]) { await edit.click(); await expect(menu(page)).toHaveCount(n); }
});

test("a right click selects what is under it and offers the app's commands and the view's", async ({ page }) => {
  await openSite(page);
  const at = await blockAt(page);
  await page.mouse.click(at.x, at.y, { button: "right" });
  await expect(menu(page).getByRole("menuitem")).toHaveText([/^Duplicate/, /^Delete/, /^Frame/, /^Hide/, /^Show only this/, /^Find a command/]);
  expect(await page.evaluate(() => (window as any).siteEditor.selection.size)).toBe(1);

  await menu(page).getByRole("menuitem", { name: "Hide", exact: true }).click();
  const picked = () => page.evaluate(({ x, y }) => (window as any).__tekto.owner.renderer.pickAt(x, y), at);
  expect(await picked()).toBeNull();
  // hidden in the view only, and through a rebuild of the record
  expect(await page.evaluate(() => {
    const { doc } = (window as any).siteEditor, { scene } = (window as any).__tekto.owner;
    doc.update("blocks", doc.ids("blocks")[0], { h: 9 });
    return scene.all().filter((o: any) => o.key).map((o: any) => o.style.visible);
  })).toEqual([true]);
  expect(await picked()).toBeNull();

  await page.mouse.click(at.x + 250, at.y + 120, { button: "right" });
  await expect(menu(page).getByRole("menuitem", { name: "Add block" })).toBeVisible();
  await menu(page).getByRole("menuitem", { name: "Show all" }).click();
  expect(await picked()).not.toBeNull();
});

test("a right drag moves the view and opens nothing", async ({ page }) => {
  await openSite(page);
  const at = await blockAt(page);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(at.x + 60, at.y + 20, { steps: 4 });
  await page.mouse.up({ button: "right" });
  await expect(menu(page)).toHaveCount(0);
  expect(await page.evaluate(() => (window as any).siteEditor.selection.size)).toBe(0);
});

test("a deletion says so, with a way back; a command that fails says why", async ({ page }) => {
  await openSite(page);
  const at = await blockAt(page);
  await page.mouse.click(at.x, at.y);
  await page.keyboard.press("Delete");
  const said = page.getByRole("status").filter({ hasText: "Block deleted" });
  await expect(said).toBeVisible();
  await said.getByRole("button", { name: "Undo" }).click();
  expect(await count(page)).toBe(1);
  await expect(said).toHaveCount(0);

  await page.evaluate(() => (window as any).__tekto.owner.commands.add({ id: "file.fail", label: "Send…", group: "File", run: async () => { throw new Error("no connection"); } }));
  await page.getByRole("button", { name: "File", exact: true }).click();
  await menu(page).getByRole("menuitem", { name: "Send…" }).click();
  await expect(page.getByRole("alert")).toContainText("Send: no connection");
});

test("dialogs: an answer, a check, Escape, and the app's keys at rest", async ({ page }) => {
  await openSite(page);
  const at = await blockAt(page);
  await page.mouse.click(at.x, at.y);
  await page.evaluate(async (url) => {
    const w = window as any;
    w.ui = await import(/* @vite-ignore */ url);
    w.answers = [];
    void w.ui.confirmDialog({ title: "Replace the site?", ok: "Replace", danger: true }).then((a: any) => w.answers.push(a));
  }, srcUrl("ui/messages.ts"));
  const answers = () => page.evaluate(() => (window as any).answers);
  await expect(page.getByRole("dialog", { name: "Replace the site?" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();   // nothing is lost by a stray Enter
  await page.keyboard.press("Delete");
  expect(await count(page)).toBe(1);
  await page.keyboard.press("Escape");
  await expect.poll(answers).toEqual([false]);

  await page.evaluate(() => {
    const w = window as any;
    void w.ui.promptDialog({ title: "Name the site", value: "A", check: (s: string) => (s ? null : "A name, please") }).then((a: any) => w.answers.push(a));
  });
  const field = page.getByRole("textbox", { name: "Name the site" });
  await field.fill("");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog").getByRole("alert")).toHaveText("A name, please");
  await field.fill("North yard");
  await page.keyboard.press("Enter");
  await expect.poll(answers).toEqual([false, "North yard"]);
});
