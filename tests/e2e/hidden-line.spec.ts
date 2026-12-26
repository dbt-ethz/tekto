/** Hidden line: a part thinner than a pixel stays paper white, a curved one has a closed outline. */
import { expect, test } from "@playwright/test";

// tekto's source on the playground's dev server, found from this spec's own path (see control-panel.spec.ts)
const src = () => "/@fs" + test.info().file.replace(/\\/g, "/").replace(/^(?!\/)/, "/").replace(/tests\/e2e\/[^/]+$/, "src/index.ts");

test("a thin board stays white, a pipe has both its sides, and a cut still shows its fill", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/testbench.html?page=app-shell");
  await page.waitForFunction(() => (window as any).__tekto?.owner?.scene.all().length >= 12, null, { timeout: 15_000 });

  /** How much of a horizontal row across the middle of the picture is ink, as runs of dark pixels. */
  const runs = await page.evaluate(async (url) => {
    const { Mesh, Vec3 } = await import(/* @vite-ignore */ url);
    const { scene, renderer } = (window as any).__tekto.owner;
    const prism = (ring: number[][], h: number) => {
      const n = ring.length, v: any[] = [], f: number[][] = [];
      for (const [x, y] of ring) v.push(new Vec3(x, y, 0), new Vec3(x, y, h));
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push([2 * i, 2 * j, 2 * j + 1, 2 * i + 1]); }
      f.push(ring.map((_, i) => 2 * i + 1), ring.map((_, i) => 2 * (n - 1 - i)));
      return Mesh.fromFaces(v, f);
    };
    renderer.setOverlays({ grid: false, axes: false });
    scene.setRenderMode("hiddenline");

    const row = async (mesh: any, eye: number[], target: number[], section: any = null) => {
      scene.clear();
      scene.addMesh(mesh);
      renderer.setSection(section);
      renderer.setViewState({ camera: { ...renderer.viewState().camera, projection: "perspective", position: eye, target, up: [0, 0, 1] } });
      const img = new Image();
      img.src = renderer.snapshotPng();
      await img.decode();
      const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
      const g = c.getContext("2d")!; g.drawImage(img, 0, 0);
      const d = g.getImageData(0, Math.round(img.height / 2), img.width, 1).data;
      const paper = d[0], out: number[] = [];
      for (let x = 0, w = 0; x <= img.width; x++) {
        const ink = x < img.width && Math.abs(d[4 * x] - paper) > 60;
        if (ink) w++; else if (w) { out.push(w); w = 0; }
      }
      return out;
    };
    const pipe = prism([...Array(24)].map((_, i) => [Math.cos(i * Math.PI / 12), Math.sin(i * Math.PI / 12)]), 5);
    const board = prism([[-6, -4], [6, -4], [6, 4], [-6, 4]], 0.022);
    const wall = prism([[-3, -2], [3, -2], [3, 2], [-3, 2]], 4);
    return {
      board: await row(board, [10, -40, 12], [0, 0, 0]),
      pipe: await row(pipe, [3, -20, 8], [0, 0, 2.5]),
      cut: await row(wall, [0, -20, 2], [0, 0, 2], { axis: "y", coordinate: 0, flip: true }),
    };
  }, src());

  expect(runs.board.length).toBeGreaterThanOrEqual(2);              // its edges, left and right
  expect(Math.max(...runs.board)).toBeLessThan(12);                 // and no field of ink between them
  expect(runs.pipe).toHaveLength(2);
  expect(Math.max(...runs.pipe)).toBeLessThan(6);
  expect(Math.max(...runs.cut)).toBeGreaterThan(100);               // the opened block is filled
  expect(errors).toEqual([]);
});
