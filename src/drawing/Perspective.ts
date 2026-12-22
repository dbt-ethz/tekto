/**
 * Perspective — a camera's view of 3D geometry for a 2D canvas, and the arithmetic of a photograph.
 *
 * The counterpart of `Axonometric` with a lens: a camera stands at `eye`, looks at `target`
 * and projects the model onto its sensor. The focal length sets the angle of view; looking up
 * at a building either tilts the camera, so that verticals converge, or keeps it level and
 * shifts the lens, so that they stay parallel (`verticals`). As with `Axonometric`, the app
 * draws the polygons it gets back in any style:
 *
 *   const cam = new Perspective({ eye: new Vec3(12, -18, 1.6), target: new Vec3(0, 0, 4), focalLength: 28 });
 *   const order = new DepthOrder(faces);                         // once per model
 *   const view = cam.fit(width, height);                         // the sensor in the drawing area
 *   for (const f of cam.polygons(order)) path(ctx, f.points.map((p) => [view.x + p.x * view.scale, view.y - p.y * view.scale]));
 *
 * A projected point is in millimetres on the sensor, y up, the origin at the sensor's centre
 * (the y-up convention of `Axonometric`, `fitSheet` and a 2D sketch's drag handles). Lengths of
 * the model are in its own unit; where a distance meets a focal length (`Photo`), the model is
 * taken to be in metres.
 *
 * `Photo` holds what a photographer works out: angle of view, depth of field, the blur of
 * what is out of focus, and exposure.
 */
import { Vec2, Vec3 } from "../kernel/math/vectors";
import { Polygon2D } from "../kernel/geometry/Polygon2D";
import { DepthOrder } from "../kernel/algo/BspTree";

/** Options for `new Perspective(…)`: where the camera stands, what it looks at, and its lens. */
export interface PerspectiveOptions {
  /** Where the camera stands. */
  eye: Vec3;
  /** The point it looks at: it comes to lie in the middle of the picture. */
  target: Vec3;
  /** Focal length in mm (default 35). */
  focalLength?: number;
  /** Sensor width in mm (default 36, the "full frame"). */
  sensorWidth?: number;
  /** Sensor height in mm (default 24). */
  sensorHeight?: number;
  /**
   * How the camera looks up or down at the target: "tilt" (default) turns the camera, and
   * vertical edges converge; "shift" keeps the camera level and moves the lens, and they stay
   * parallel (the view camera of architectural photography).
   */
  verticals?: "tilt" | "shift";
  /** The model's up axis (default "z"). */
  up?: "z" | "y";
  /** What is nearer to the camera than this is cut away (default 0.1, in the model's unit). */
  near?: number;
}

/** A polygon of the view, as `polygons` returns them: far ones first. */
export interface PerspectivePolygon<T = undefined> {
  /** The corners on the sensor, in mm (y up). */
  points: Vec2[];
  /** The mean distance from the camera along its view: larger is farther away. */
  depth: number;
  /** The face's normal in the model (unit length). */
  normal: Vec3;
  /** 0 to 1: how much the face turns to the light (`shade`). */
  light: number;
  data: T;
  /** Per edge (corner i to corner i + 1): true for an edge of the face, false where it was cut (by another face's plane, or just in front of the lens). */
  edges: boolean[];
}

/** A central projection of 3D points onto a camera's sensor, with depth, back-face culling and painter's order. */
export class Perspective {
  readonly eye: Vec3;
  /** The picture's x axis in the model. */
  readonly right: Vec3;
  /** The picture's y axis in the model. */
  readonly upward: Vec3;
  /** The direction the camera looks in. */
  readonly forward: Vec3;
  readonly focalLength: number;
  readonly sensorWidth: number;
  readonly sensorHeight: number;
  /** How far the camera looks up (positive) or down at the target, in radians. */
  readonly pitch: number;
  /** How far the lens is shifted on the sensor, in mm (0 when the camera tilts). */
  readonly shift: number;
  readonly near: number;
  /** Where the light comes from (unit vector towards the light): above, over the viewer's left shoulder. Set it to the sun's direction for a view at a time of day. */
  light: Vec3;

