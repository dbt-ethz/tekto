/**
 * The Python bridge end to end: a real Python process (python/tekto) sends geometry and a
 * slider to the open page, a person moves the slider, and the script answers with new geometry.
 */
import { expect, test, type Page } from "@playwright/test";
import { python } from "../helpers/python.mjs";

const SCRIPT = `
import tekto
view = tekto.connect(doc="e2e-python")
view.clear()
view.slider("Height", 1, 10, 2, step=0.5)
view.points("corners", [(0, 0, 0), (4, 0, 0), (4, 3, 0)])
view.polyline("edge", [(0, 0, 0), (4, 0, 0), (4, 3, 0)], closed=True)
for p in view.changes():
    h = p["Height"]
    v = [(0, 0, 0), (4, 0, 0), (4, 3, 0), (0, 3, 0), (0, 0, h), (4, 0, h), (4, 3, h), (0, 3, h)]
    f = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    view.mesh("block", v, f, color=(200, 120, 60), layer="walls")
    print("height %.1f" % h)
`;

const block = (page: Page) => page.evaluate(() => {
  const o = (window as any).__tekto?.owner?.scene.all().find((s: any) => s.key === "objects/block");
  return o ? { volume: o.mesh.volume(), faces: o.mesh.faceCount, color: o.style.color, layer: o.style.layer } : null;
});

test("a script's mesh shows, and the page's slider reaches the script", async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/testbench.html?page=python&doc=e2e-python");
  await expect(page.locator("canvas").first()).toBeVisible({ timeout: 15_000 });

  const script = python(SCRIPT, baseURL!);
  try {
    expect(await script.line()).toBe("height 2.0");
    await expect.poll(() => block(page)).toEqual({ volume: 24, faces: 6, color: "#c8783c", layer: "walls" });
    await expect(page.locator("[data-tekto-status]")).toContainText("Python (running)");
    await expect(page.locator("[data-tekto-status]")).toContainText("3 objects · 12 triangles");

    // A person drags the slider: the script hears it, and its answer replaces the block.
    const slider = page.locator("#app input.tekto-slider").first();
    await slider.evaluate((el: HTMLInputElement) => {
      for (const v of ["3", "4", "5"]) { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); }
    });
    await expect.poll(async () => (await block(page))?.volume).toBeCloseTo(60, 6);
    for (let l = ""; l !== "height 5.0";) l = await script.line();
    expect(await page.evaluate(() => (window as any).__tekto.owner.scene.all().filter((s: any) => s.key?.startsWith("objects/")).length)).toBe(3);

    // The panel keeps its slider element while the script answers (a drag is not cut off).
    expect(await slider.evaluate((el: HTMLInputElement) => el.isConnected && el.value)).toBe("5");
  } finally {
    script.stop();
  }
  // The script is gone, what it sent and the slider's position stay, also after a reload.
  await expect(page.locator("[data-tekto-status]")).not.toContainText("running");
  await page.reload();
  await expect.poll(async () => (await block(page))?.volume, { timeout: 15_000 }).toBeCloseTo(60, 6);
  await expect(page.locator("#app input.tekto-slider").first()).toHaveValue("5");
  expect(errors).toEqual([]);
});
