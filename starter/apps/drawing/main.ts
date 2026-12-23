/**
 * A 2D canvas: Voronoi cells of seeded points, drawn with the ordinary canvas API.
 */
import { createRandom, Vec2, Voronoi2D } from "tekto/core";
import { sketch2d } from "tekto/2d";

sketch2d((lab) => {
  const count = lab.slider("Cells", 3, 200, 60, { step: 1 });
  const seed = lab.slider("Seed", 1, 50, 7, { step: 1 });
  const gap = lab.slider("Line", 0.5, 8, 2);

  lab.draw((ctx, w, h) => {
    const { random } = createRandom(seed.value);
    const site = [new Vec2(0, 0), new Vec2(w, 0), new Vec2(w, h), new Vec2(0, h)];
    const points = Array.from({ length: count.value }, () => new Vec2(random(w), random(h)));
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#222222";
    ctx.lineWidth = gap.value;
    for (const cell of Voronoi2D.cells(points, { clip: site })) {
      ctx.beginPath();
      for (const p of cell.polygon) ctx.lineTo(p.x, p.y);
      ctx.closePath();
      ctx.stroke();
    }
  });
}, { title: "Drawing", container: document.getElementById("app")! });
