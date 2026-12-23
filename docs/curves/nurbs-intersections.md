# NURBS intersections and trims

<Live page="nurbs-intersect" label="NURBS Intersections" alt="A roof shell with a round hole where a pipe goes through it, level curves, and a cable that crosses it" />

`NurbsIntersect` finds where curves, surfaces and planes meet. `TrimmedSurface` keeps part of a surface, with holes, and meshes it. `closestPoint`, `derivatives` and `curvature` are methods of `NurbsCurve` and `NurbsSurface`.

```ts
import { NurbsCurve, NurbsIntersect, NurbsSurface, Plane, TrimmedSurface, Vec3, clampedUniformKnots } from "tekto/core";

// A shell of 4 × 4 control points, and a pipe standing in it
const knots = clampedUniformKnots(4, 3);
const roof = new NurbsSurface(
  [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => new Vec3(i * 2, j * 2, i % 3 && j % 3 ? 3 : 0))), 3, 3, knots, knots);
const pipe = NurbsSurface.revolve(
  new NurbsCurve([new Vec3(3.5, 3, -1), new Vec3(3.5, 3, 4)], 1, [0, 0, 1, 1]), new Vec3(3, 3, 0), new Vec3(0, 0, 1));

// Where they meet: polylines, with the parameters of every point on both surfaces
const { curves } = NurbsIntersect.surfaceSurface(roof, pipe);

// That loop, in the roof's parameters, is the hole
const withHole = new TrimmedSurface(roof, { holes: [curves[0].uvA] });
const mesh = withHole.toMesh(48, 48);

// Level curves, a beam through the roof, the nearest point
const level = NurbsIntersect.surfacePlane(roof, Plane.fromPointNormal(new Vec3(0, 0, 1), new Vec3(0, 0, 1))).curves;
const beam = new NurbsCurve([new Vec3(0, 1, 1), new Vec3(6, 2, 1)], 1, [0, 0, 1, 1]);
const hits = NurbsIntersect.curveSurface(beam, roof);           // [{ t, u, v, point, contact }]
const { u, v, distance } = roof.closestPoint(new Vec3(1, 1, 4));
const bend = roof.curvature(u, v);                              // kMax, kMin, their directions, normal
console.log(mesh.faceCount, level.length, hits.length, distance, bend?.gaussCurvature);
```

| Question | Call | Answer |
|---|---|---|
| curve and plane | `NurbsIntersect.curvePlane(curve, plane)` | `[{ t, point, contact }]` |
| two curves | `NurbsIntersect.curveCurve(a, b, tolerance?)` | `[{ tA, tB, point, contact }]` |
| curve and surface | `NurbsIntersect.curveSurface(curve, surface, tolerance?)` | `[{ t, u, v, point, contact }]` |
| surface and plane | `NurbsIntersect.surfacePlane(surface, plane, { chord })` | `{ curves: [{ points, uv, closed }], touching }` |
| two surfaces | `NurbsIntersect.surfaceSurface(a, b, { chord })` | `{ curves: [{ points, uvA, uvB, closed }], touching }` |
| nearest point | `curve.closestPoint(p)`, `surface.closestPoint(p)` | parameters, `point`, `distance` |
| exact derivatives | `curve.derivatives(t)`, `surface.derivatives(u, v)` | point, first and second derivatives |
| curvature | `curve.curvature(t)`, `surface.curvature(u, v)` | 1 / radius; principal, mean and Gaussian |

## What to know

- **Parameters run from 0 to 1**, as `getPoint` takes them.
- **`contact`** says how a curve meets the other shape: `"crossing"`, `"touching"`, or `"overlap"` where it lies in it for a stretch, given as the two ends.
- **Points are exact, polylines are not.** Every point of an intersection curve lies on both surfaces; between the points the polyline may stray by `chord`, by default a thousandth of the smaller surface.
- **Curves end at the edges of a surface**, and the seam of a revolved one is an edge: a level cut of a vase runs from u = 0 to 1 and is `closed` in space, but it is no loop in (u, v).
- **A trim is a loop in (u, v)**, within the surface's 0 to 1. One that crosses a seam does not close there: turn the surface so that the seam is elsewhere. Loops may be wound either way; loops that cross are an error.
- **Weights have to be positive.** The search relies on control points that enclose the shape, which is also why it does not miss small pieces.

## Where it is weak

- **Surfaces that only touch.** `touching` gives one point for each place, even where the contact is a whole line, and it is good to a few digits, not to all of them.
- **Surfaces that lie on each other** over an area have no curve in common: the call throws and says where.
- **Branches that nearly cross.** Two that come closer than a ten-thousandth of the surface's size are taken to cross.
- **A corner cut off by less than `chord`** can be missed: where a curve leaves the surface and comes back between two of its points, it is given as one curve. Pass a smaller `chord`.

::: tip Playground
[NURBS Intersections](https://github.com/dbt-ethz/tekto/blob/main/playground/pages/nurbs-intersect.ts): `?page=nurbs-intersect`. Drag the pipe through the roof.
:::
