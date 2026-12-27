/**
 * ControlPanel tabs: an extra tab (the sketch's Info, its log) shows the controls declared in
 * that tab too, above its own content. And its sections: all open while they fit, else one.
 */
import { expect, test, type Page } from "@playwright/test";

// A tekto source module's URL on the playground's dev server (/@fs + its absolute path), found
// from this spec's own path: no Node types needed (CI's clean install has none).
const srcUrl = (f: string) => "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, `src/${f}`);

test("an extra tab shows the controls declared in it, above its own content", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/testbench.html?page=primitives");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
  const src = srcUrl;
  await page.evaluate(async ([cp, params]) => {
    const { ControlPanel } = await import(/* @vite-ignore */ cp);
    const { ParamStore } = await import(/* @vite-ignore */ params);
    const store = new ParamStore({
      size: { type: "float", min: 0, max: 10, default: 2, label: "Size" },
      wall: { type: "float", min: 0, max: 20, default: 5, label: "Wall thickness" },
    });
    const panel = new ControlPanel({ store });
    panel.el.id = "test-panel";
    panel.el.style.cssText += "position:fixed;top:0;left:0;width:300px;z-index:100000;background:#111;";
    document.body.appendChild(panel.el);
    panel.render([{ key: "size", tab: "Design" }, { key: "wall", group: "Material", tab: "Info" }], [],
      [{ name: "Info", render: (c: HTMLElement) => { c.id = "test-log"; c.textContent = "LOG LINES"; } }]);
  }, [src("ui/ControlPanel.ts"), src("doc/Params.ts")]);

  const panel = page.locator("#test-panel");
  await expect(panel).toContainText("Size");
  await expect(panel).not.toContainText("LOG LINES");
  await panel.locator("button", { hasText: /^Info$/ }).click();
  await expect(panel).toContainText("Wall thickness");
  await expect(panel.locator("#test-log")).toHaveText("LOG LINES");
  // the control sits above the log
  const [ctrlY, logY] = await panel.evaluate((el) => {
    const ctrl = [...el.querySelectorAll("*")].find((e) => e.childElementCount === 0 && e.textContent === "Wall thickness")!;
    return [ctrl.getBoundingClientRect().top, el.querySelector("#test-log")!.getBoundingClientRect().top];
  });
  expect(ctrlY).toBeLessThan(logY);
  expect(errors).toEqual([]);
});

