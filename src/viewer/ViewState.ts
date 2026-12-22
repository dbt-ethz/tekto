/**
 * What a view shows, as plain data: where the camera stands and how the model is drawn.
 * `renderer.viewState()` reads it and `renderer.setViewState(state)` puts it back, so a view
 * can be kept with a document, sent to someone else's window, or handed to an agent. JSON all
 * the way down: no three.js, no DOM.
 */
import type { LightingMode, RenderMode, SectionRequest } from "../scene/Scene";
import type { SunPreset, SunSite } from "../environment/sunSite";
import type { SkyName } from "../environment/skies";

/**
 * Where a camera stands (`renderer.cameraState()`, `renderer.setCameraState(state)`).
 * `height` is how much of the world the view shows at its target, top to bottom, in model
 * units: in an orthographic view it is the zoom, and what a plan needs to come back at the
 * same size; in perspective it follows from the distance and the lens.
 */
export type CameraState = {
  projection: "perspective" | "orthographic";
  /** The eye, [x, y, z]. */
  position: number[];
  /** The point the camera looks at and orbits, [x, y, z]. */
  target: number[];
  /** The up direction, [x, y, z]. */
  up: number[];
  /** The perspective lens: vertical field of view in degrees. */
  fov: number;
  /** The world height the view shows at the target (see above). */
  height: number;
  /** Standing inside, after `walkTo`: the next named view or fit gives the outside lens back. */
  inside: boolean;
};

/**
 * A whole view (`renderer.viewState()`, `renderer.setViewState(state)`): the camera, and how
 * the model is drawn and lit. A sky of your own (an image or an .hdr) is named "custom" and
 * cannot be put back from data: `setViewState` leaves the sky that is up alone for it.
 */
export type ViewState = {
  camera: CameraState;
  renderMode: RenderMode;
  lighting: LightingMode;
  /** The sun: one of the named suns, a date and a place, or a plain direction towards it. */
  sun: { preset: SunPreset } | { site: SunSite } | { direction: number[] };
  /** Light that follows the sun's height (Studio lighting). */
  daylight: boolean;
  sky: { name: SkyName | "custom"; intensity: number; background: boolean } | null;
  ambientOcclusion: boolean;
  section: SectionRequest | null;
  /** Grid, axes, wireframe, labels and the app's own overlays, by name. */
  overlays: Record<string, boolean>;
};
