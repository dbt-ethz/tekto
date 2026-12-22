/**
 * A view as plain data: `viewState()` survives JSON and `setViewState` puts the same picture
 * back, an orthographic plan at its size included (the zoom is not in the camera's position).
 */
import { expect, test, type Page } from "@playwright/test";

async function openShell(page: Page) {
  await page.goto("/testbench.html?page=app-shell");
  await page.waitForFunction(() => (window as any).__tekto?.owner?.scene.all().length >= 12, null, { timeout: 15_000 });
}

/** Where three world points land on the canvas: the picture, as numbers. */
const picture = (page: Page) => page.evaluate(() => {
  const r = (window as any).__tekto.owner.renderer;
  return [[0, 0, 0], [4, 0, 0], [0, 3, 2]].map(([x, y, z]) => { const s = r.worldToScreen({ x, y, z }); return [Math.round(s.x * 10) / 10, Math.round(s.y * 10) / 10]; });
});

test("a zoomed orthographic plan, its section, mode and sun come back from JSON", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await openShell(page);
  const saved = await page.evaluate(() => {
    const o = (window as any).__tekto.owner, r = o.renderer;
    r.setView("top", { animate: false });
    r.setProjection("orthographic");
    r.zoomBy(2.5, { animate: false });
    r.setSection({ axis: "z", at: 0.4 });
    r.setSunPreset("sunset");
    o.scene.setRenderMode("hiddenline");
    r.setOverlays({ grid: false });
    r.render();
    return JSON.stringify(r.viewState());
  });
  const before = await picture(page);
  const state = JSON.parse(saved);
  expect(state.camera.projection).toBe("orthographic");
  expect(state).toMatchObject({ renderMode: "hiddenline", lighting: "studio", sun: { preset: "sunset" }, daylight: true, section: { axis: "z", at: 0.4 }, overlays: { grid: false } });

  // Somewhere else entirely.
  await page.evaluate(() => {
    const o = (window as any).__tekto.owner, r = o.renderer;
    r.setProjection("perspective");
    r.setView("iso", { animate: false });
    r.zoomBy(0.4, { animate: false });
    r.setSection(null);
    r.setSunPreset("noon");
    o.scene.setRenderMode("solid");
    o.scene.setLightingMode("flat");
    r.setOverlays({ grid: true });
    r.render();
  });
  expect(await picture(page)).not.toEqual(before);

  const back = await page.evaluate((json) => {
    const r = (window as any).__tekto.owner.renderer;
    r.setViewState(JSON.parse(json));
    r.render();
    return r.viewState();
  }, saved);
  expect(await picture(page)).toEqual(before);
  expect(back.camera.height).toBeCloseTo(state.camera.height, 6);
  expect(back).toMatchObject({ renderMode: "hiddenline", lighting: "studio", sun: { preset: "sunset" }, daylight: true, section: { axis: "z", at: 0.4 }, overlays: { grid: false } });
  expect(errors).toEqual([]);
});

test("a perspective view and a view from inside come back; a part of a state changes only that part", async ({ page }) => {
  await openShell(page);
  const r = () => page.evaluate(() => (window as any).__tekto.owner.renderer.cameraState());
  await page.evaluate(() => { const x = (window as any).__tekto.owner.renderer; x.setView("iso", { animate: false }); x.render(); });
  const outside = await r(), outsidePicture = await picture(page);
  expect(outside.inside).toBe(false);

  await page.evaluate(() => { const x = (window as any).__tekto.owner.renderer; x.walkTo({ x: 1, y: 1, z: 1.6 }, { x: 5, y: 2, z: 1.6 }, { animate: false }); x.render(); });
  const inside = await r(), insidePicture = await picture(page);
  expect(inside).toMatchObject({ inside: true, fov: 75 });

  await page.evaluate((s) => { const x = (window as any).__tekto.owner.renderer; x.setCameraState(s); x.render(); }, outside);
  expect(await picture(page)).toEqual(outsidePicture);
  expect(await r()).toMatchObject({ inside: false, fov: outside.fov });

  await page.evaluate((s) => { const x = (window as any).__tekto.owner.renderer; x.setCameraState(s); x.render(); }, inside);
  expect(await picture(page)).toEqual(insidePicture);
  // From inside, a named view gives the outside lens back, as after walkTo.
  await page.evaluate(() => (window as any).__tekto.owner.renderer.setView("iso", { animate: false }));
  expect((await r()).fov).toBe(outside.fov);

  // Only the render mode: the camera stays.
  const near = (c: { position: number[]; target: number[]; height: number }) => [...c.position, ...c.target, c.height].map((v) => Math.round(v * 1e6) / 1e6);
  const cam = await r();
  await page.evaluate(() => (window as any).__tekto.owner.renderer.setViewState({ renderMode: "ghost" }));
  expect(await page.evaluate(() => (window as any).__tekto.owner.scene.renderMode)).toBe("ghost");
  expect(near(await r())).toEqual(near(cam));      // to a millionth: orbit damping settles in the last digits

  // Animated: it arrives at the same place.
  await page.evaluate((s) => (window as any).__tekto.owner.renderer.setCameraState(s, { animate: true }), outside);
  await expect.poll(async () => (await r()).position.map((v: number) => Math.round(v * 100) / 100)).toEqual(outside.position.map((v: number) => Math.round(v * 100) / 100));

  // A bad state says what is wrong.
  const message = await page.evaluate(() => { try { (window as any).__tekto.owner.renderer.setCameraState({ position: [1, 2] }); return ""; } catch (e) { return String(e); } });
  expect(message).toContain("position must be [x, y, z]");
});
