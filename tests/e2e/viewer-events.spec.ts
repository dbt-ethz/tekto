/** What an app hears from the viewer (onSection, onSun), and leaving single tools out of the shading bar. */
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, slug: string) => {
  await page.goto(`/testbench.html?page=${slug}`);
  await page.waitForFunction(() => (window as any).__tekto?.owner?.renderer, null, { timeout: 15_000 });
};

test("onSection hears the bar and the code, once per change", async ({ page }) => {
  await open(page, "app-shell");
  await page.evaluate(() => {
    const w = window as any, r = w.__tekto.owner.renderer;
    w.heard = [];
    w.stop = r.onSection((s: any) => w.heard.push(s));
    r.setSection({ axis: "z", coordinate: 2 });
    r.setSection({ axis: "z", coordinate: 2 });                    // no change
    r.setSectionColour("#884422");                                 // not the section's place either
    r.setSection(null);
    r.setSection(null);
  });
  expect(await page.evaluate(() => (window as any).heard)).toEqual([{ axis: "z", coordinate: 2 }, null]);

  await page.getByRole("button", { name: /^Section: cut the model/ }).click();
  await page.locator("[data-tekto-shading-bar]").getByRole("button", { name: "A cut across X" }).click();
  const last = () => page.evaluate(() => (window as any).heard.at(-1)?.axis);
  await expect.poll(last).toBe("x");
  await page.evaluate(() => { (window as any).stop(); (window as any).__tekto.owner.renderer.setSection(null); });
  expect(await last()).toBe("x");
});

for (const slug of ["app-shell", "primitives"]) {                  // Z-up, Y-up
  test(`onSun tells the direction setSunDirection takes, and a view puts it back (${slug})`, async ({ page }) => {
    await open(page, slug);
    const r = await page.evaluate(() => {
      const r = (window as any).__tekto.owner.renderer, heard: any[] = [];
      const plain = (s: any) => ({ d: [s.direction.x, s.direction.y, s.direction.z].map((v) => Math.round(v * 100) / 100 + 0), preset: s.preset, place: s.site?.place ?? null });
      r.onSun((s: any) => heard.push(plain(s)));
      r.setSunPreset("sunset");
      const Vec = (x: number, y: number, z: number) => ({ x, y, z });
      r.setSunDirection(Vec(0.6, 0, 0.8));
      const kept = r.viewState();
      r.setSunAt({ latitude: 47.37, longitude: 8.55, date: "2026-06-21", hour: 12, place: "Zurich" });
      r.setViewState({ sun: kept.sun });
      return heard;
    });
    expect(r.map((h) => [h.preset, h.place])).toEqual([["sunset", null], [null, null], [null, "Zurich"], [null, null]]);
    expect(r[1].d).toEqual([0.6, 0, 0.8]);
    expect(r[3].d).toEqual([0.6, 0, 0.8]);
  });
}

test("the bar's sun buttons are heard too", async ({ page }) => {
  await open(page, "app-shell");
  await page.evaluate(() => { const w = window as any; w.__tekto.owner.renderer.onSun((s: any) => { w.sun = s.preset; }); });
  await page.getByRole("button", { name: /^Sun: morning/ }).click();
  await page.getByRole("button", { name: /^Morning: / }).click();
  expect(await page.evaluate(() => (window as any).sun)).toBe("morning");
});

test("viewerTools leaves out ambient occlusion alone, and lists only the overlays it names", async ({ page }) => {
  await open(page, "app-shell");
  const src = "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, "src/index.ts");
  await page.evaluate(async (url) => {
    const { Scene, ThreeRenderer } = await import(/* @vite-ignore */ url);
    const el = document.createElement("div");
    el.id = "own";
    el.style.cssText = "position:fixed;inset:60px 0 0 0;z-index:9999;background:#fff";
    document.body.appendChild(el);
    new ThreeRenderer(new Scene(), el, { shadingBar: true, viewerTools: { ao: false, overlays: ["grid", "axes"] } });
  }, src);
  const bar = page.locator("#own [data-tekto-shading-bar]");
  await expect(bar.getByRole("button", { name: /^Studio/ })).toBeVisible();
  await expect(bar.getByRole("button", { name: /^Ambient occlusion/ })).toHaveCount(0);
  await bar.getByRole("button", { name: /^Overlays/ }).click();
  await expect(bar.getByRole("button", { name: /show or hide$/ })).toHaveCount(2);
});