test.describe("sections", () => {
  const heading = (page: Page, name: string) => page.locator(`[data-tekto-section="${name}"]`);
  /** The names of the open sections, in the panel's order. */
  const open = (page: Page) => page.locator('[data-tekto-section][aria-expanded="true"]')
    .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.tektoSection));
  const mode = (page: Page) => page.locator("[data-tekto-sections]");

  test("a panel too long for its height opens one section at a time", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });   // a resize loop is reported here
    await page.goto("/testbench.html?page=timber");
    await expect(mode(page)).toHaveAttribute("data-tekto-sections", "one", { timeout: 15_000 });
    expect(await open(page)).toEqual(["Wall"]);

    await heading(page, "Slabs").click();
    expect(await open(page)).toEqual(["Slabs"]);
    // a click on the open one closes it, and another opens it again
    await heading(page, "Slabs").click();
    expect(await open(page)).toEqual([]);
    await heading(page, "Slabs").click();
    expect(await open(page)).toEqual(["Slabs"]);
    // Shift keeps the others, and closes one of several
    await heading(page, "Wall").click({ modifiers: ["Shift"] });
    expect(await open(page)).toEqual(["Wall", "Slabs"]);
    await heading(page, "Slabs").click({ modifiers: ["Shift"] });
    expect(await open(page)).toEqual(["Wall"]);
    // from the keyboard
    await heading(page, "Construction").focus();
    await page.keyboard.press("Enter");
    expect(await open(page)).toEqual(["Construction"]);
    // every heading is in view
    for (const h of await page.locator("[data-tekto-section]").all()) await expect(h).toBeInViewport();
    expect(errors).toEqual([]);
  });

  test("with room for all of them, all are open; without it again, the one used last is", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 1500 });
    await page.goto("/testbench.html?page=timber");
    await expect(mode(page)).toHaveAttribute("data-tekto-sections", "all", { timeout: 15_000 });
    expect((await open(page)).length).toBe(7);
    // here a heading folds its own section and no other
    await heading(page, "Door").click();
    expect((await open(page)).length).toBe(6);

    await page.locator(".tekto-slider").nth(6).focus();          // in Window or below, not in Wall
    const used = await page.evaluate(() => document.activeElement!.closest("div:has(> [data-tekto-section])")!
      .querySelector<HTMLElement>("[data-tekto-section]")!.dataset.tektoSection);
    expect(used).not.toBe("Wall");
    await page.setViewportSize({ width: 1280, height: 700 });
    await expect(mode(page)).toHaveAttribute("data-tekto-sections", "one");
    expect(await open(page)).toEqual([used]);
    await page.setViewportSize({ width: 1280, height: 1500 });
    await expect(mode(page)).toHaveAttribute("data-tekto-sections", "all");
    expect((await open(page)).length).toBe(6);                   // the folded one stayed folded
  });

  test("`sections` says always or never, and a long select stays inside the panel", async ({ page }) => {
    await page.goto("/testbench.html?page=primitives");
    await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
    await page.evaluate(async ([cp, params]) => {
      const { ControlPanel } = await import(/* @vite-ignore */ cp);
      const { ParamStore } = await import(/* @vite-ignore */ params);
      for (const sections of ["one", "all"]) {
        const store = new ParamStore({
          a: { type: "float", min: 0, max: 10, default: 2 }, b: { type: "float", min: 0, max: 10, default: 2 },
          kind: { type: "select", options: ["A construction with a name far longer than any panel is wide", "B"], default: "B" },
        });
        const box = document.createElement("div");
        box.id = `box-${sections}`;
        box.style.cssText = `position:fixed;top:0;left:${sections === "one" ? 0 : 300}px;width:260px;height:${sections === "one" ? 700 : 60}px;overflow-y:auto;z-index:100000;background:#111;`;
        document.body.appendChild(box);
        const panel = new ControlPanel({ store, sections });
        box.appendChild(panel.el);
        panel.render([{ key: "a", group: "First" }, { key: "b", group: "Second" }, { key: "kind", group: "Second" }]);
      }
    }, [srcUrl("ui/ControlPanel.ts"), srcUrl("doc/Params.ts")]);
    const expanded = (id: string) => page.locator(`#${id} [data-tekto-section]`).evaluateAll((els) => els.map((e) => e.getAttribute("aria-expanded")));
    expect(await expanded("box-one")).toEqual(["true", "false"]);   // though there is room
    expect(await expanded("box-all")).toEqual(["true", "true"]);    // though there is none
    const [select, panel] = await page.locator("#box-all").evaluate((el) =>
      [el.querySelector("select")!.getBoundingClientRect().right, el.getBoundingClientRect().right]);
    expect(select).toBeLessThanOrEqual(panel);
  });
});

test("five menus in a narrow panel: each name on one line, all inside the panel", async ({ page }) => {
  await page.goto("/testbench.html?page=primitives");
  const src = "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, "src/index.ts");
  const got = await page.evaluate(async (url) => {
    const { ControlPanel, ParamStore } = await import(/* @vite-ignore */ url);
    const names = ["View", "Display", "Export", "Camera", "Actions"];
    const store = new ParamStore(Object.fromEntries(names.map((n) => [n, { type: "bool", default: true }])));
    const panel = new ControlPanel({ store });
    panel.el.style.cssText += "position:fixed;left:0;top:0;width:260px;z-index:9999;";
    document.body.appendChild(panel.el);
    panel.render(names.map((n) => ({ key: n, menu: n })));
    const boxes = [...panel.el.querySelectorAll("[data-menu-btn]")].map((b) => (b as HTMLElement).getBoundingClientRect());
    return { high: Math.max(...boxes.map((b) => b.height)), right: Math.max(...boxes.map((b) => b.right)) };
  }, src);
  expect(got.high).toBeLessThan(34);
  expect(got.right).toBeLessThanOrEqual(260);
});

