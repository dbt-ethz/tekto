# Perspective

<Live page="perspective" label="Perspective" />

`Perspective` is a camera with a lens for a 2D canvas, the counterpart of [`Axonometric`](./axonometric): it stands at `eye`, looks at `target`, and projects the model onto a sensor. The app draws the polygons it gets back, in any style. With it come `Photo`, the arithmetic of a photograph, and `DepthOrder`, an exact far-to-near order for faces that overlap. All are in `tekto/core` and `tekto/2d`: no three.js, no DOM.

```ts
import { Perspective, Photo, DepthOrder, Vec3 } from "tekto/core";

const cam = new Perspective({ eye: new Vec3(12, -18, 1.6), target: new Vec3(0, 0, 4), focalLength: 28 });
const wall = [new Vec3(-5, 0, 0), new Vec3(5, 0, 0), new Vec3(5, 0, 6), new Vec3(-5, 0, 6)];
const faces = cam.polygons([{ points: wall, data: "wall" }]);     // far first, culled, each with its light
const view = cam.fit(600, 400);                                    // the sensor in a 600 × 400 area
// a point (u, v) of the sensor is drawn at (view.x + u * view.scale, view.y - v * view.scale)

const sharp = Photo.depthOfField(28, 8, 18);                      // 28 mm at f/8, focused at 18 m
console.log(faces.length, cam.angleOfView.toFixed(0), sharp.near.toFixed(1), sharp.far);
```

## What to know

- A projected point is in **mm on the sensor**, y up, the origin in the middle (36 × 24 mm unless `sensorWidth` / `sensorHeight` say otherwise). `fit(w, h, margin)` returns the `{ scale, x, y }` of `fitSheet` and of a 2D sketch's drag handles; `scale` is pixels per mm.
- `focalLength` (mm, default 35) sets the angle of view (`cam.angleOfView`, in degrees). `cam.scaleAt(depth)` is how many mm on the sensor one unit of the model takes at that distance: the width of a line, the radius of a leaf.
- `verticals: "tilt"` (default) turns the camera up or down at the target, and vertical edges converge. `"shift"` keeps the camera level and shifts the lens instead (`cam.shift`, mm), and they stay parallel: the view camera of architectural photography. The target is in the middle of the picture either way.
- `polygons(list)` takes `{ points, normal?, data? }` (corners counter-clockwise seen from outside) and returns `{ points, depth, normal, light, data, edges }`, far first, without the faces turned away (`cull: false` keeps them). A face that reaches behind the camera is cut off just in front of the lens (`near`, default 0.1).
- `project(p)` is null for a point that is not in front of the camera; `depth(p)` is its distance along the view.
- `cam.light` is where the light comes from, as in `Axonometric`; set it to a sun direction (`SunPosition`) for a view at a time of day.
- `up: "y"` for three.js-style geometry and `MeshFactory`; the default `"z"` is tekto's buildings.

## DepthOrder

Sorting faces by their mean depth is right for separate convex faces. Where a large face and a small one overlap (a roof over a wall, a window in front of it) the order flips as the view turns, and the roof comes and goes. `DepthOrder` puts the faces in an order that is right from everywhere, by cutting a face where the plane of another passes through it (a `BspTree`).

```ts
import { DepthOrder, Perspective, Axonometric, Vec3 } from "tekto/core";

const P = (x: number, y: number, z: number) => new Vec3(x, y, z);
const faces = [
  { data: "wall", points: [P(0, 0, 0), P(4, 0, 0), P(4, 0, 3), P(0, 0, 3)] },
  { data: "floor", points: [P(0, -2, 1), P(4, -2, 1), P(4, 2, 1), P(0, 2, 1)] },      // passes through the wall
];
const order = new DepthOrder(faces);                               // once per model
const cam = new Perspective({ eye: P(2, -10, 5), target: P(2, 0, 1) });
const seen = cam.polygons(order, { cull: false });                 // exact, for this viewpoint
const axo = new Axonometric().polygons(order, { cull: false });    // and for a parallel view
console.log(order.count, seen.map((f) => f.data).join(" "), axo.length);
```

- Build it **once** for a model and ask per view: `order.from(eye)` for a perspective, `order.along(forward)` for a parallel view. `Perspective.polygons` and `Axonometric.polygons` take it in place of the list.
- The faces must be planar and **convex**; cut others into triangles first.
- A face that was cut comes back in pieces that share its `data` and `normal`. Each piece has `edges`: true for an edge of the face, false along a cut. Fill every piece (and stroke it in its own colour, to close the hairline between pieces), then outline only the edges that are true.
- For shapes that do not overlap each other (a house here, a tree there), one `DepthOrder` per object and the objects sorted by distance is enough, and keeps the cuts few.

## Photo

Focal lengths, sensor sizes and blur are in mm, distances in metres, the aperture is the f-number, time is in seconds.

| | |
|---|---|
| `Photo.angleOfView(focalLength, sensor = 36)` | degrees across the sensor |
| `Photo.hyperfocal(focalLength, aperture, coc = 0.03)` | focused there, everything from half that distance on is sharp |
| `Photo.depthOfField(focalLength, aperture, focus)` | `{ near, far }`; `far` is `Infinity` from the hyperfocal distance on |
| `Photo.blur(focalLength, aperture, focus, distance)` | the diameter of the blur of a point there, mm on the sensor |
| `Photo.exposureValue(aperture, time)` | log2(N² / t): 15 suits a sunny day, 8 a lit street at night |
| `Photo.iso(aperture, time, sceneEV)` | the sensitivity the setting needs; below 100, a grey filter of `log2(100 / iso)` stops |

To draw what is out of focus, blur each object by `Photo.blur(…) * view.scale / 2` pixels (a canvas `filter: blur()`), far ones first.

## LSystem

The tree on the playground page is an L-system: a string rewritten by rules, read by a turtle in three dimensions.

```ts
import { LSystem, createRandom, Vec3 } from "tekto/core";

const s = LSystem.rewrite("FA", { A: "F[A]/[&A]/[&A]" }, 5).pop()!;   // every bud A: a piece of branch and three buds
const rnd = createRandom(4);
const tree = LSystem.turtle(s, {
  angle: 42, roll: 137.5, length: 1.7, lengthScale: 0.8, width: 0.24, widthScale: 0.64,
  tropism: new Vec3(0, 0, 0.14), angleJitter: 0.3, lengthJitter: 0.18, random: () => rnd.random(),
});
console.log(tree.segments.length, tree.marks.length);                 // branches { a, b, width, depth }, and where each A is left
```

- `rewrite(axiom, rules, n)` returns every generation, `result[n]` the last.
- The turtle reads `F G` (forward, drawing), `f` (forward), `+ −` (turn about up), `& ^` (pitch), `\ /` (roll), `|` (turn around) and `[ ]` (remember, return). Any other symbol is reported as a mark where the turtle stands: a bud, a leaf.
- With `+` and `−` alone and a `heading` in the plane, it draws the classic 2D figures.
- `lengthScale` and `widthScale` apply at every `[`: a branch is shorter and thinner than its parent. `tropism` bends every step towards a vector; `angleJitter`, `lengthJitter`, `wobble` and `skip` vary the plant, the same way every time with a seeded `random`.
- The result is plain geometry. For a 3D model, sweep each segment into a pipe (`MeshFactory`), or draw it as a line of its width as the playground does.

::: tip Playground
[Perspective](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/perspective.ts): `?page=perspective`, a house and a tree through a lens; switch the exact order off to see the roof go wrong.
:::
