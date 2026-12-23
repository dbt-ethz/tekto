/**
 * A parametric study: one function, run again whenever a slider moves. Metres, Z up.
 */
import { MeshFactory, MeshTransform, sketch, Vec3 } from "tekto";

sketch((lab) => {
  const floors = lab.slider("Floors", 2, 40, 14, { step: 1 });
  const height = lab.slider("Floor height", 2.4, 5, 3.2);
  const twist = lab.slider("Twist (°)", -180, 180, 70, { step: 1 });
  const taper = lab.slider("Taper", 0, 0.8, 0.35);

  const width = 18, depth = 11, thickness = 0.35;
  let area = 0;
  for (let i = 0; i < floors.value; i++) {
    const t = i / (floors.value - 1);
    const s = 1 - taper.value * t;
    const slab = MeshFactory.box(width * s, depth * s, thickness);
    MeshTransform.rotate(slab, new Vec3(0, 0, 1), (twist.value * t * Math.PI) / 180);
    slab.translate(0, 0, i * height.value);
    lab.mesh(slab).color("#cfd8dc");
    area += width * s * depth * s;
  }

  lab.log("Floor area", `${area.toFixed(0)} m²`);
}, { title: "Study", up: "z", units: "m", camera: [46, -52, 34], target: [0, 0, 20], container: document.getElementById("app")! });
