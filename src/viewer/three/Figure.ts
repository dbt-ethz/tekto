/**
 * A person who stands and walks in a 3D view: an abstract figure in one colour, jointed like
 * a lay figure. The movement is `figurePose` (joints from speed and stride), the body is
 * `figureParts`; this class keeps one three.js solid per part and moves them each frame, so
 * many figures can walk without a mesh being rebuilt.
 */
import * as THREE from "three";
import { figureBody, figurePose, figureStride, type FigureBody, type FigureJoints, type FigureMotion, type FigureSex } from "../../environment/figure/FigurePose";
import { capsuleOutline, figureParts, type FigurePart } from "../../environment/figure/FigureMesh";
import type { FigureModel } from "../../environment/figure/FigureModel";

/** Options for `new Figure(...)`. */
export interface FigureOptions {
  /** Body height, m. Default 1.75 for a man, 1.65 for a woman. */
  height?: number;
  /** A woman's or a man's body (`figureBody`). Default "male". */
  sex?: FigureSex;
  /** What the body is built as: one of `figureModels` (default `layFigure`) or a model of your own (`readFigureModel`). `setModel` changes it. */
  model?: FigureModel;
  /** The figure's one colour. Default a light grey. */
  color?: string | number;
  /**
   * "matte" (default): flat, glowing a little in its colour so it keeps it in shade. "plastic":
   * glossy and clear-coated, like a model maker's figure, catching the sky and the room.
   */
  finish?: "matte" | "plastic";
}

// Solids of size 1, shared by every figure: a part scales and turns the one it uses. A capsule's
// shape does not depend on the figure's height, so a few serve every figure.
let sphere: THREE.SphereGeometry | null = null;
const capsules = new Map<string, THREE.LatheGeometry>();
function solidFor(part: FigurePart): THREE.BufferGeometry {
  if (part.solid === "sphere") return (sphere ??= new THREE.SphereGeometry(1, 20, 14));
  const key = [part.ratio, ...part.ends].map((v) => v.toFixed(2)).join(" ");
  let g = capsules.get(key);
  if (!g) {
    g = new THREE.LatheGeometry(capsuleOutline(part, 6).map(([r, y]) => new THREE.Vector2(r, y)), 18);
    capsules.set(key, g);
  }
  return g;
}

/**
 * A walking person as a three.js object, for people in a scene and avatars in a shared one.
 * Add `figure.root` to the view (`renderer.addExternalObject(figure.root, id)`), place and
 * turn it, and once per frame tell it how far it came: the stride follows the distance, so a
 * foot on the ground does not slide.
 *
 *   const figure = new Figure({ sex: "female", color: "#e8590c" });
 *   renderer.addExternalObject(figure.root, "anna");
 *   // each frame, having moved `step` metres at `speed` m/s towards `heading`:
 *   figure.root.position.set(x, y, floor);          // Z up; the root is on the ground
 *   figure.root.rotation.z = heading;               // +X is the way the figure faces
 *   figure.advance(step, speed);
 *   figure.update({ speed });
 *   renderer.requestRender();
 *
 * For a still person in a scene, a drawing or an export use `figureMesh` instead.
 */
export class Figure {
  /** On the ground under the body, Z up, +X the way the figure faces. Place and turn this. */
  readonly root = new THREE.Group();
  /** Where in the stride the figure is, 0–1. `advance` moves it on. */
  phase = 0;
  private _body: FigureBody;
  private material: THREE.MeshLambertMaterial | THREE.MeshPhysicalMaterial;
  private solids: THREE.Mesh[] = [];
  private last: Omit<FigureMotion, "phase"> = { speed: 0 };

  constructor(opts: FigureOptions = {}) {
    this._body = figureBody(opts.height, opts.sex, opts.model);
    const color = opts.color ?? 0xc9c9c9;
    // lit, so the body has form, and glowing a little in its own colour, so it stays that colour in shade
    this.material = opts.finish === "plastic"
      ? new THREE.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: 0.12, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 })
      : new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.38 });
    this.root.name = "figure";
    this.update({ speed: 0 });
  }

  /** The body's measures (`figureBody`), and its model (`body.model`). */
  get body(): FigureBody { return this._body; }

  /** The figure's colour. */
  set color(c: string | number) { this.material.color.set(c); this.material.emissive.set(c); }

  /**
   * Build the body as another model (one of `figureModels`, or one read with `readFigureModel`):
   * the same person, height and sex, in the same pose, with the model's solids.
   */
  setModel(model: FigureModel): void {
    if (model === this._body.model) return;
    this._body = figureBody(this._body.height, this._body.sex, model);
    for (const mesh of this.solids) mesh.removeFromParent();
    this.solids = [];
    this.update(this.last);
  }

  /**
   * Walked this far (m) at this speed (m/s): the stride moves on by as much, which keeps a
   * foot on the ground where it is. Call it with the distance actually covered each frame.
   */
  advance(distance: number, speed: number): void {
    if (!(distance > 0)) return;
    this.phase = (this.phase + distance / figureStride(speed, this.body)) % 1;
  }

  /**
   * Take the pose of this moment: `speed` 0 stands, more walks (negative: backwards);
   * `lookYaw` / `lookPitch` turn the head; `phase` defaults to the figure's own (see
   * `advance`). Returns the joints, for something that follows a hand or the head.
   */
  update(motion: Omit<FigureMotion, "phase"> & { phase?: number }): FigureJoints {
    this.last = { speed: motion.speed, time: motion.time, lookYaw: motion.lookYaw, lookPitch: motion.lookPitch };
    const joints = figurePose({ ...motion, phase: motion.phase ?? this.phase }, this.body);
    const parts = figureParts(joints, this.body);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      let mesh = this.solids[i];
      if (!mesh) {
        mesh = new THREE.Mesh(solidFor(p), this.material);
        mesh.name = p.name;
        mesh.matrixAutoUpdate = false;
        mesh.castShadow = true;
        this.root.add(mesh);
        this.solids[i] = mesh;
      }
      mesh.matrix.set(
        p.x[0], p.y[0], p.z[0], p.at[0],
        p.x[1], p.y[1], p.z[1], p.at[1],
        p.x[2], p.y[2], p.z[2], p.at[2],
        0, 0, 0, 1,
      );
      mesh.matrixWorldNeedsUpdate = true;
    }
    return joints;
  }

  /** Take the figure out of the view and free its material (the solids are shared and stay). */
  dispose(): void {
    this.root.removeFromParent();
    this.material.dispose();
  }
}