test.describe("tabs as an accordion", () => {
  const NAMES = ["Building", "Structure", "Windows and doors", "Roof and ground", "Stairs", "Materials and finishes", "Analysis", "Export"];
  /** A sketch2d with eight tabs of twelve controls, all of them with the same names. */
  const eight = async (page: Page, tabs?: "top" | "side", height = 700) => {
    await page.goto("/testbench.html?page=primitives");
    await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
    await page.evaluate(async ([url, names, tabs, height]) => {
      const { sketch2d } = await import(/* @vite-ignore */ url as string);
      const box = document.createElement("div");
      box.id = "eight";
      box.style.cssText = `position:fixed;left:0;top:0;width:900px;height:${height}px;z-index:100000;`;
      document.body.appendChild(box);
      sketch2d((lab: any) => {
        const all: Record<string, number> = {};
        for (const tab of names as string[]) for (let i = 0; i < 12; i++) all[`${tab} ${i}`] = lab.slider(`Size ${i}`, 0, 10, 1, { tab }).value;
        (window as any).values = all;
        lab.draw(() => {});
      }, { container: box, title: "Eight", tabs });
    }, [srcUrl("index.ts"), NAMES, tabs, height] as const);
    return page.locator("#eight .tekto-panel");
  };

  test("eight long names: each on a row of its own, all in view while the controls scroll", async ({ page }) => {
    const panel = await eight(page);
    const heads = panel.locator("[data-tekto-tab]");
    await expect(heads).toHaveText(NAMES);
    await panel.getByRole("button", { name: "Stairs", exact: true }).click();
    await expect(panel.locator("[data-tekto-tab][aria-expanded=true]")).toHaveText(["Stairs"]);
    await expect(panel.locator("input[type=range]")).toHaveCount(12);
    const box = page.locator("#eight [data-tekto-controls]");
    for (const y of [0, 60, 9999]) {
      await box.evaluate((e, y) => { e.scrollTop = y; }, y);
      for (const h of await heads.all()) await expect(h).toBeInViewport({ ratio: 1 });
      const tops = await heads.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
      expect(tops).toEqual([...tops].sort((a, b) => a - b));
    }
    // the last control is reached, above the headings below it
    const last = (await panel.locator("input[type=range]").last().boundingBox())!, next = (await heads.nth(5).boundingBox())!;
    expect(last.y + last.height).toBeLessThanOrEqual(next.y);
  });

  test("in a low panel the headings scroll with the controls, or they would be all there is", async ({ page }) => {
    const panel = await eight(page, undefined, 400);
    await page.locator("#eight [data-tekto-controls]").evaluate((e) => { e.scrollTop = 9999; });
    await expect(panel.locator("[data-tekto-tab]").first()).not.toBeInViewport();
  });

  test("on top the names take more rows, at the side more width: nothing is cut off", async ({ page }) => {
    for (const tabs of ["top", "side"] as const) {
      const panel = await eight(page, tabs);
      await expect(panel.locator("button", { hasText: "Export" })).toBeVisible();
      const over = await page.locator("#eight [data-tekto-controls]").evaluate((e) => {
        const edge = e.getBoundingClientRect().right;
        return [...e.querySelectorAll("button,input,.tekto-number")].filter((x) => x.getBoundingClientRect().right > edge).length;
      });
      expect(over, tabs).toBe(0);
    }
  });

  test("the same name in two tabs is two controls", async ({ page }) => {
    const panel = await eight(page);
    await panel.getByRole("button", { name: "Stairs", exact: true }).click();
    const field = panel.locator("[data-tekto-row] input[type=text]").first();
    await field.fill("7");
    await field.press("Enter");
    const values = () => page.evaluate(() => { const v = (window as any).values; return [v["Building 0"], v["Stairs 0"], v["Export 0"]]; });
    await expect.poll(values).toEqual([1, 7, 1]);
  });

  test("a heading says whether it is open and how many objects there are; a click on it closes it", async ({ page }) => {
    await page.goto("/testbench.html?page=house");
    const show = page.locator('.tekto-panel [data-tekto-section="Show"]'), objects = page.locator('.tekto-panel [data-tekto-tab="Objects"]');
    await expect(objects).toHaveText(/^Objects\d+$/, { timeout: 15_000 });
    for (const [h, other] of [[objects, show], [show, objects]]) {
      if (await h.getAttribute("aria-expanded") === "false") await h.click();
      await expect(h).toHaveAttribute("aria-expanded", "true");
      await expect(other).toHaveAttribute("aria-expanded", "false");
      await h.click();
      await expect(h).toHaveAttribute("aria-expanded", "false");
      await expect(other).toHaveAttribute("aria-expanded", "false");
      await h.click();
      await expect(h).toHaveAttribute("aria-expanded", "true");
    }
  });

  test("an object list is one more heading under the app's sections", async ({ page }) => {
    await page.goto("/testbench.html?page=site-editor");
    const panel = page.locator(".tekto-panel");
    const names = () => panel.locator("[data-tekto-section],[data-tekto-tab]").evaluateAll((els) =>
      els.map((e) => `${(e as HTMLElement).dataset.tektoSection ?? (e as HTMLElement).dataset.tektoTab} ${e.getAttribute("aria-expanded")}`));
    await expect.poll(names).toEqual(["Selected block true", "Actions true", "Objects false"]);
    await panel.getByRole("button", { name: "Objects", exact: true }).click();
    expect(await names()).toEqual(["Selected block false", "Actions false", "Objects true"]);
    await expect(panel.getByRole("tree")).toBeVisible();
    // back by the keyboard, which stays on the heading
    await panel.locator('[data-tekto-section="Actions"]').focus();
    await page.keyboard.press("Enter");
    expect(await names()).toEqual(["Selected block true", "Actions true", "Objects false"]);
    await expect(panel.locator('[data-tekto-section="Actions"]')).toBeFocused();
  });
});