  constructor(opts: PerspectiveOptions) {
    this.eye = opts.eye;
    this.focalLength = opts.focalLength ?? 35;
    this.sensorWidth = opts.sensorWidth ?? 36;
    this.sensorHeight = opts.sensorHeight ?? 24;
    this.near = opts.near ?? 0.1;
    if (!(this.focalLength > 0) || !(this.sensorWidth > 0) || !(this.sensorHeight > 0) || !(this.near > 0)) {
      throw new Error(`Perspective: focalLength, sensorWidth, sensorHeight and near must be positive, got ${opts.focalLength}, ${opts.sensorWidth}, ${opts.sensorHeight}, ${opts.near}`);
    }
    const worldUp = opts.up === "y" ? new Vec3(0, 1, 0) : new Vec3(0, 0, 1);
    const to = opts.target.sub(opts.eye);
    const rise = to.dot(worldUp), flat = to.sub(worldUp.mul(rise));
    if (flat.len() < 1e-9) throw new Error("Perspective: the target must not be straight above or below the eye");
    const level = flat.normalize();
    this.pitch = Math.atan2(rise, flat.len());
    const shifted = opts.verticals === "shift";
    this.forward = shifted ? level : to.normalize();
    this.right = level.cross(worldUp).normalize();
    this.upward = this.right.cross(this.forward).normalize();
    this.shift = shifted ? this.focalLength * Math.tan(this.pitch) : 0;
    this.light = worldUp.mul(1.4).sub(this.right.mul(0.7)).sub(this.forward.mul(0.5)).normalize();
  }

  /** The horizontal angle of view, in degrees. */
  get angleOfView(): number {
    return Photo.angleOfView(this.focalLength, this.sensorWidth);
  }

  /** A model point as the camera has it: x to the right, y up, z the distance along the view. */
  toCamera(p: Vec3): Vec3 {
    const v = p.sub(this.eye);
    return new Vec3(v.dot(this.right), v.dot(this.upward), v.dot(this.forward));
  }

  /** A model point on the sensor, in mm (y up); null when it is not in front of the camera. */
  project(p: Vec3): Vec2 | null {
    const c = this.toCamera(p);
    return c.z < this.near ? null : this.onSensor(c);
  }

  /** How far a point is from the camera, along its view: larger is farther. */
  depth(p: Vec3): number {
    return p.sub(this.eye).dot(this.forward);
  }

  /** How many mm on the sensor one unit of the model takes at this depth: the size of things there. */
  scaleAt(depth: number): number {
    return this.focalLength / depth;
  }

  /** Whether a face with this outward normal, through this point, is turned towards the camera. */
  facing(normal: Vec3, point: Vec3): boolean {
    return normal.dot(this.eye.sub(point)) > 0;
  }

  /** 0 to 1: how much a face with this normal turns to the light (0 when it turns away). */
  shade(normal: Vec3): number {
    return Math.max(0, normal.normalize().dot(this.light));
  }

  /**
   * Polygons in painter's order (far first), each projected, with its depth, normal and light.
   * A list is sorted by mean depth, which is right for separate convex faces; a `DepthOrder`
   * gives the exact order for faces that overlap (a roof over a wall), in pieces where it had
   * to cut them. `cull` (default true) leaves out the faces turned away; what reaches behind
   * the camera is cut off just in front of the lens.
   */
  polygons<T = undefined>(list: readonly { points: readonly Vec3[]; normal?: Vec3; data?: T }[] | DepthOrder<T>, opts: { cull?: boolean } = {}): PerspectivePolygon<T>[] {
    const cull = opts.cull ?? true;
    const exact = list instanceof DepthOrder;
    const items: { points: readonly Vec3[]; normal: Vec3; data: T; edges?: boolean[] }[] = exact
      ? list.from(this.eye)
      : list.filter((it) => it.points.length >= 3).map((it) => ({ points: it.points, normal: (it.normal ?? Polygon2D.normal3D(it.points as Vec3[])).normalize(), data: it.data as T }));
    const out: PerspectivePolygon<T>[] = [];
    for (const it of items) {
      if (cull && !this.facing(it.normal, it.points[0])) continue;
      const cam = it.points.map((p) => this.toCamera(p));
      const cut = this.clipNear(cam, it.edges ?? cam.map(() => true));
      if (cut.points.length < 3) continue;
      let depth = 0;
      for (const c of cut.points) depth += c.z;
      out.push({ points: cut.points.map((c) => this.onSensor(c)), depth: depth / cut.points.length, normal: it.normal, light: this.shade(it.normal), data: it.data, edges: cut.edges });
    }
    return exact ? out : out.sort((a, b) => b.depth - a.depth);
  }

