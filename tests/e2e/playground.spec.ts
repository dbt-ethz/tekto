/**
 * Every playground page must mount, draw, and stay silent.
 *
 * Cheap to keep, and it catches what unit tests cannot: a renderer path that
 * throws in the browser (a three.js API that moved, a shader that fails to
 * compile, a missing export). Add a slug here when you add a page.
 */
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "primitives", "transforms", "lines-points", "shape-modes", "colors", "color-ramps", "layers",
  "mesh-factory", "curves", "nurbs-surfaces", "nurbs-intersect", "mesh-ops", "mesh-queries", "remesh",
  "curvature", "streamlines", "mesh-bool", "bsp-csg", "print-path", "slicer", "mesh-files", "cad-files", "sdf",
  "worker", "graph", "planar-graph", "voronoi", "voxel-2d", "particles", "circle-packing", "camera", "gizmo",
  "figures", "skies", "python",
  "app-shell", "controls", "site-editor", "drawing-sheet", "sketch-drawing",
  "pointer-2d", "panel-tabs", "axonometric",
  "timber", "ifc", "framed-wall", "framed-floor", "roofs", "custom-viewer", "dxf-test", "dxf-3d",
  // the lecture apps (pages/lecture/)
  ...["house", "subdivision", "grammar", "lsystem", "landscape", "pareto", "biomorph",
    "chain", "soft", "rigid", "boids", "walking", "isovist",
    "teach", "playground", "latent", "textgen", "diffusion",
    "camera", "light", "cornell", "translucency",
    "slicing", "milling", "hotwire", "bricks", "woodfloor", "marble"].map((n) => `lecture-${n}`),
];

/** Console errors and uncaught exceptions seen since the call. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}

/** A canvas that is actually on screen and has a drawing buffer. */
async function expectLiveCanvas(page: Page) {
  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  const size = await canvas.evaluate((c: HTMLCanvasElement) => [c.width, c.height]);
  expect(size[0]).toBeGreaterThan(0);
  expect(size[1]).toBeGreaterThan(0);
}

for (const slug of PAGES) {
  test(`page ${slug} renders without errors`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`/testbench.html?page=${slug}`);
    await expectLiveCanvas(page);
    await page.waitForTimeout(600); // a few animation frames
    expect(errors, `console errors on ${slug}`).toEqual([]);
  });
}

test("the page chooser switches pages", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/testbench.html?page=primitives");
  await expectLiveCanvas(page);
  await page.getByRole("combobox").first().selectOption("sdf");
  await expect(page).toHaveURL(/page=sdf/);
  await expectLiveCanvas(page);
  expect(errors).toEqual([]);
});

test("a slider re-runs the sketch with the new value", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/testbench.html?page=mesh-factory");
  await expectLiveCanvas(page);

  // The page's own slider (.tekto-slider) — not the sun or cut controls in the top bar.
  const slider = page.locator("#app input.tekto-slider").first();
  const { min, max, step } = await slider.evaluate((el: HTMLInputElement) => ({
    min: Number(el.min), max: Number(el.max), step: Number(el.step) || 1,
  }));
  const target = Math.min(max, min + Math.max(step, Math.round((max - min) / 2)));

  await slider.evaluate((el: HTMLInputElement, v) => {
    el.value = String(v);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, target);

  // window.__tekto is the handle agents drive (tools/snap.mjs uses it too):
  // it reports the values the sketch actually ran with.
  await expect
    .poll(() => page.evaluate(() => Object.values((window as any).__tekto.params() as Record<string, unknown>)))
    .toContain(target);
  expect(errors).toEqual([]);
});

test("the viewer header's render style and lighting apply, on a sketch page and an appShell page", async ({ page }) => {
  const errors = watchErrors(page);
  for (const slug of ["mesh-factory", "site-editor"]) {
    await page.goto(`/testbench.html?page=${slug}`);
    await expectLiveCanvas(page);
    const header = page.locator("[data-tekto-viewer-header]");
    await header.getByRole("button", { name: "Wireframe", exact: true }).click();
    await page.waitForTimeout(300);
    await header.getByRole("button", { name: /^Studio lighting/ }).click();
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => {
      const s = (window as any).__tekto.owner.scene;
      return [s.renderMode, s.lightingMode];
    })).toEqual(["wireframe", "studio"]);
    await expectLiveCanvas(page);
  }
  // the playground's own bar no longer repeats them
  await expect(page.locator("#render-mode, #lighting-mode, #section-axis")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("a sketch gets a mesh from a real worker, and the last value asked for wins", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/testbench.html?page=worker");
  await expectLiveCanvas(page);
  const triangles = page.getByText(/^\d+ triangles$/).first();
  await expect(triangles).toBeVisible({ timeout: 15_000 });
  const before = await triangles.textContent();

  // A drag: many values in a row, while the first is still being computed.
  const slider = page.locator('input[type="range"]').first();
  const computing = await slider.evaluate(async (el: HTMLInputElement) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    for (const v of ["1", "2", "4", "5", "6"]) {
      set.call(el, v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 20));
    }
    return document.body.innerText.includes("computing…");
  });
  expect(computing).toBe(true);
  await expect(triangles).toBeVisible({ timeout: 15_000 });
  const after = await triangles.textContent();
  expect(after).not.toBe(before);

  // The same function on the page's own thread, with the last value, gives the same mesh.
  await page.locator("label").filter({ has: page.locator("input[type=checkbox]") }).first().click();
  await expect(page.getByText("On the page").first()).toBeVisible({ timeout: 15_000 });
  expect(await triangles.textContent()).toBe(after);
  expect(errors).toEqual([]);
});