  /**
   * The view that fits the sensor into a `width × height` area with `margin` around it:
   * `{ scale, x, y }`, a point (u, v) of the sensor drawn at (`x + u * scale`, `y - v * scale`).
   * `scale` is pixels per mm of sensor.
   */
  fit(width: number, height: number, margin = 0): { scale: number; x: number; y: number } {
    const scale = Math.max(1e-9, Math.min((width - 2 * margin) / this.sensorWidth, (height - 2 * margin) / this.sensorHeight));
    return { scale, x: width / 2, y: height / 2 };
  }

  private onSensor(c: Vec3): Vec2 {
    return new Vec2((this.focalLength * c.x) / c.z, (this.focalLength * c.y) / c.z - this.shift);
  }

  /** Cut a polygon (in camera coordinates) at the plane just in front of the lens, keeping track of which edges are its own. */
  private clipNear(cam: Vec3[], edges: boolean[]): { points: Vec3[]; edges: boolean[] } {
    const zn = this.near;
    if (cam.every((c) => c.z >= zn)) return { points: cam, edges };
    const points: Vec3[] = [], flags: boolean[] = [];
    for (let i = 0; i < cam.length; i++) {
      const p = cam[i], q = cam[(i + 1) % cam.length];
      const pin = p.z >= zn, qin = q.z >= zn;
      if (pin) { points.push(p); flags.push(edges[i]); }
      if (pin !== qin) {
        points.push(p.lerp(q, (zn - p.z) / (q.z - p.z)));
        flags.push(pin ? false : edges[i]);                  // along the cut, or the rest of the edge
      }
    }
    return { points, edges: flags };
  }
}

/**
 * The arithmetic of a photograph. Focal lengths, sensor sizes and blur are in mm, distances
 * in metres, angles in degrees; the aperture is the f-number (8 for f/8), time is in seconds.
 */
export const Photo = {
  /** The angle of view across a sensor (default 36 mm wide), in degrees: 54° for 35 mm, 12° for 170 mm. */
  angleOfView(focalLength: number, sensor = 36): number {
    return (2 * Math.atan(sensor / 2 / focalLength) * 180) / Math.PI;
  },

  /**
   * The hyperfocal distance in metres: focused there, everything from half that distance to
   * the horizon is sharp. `coc` is the largest blur that still counts as sharp, in mm on the
   * sensor (default 0.03, the usual value for a 36 mm sensor).
   */
  hyperfocal(focalLength: number, aperture: number, coc = 0.03): number {
    return ((focalLength * focalLength) / (aperture * coc) + focalLength) / 1000;
  },

  /** The nearest and the farthest distance that are sharp when the lens is focused at `focus` (metres); `far` is Infinity from the hyperfocal distance on. */
  depthOfField(focalLength: number, aperture: number, focus: number, coc = 0.03): { near: number; far: number } {
    const H = Photo.hyperfocal(focalLength, aperture, coc) * 1000, f = focalLength, s = focus * 1000;
    return { near: (s * (H - f)) / (H + s - 2 * f) / 1000, far: s < H ? (s * (H - f)) / (H - s) / 1000 : Infinity };
  },

  /** The diameter of the blur, in mm on the sensor, of a point at `distance` when the lens is focused at `focus` (metres): 0 in the plane of focus. */
  blur(focalLength: number, aperture: number, focus: number, distance: number): number {
    const f = focalLength, s = focus * 1000, z = Math.max(1e-6, distance) * 1000;
    return ((f * f) / (aperture * (s - f))) * (Math.abs(z - s) / z);
  },

  /** The exposure value of an aperture and a shutter time at ISO 100: log2(N² / t). One more is half the light; 15 suits a sunny day, 8 a lit street at night. */
  exposureValue(aperture: number, time: number): number {
    return Math.log2((aperture * aperture) / time);
  },

  /**
   * The sensitivity (ISO) this aperture and shutter time need for a scene of brightness
   * `sceneEV` (the exposure value that suits it at ISO 100). Below 100 there is too much
   * light for the setting: the difference, `log2(100 / iso)` stops, is what a grey filter
   * has to take away.
   */
  iso(aperture: number, time: number, sceneEV: number): number {
    return 100 * Math.pow(2, Photo.exposureValue(aperture, time) - sceneEV);
  },
};
