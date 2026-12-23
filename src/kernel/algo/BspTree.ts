/**
 * BSP (Binary Space Partition) Tree.
 *
 * Supports:
 *  - BSP construction from convex polygons
 *  - CSG operations: union, subtract, intersect; a polygon the other solid does not touch comes
 *    back uncut, and `toMesh` closes the T-junctions along the cuts
 *  - Point classification: inside / outside / on
 *  - Front-to-back / back-to-front traversal for painter's algorithm
 *  - Mesh I/O: fromMesh / toMesh
 *  - `DepthOrder`: the polygons of a drawing in an exact far-to-near order, from any viewpoint
 */

import { Vec3 } from "../math/vectors";
import { Plane } from "../geometry/Plane";
import { Polygon2D } from "../geometry/Polygon2D";

// ── Public types ─────────────────────────────────────────────────────────────

/** A convex polygon with its supporting plane, as stored, split and clipped by `BspTree`. */
export interface BspPolygon {
  vertices: Vec3[];
  plane: Plane;
  /** Optional user data carried through splits (e.g. material, layer). */
  shared?: unknown;
}

/** BSP tree node. null children represent empty half-spaces. */
export interface BspNode {
  plane: Plane;
  front: BspNode | null;
  back: BspNode | null;
  coplanarFront: BspPolygon[];
  coplanarBack: BspPolygon[];
}

// ── Constants ────────────────────────────────────────────────────────────────

/** How near a plane a point counts as on it. Larger than HMath.EPSILON to tolerate
 *  floating-point drift through recursive splits. */
const EPS = 1e-5;

/** The same for a solid: a millionth of its largest coordinate (a mesh's arrays are 32-bit), `EPS` from 10 m up. */
function toleranceOf(polygons: BspPolygon[]): number {
  let far = 0;
  for (const p of polygons) for (const v of p.vertices) far = Math.max(far, Math.abs(v.x), Math.abs(v.y), Math.abs(v.z));
  return Math.min(EPS, (far || 1) * 1e-6);
}

// ── Polygon helpers ──────────────────────────────────────────────────────────

/** Create a BspPolygon from vertices, computing the plane automatically. */
export function polygonFromVertices(vertices: Vec3[], shared?: unknown): BspPolygon {
  const plane = Plane.fromThreePoints(vertices[0], vertices[1], vertices[2]);
  return { vertices, plane, shared };
}

/** Flip a polygon (reverse winding + negate plane). */
function flipPolygon(p: BspPolygon): BspPolygon {
  return { vertices: [...p.vertices].reverse(), plane: p.plane.flipped(), shared: p.shared };
}

// ── Split polygon by plane ───────────────────────────────────────────────────

const enum Side { COPLANAR = 0, FRONT = 1, BACK = 2, SPANNING = 3 }

/**
 * Split a polygon by a plane. Pushes results into the four output arrays:
 *   coplanarFront, coplanarBack, front, back.
 */
function splitPolygon(
  polygon: BspPolygon,
  plane: Plane,
  coplanarFront: BspPolygon[],
  coplanarBack: BspPolygon[],
  front: BspPolygon[],
  back: BspPolygon[],
  eps: number,
): void {
  const verts = polygon.vertices;
  const n = verts.length;
  const dists: number[] = new Array(n);
  const sides: number[] = new Array(n);
  let type = Side.COPLANAR;

  for (let i = 0; i < n; i++) {
    const d = plane.distToPoint(verts[i]);
    dists[i] = d;
    const s = d > eps ? Side.FRONT : d < -eps ? Side.BACK : Side.COPLANAR;
    sides[i] = s;
    type |= s;
  }

  switch (type) {
    case Side.COPLANAR:
      // Same-facing or opposite-facing?
      if (plane.normal.dot(polygon.plane.normal) > 0) coplanarFront.push(polygon);
      else coplanarBack.push(polygon);
      break;

    case Side.FRONT:
      front.push(polygon);
      break;

    case Side.BACK:
      back.push(polygon);
      break;

    case Side.SPANNING: {
      const f: Vec3[] = [];
      const b: Vec3[] = [];

      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const si = sides[i], sj = sides[j];
        const vi = verts[i], vj = verts[j];

        if (si !== Side.BACK) f.push(vi);
        if (si !== Side.FRONT) b.push(vi);

        if ((si | sj) === Side.SPANNING) {
          // Edge crosses the plane — interpolate
          const t = dists[i] / (dists[i] - dists[j]);
          const v = vi.lerp(vj, t);
          f.push(v);
          b.push(v);
        }
      }

      if (f.length >= 3) front.push({ vertices: f, plane: polygon.plane, shared: polygon.shared });
      if (b.length >= 3) back.push({ vertices: b, plane: polygon.plane, shared: polygon.shared });
      break;
    }
  }
}

// ── Node operations ──────────────────────────────────────────────────────────

/** Above this many polygons a node may be divided by a plane that is not one of the polygons'. */
const BALANCE_ABOVE = 24;

/**
 * Build a BSP tree from a list of polygons (a stack, not recursion: a tree can be as deep as the
 * list is long). With `balanced`, large nodes are halved by a plane across an axis. The planes of
 * a convex solid's own faces never divide it, every other face is behind them, so a sphere would
 * otherwise be one long chain: quadratic time, and a depth that overflowed the stack at 9,000
 * triangles. Such a plane holds no polygons and both its sides do, so every leaf still lies
 * against a face, which is what says whether the leaf is inside.
 */
function buildNode(polygons: BspPolygon[], balanced: boolean, eps = EPS): BspNode | null {
  let root: BspNode | null = null;
  const stack: { polygons: BspPolygon[]; attach: (n: BspNode) => void }[] = [];
  if (polygons.length) stack.push({ polygons, attach: (n) => { root = n; } });
  while (stack.length) {
    const { polygons: list, attach } = stack.pop()!;
    const halved = balanced && list.length > BALANCE_ABOVE ? halve(list, eps) : null;
    let node: BspNode, front: BspPolygon[], back: BspPolygon[];
    if (halved) {
      node = { plane: halved.plane, front: null, back: null, coplanarFront: [], coplanarBack: [] };
      ({ front, back } = halved);
    } else {
      node = { plane: list[0].plane, front: null, back: null, coplanarFront: [], coplanarBack: [] };
      front = []; back = [];
      for (const p of list) splitPolygon(p, node.plane, node.coplanarFront, node.coplanarBack, front, back, eps);
    }
    attach(node);
    if (front.length) stack.push({ polygons: front, attach: (n) => { node.front = n; } });
    if (back.length) stack.push({ polygons: back, attach: (n) => { node.back = n; } });
  }
  return root;
}

/** Divide polygons at the median of their centres across their longest extent; null where that would not get anywhere. */
function halve(list: BspPolygon[], eps: number): { plane: Plane; front: BspPolygon[]; back: BspPolygon[] } | null {
  const centres = list.map((p) => {
    let x = 0, y = 0, z = 0;
    for (const v of p.vertices) { x += v.x; y += v.y; z += v.z; }
    const n = p.vertices.length;
    return [x / n, y / n, z / n];
  });
  const extent = [0, 1, 2].map((k) => {
    let lo = Infinity, hi = -Infinity;
    for (const c of centres) { lo = Math.min(lo, c[k]); hi = Math.max(hi, c[k]); }
    return hi - lo;
  });
  const axis = extent.indexOf(Math.max(...extent));
  const at = centres.map((c) => c[axis]).sort((a, b) => a - b)[list.length >> 1];
  const plane = new Plane(new Vec3(+(axis === 0), +(axis === 1), +(axis === 2)), -at);
  const front: BspPolygon[] = [], back: BspPolygon[] = [], on: BspPolygon[] = [];
  for (const p of list) splitPolygon(p, plane, on, on, front, back, eps);
  if (on.length || Math.max(front.length, back.length) > list.length * 0.8) return null;
  return { plane, front, back };
}

/** Visit every node of a tree, a parent before its children. */
function eachNode(root: BspNode | null, visit: (node: BspNode) => void): void {
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    if (node.back) stack.push(node.back);
    if (node.front) stack.push(node.front);
    visit(node);
  }
}

/** Collect all polygons from a BSP tree. */
function allPolygons(root: BspNode | null): BspPolygon[] {
  const out: BspPolygon[] = [];
  eachNode(root, (node) => {
    for (const p of node.coplanarFront) out.push(p);
    for (const p of node.coplanarBack) out.push(p);
  });
  return out;
}

/** Deep clone a BSP node tree. */
function cloneNode(root: BspNode | null): BspNode | null {
  const copies = new Map<BspNode, BspNode>();
  eachNode(root, (n) => copies.set(n, { ...n, coplanarFront: [...n.coplanarFront], coplanarBack: [...n.coplanarBack] }));
  for (const c of copies.values()) {
    if (c.front) c.front = copies.get(c.front)!;
    if (c.back) c.back = copies.get(c.back)!;
  }
  return root && copies.get(root)!;
}

/** Flip inside/outside for all polygons in the tree. */
function invertNode(root: BspNode | null): void {
  eachNode(root, (node) => {
    const { front, coplanarFront } = node;
    node.plane = node.plane.flipped();
    node.coplanarFront = node.coplanarBack.map(flipPolygon);
    node.coplanarBack = coplanarFront.map(flipPolygon);
    node.front = node.back;
    node.back = front;
  });
}

/**
 * Collects in `out` the parts of a polygon that lie inside (`keep: "inside"`) or outside a solid.
 * Where the polygon lies in the solid's own surface, the space just off its `side` decides.
 * Returns true when all of it is kept: then `out` gets the polygon itself, not the pieces the
 * tree's planes would cut it into, so the cuts a result shows are the ones it needs.
 */
function clip(node: BspNode | null, polygon: BspPolygon, side: "front" | "back", keep: "inside" | "outside", out: BspPolygon[], eps: number): boolean {
  if (!node) return keep === "outside" && (out.push(polygon), true);   // no solid at all
  const coF: BspPolygon[] = [], coB: BspPolygon[] = [], front: BspPolygon[] = [], back: BspPolygon[] = [];
  splitPolygon(polygon, node.plane, coF, coB, front, back, eps);
  // In the plane: facing as it does, its front is the plane's front; facing against it, the back.
  if (coF.length) (side === "front" ? front : back).push(polygon);
  if (coB.length) (side === "front" ? back : front).push(polygon);

  const mark = out.length;
  let whole = true;
  if (front.length) {
    if (node.front) whole = clip(node.front, front[0], side, keep, out, eps) && whole;
    else if (keep === "outside") out.push(front[0]);
    else whole = false;
  }
  if (back.length) {
    if (node.back) whole = clip(node.back, back[0], side, keep, out, eps) && whole;
    else if (keep === "inside") out.push(back[0]);
    else whole = false;
  }
  if (!whole) return false;
  out.length = mark;
  out.push(polygon);
  return true;
}

/** `clip` for a list. */
function clipAll(polygons: BspPolygon[], tree: BspTree, side: "front" | "back", keep: "inside" | "outside"): BspPolygon[] {
  const out: BspPolygon[] = [];
  const eps = Math.max(toleranceOf(polygons), toleranceOf(tree.toPolygons()));
  for (const p of polygons) clip(tree.root, p, side, keep, out, eps);
  return out;
}

// ── Point classification ─────────────────────────────────────────────────────

/** Where a point lies relative to a `BspTree` solid; `"on"` means on one of its boundary polygons. */
export type PointClassification = "inside" | "outside" | "on";

function classifyPointNode(node: BspNode | null, point: Vec3): PointClassification {
  let inside = false;                                     // the side of the last plane: the leaf's answer
  while (node) {
    const d = node.plane.distToPoint(point);
    if (d > EPS) { inside = false; node = node.front; continue; }
    if (d < -EPS) { inside = true; node = node.back; continue; }
    // On the plane: on the surface if within one of its polygons
    for (const poly of node.coplanarFront) if (pointInConvexPolygon(point, poly)) return "on";
    for (const poly of node.coplanarBack) if (pointInConvexPolygon(point, poly)) return "on";
    // Else either side may know
    const front = classifyPointNode(node.front, point);
    if (front !== "outside") return front;
    inside = false;                                       // as before: no back child says nothing here
    node = node.back;
  }
  return inside ? "inside" : "outside";
}

/** Test if a point lies inside a convex polygon (assumed coplanar). */
function pointInConvexPolygon(point: Vec3, poly: BspPolygon): boolean {
  const verts = poly.vertices;
  const n = verts.length;
  const normal = poly.plane.normal;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const edge = verts[j].sub(verts[i]);
    const toPoint = point.sub(verts[i]);
    if (edge.cross(toPoint).dot(normal) < -EPS) return false;
  }
  return true;
}

// ── Traversal ────────────────────────────────────────────────────────────────

type TraversalCallback = (polygons: BspPolygon[]) => void;

/** Walks the tree by the side of each plane the viewer is on (`inFront`): that side first (`near`), or last. */
function traverse(root: BspNode | null, inFront: (plane: Plane) => boolean, near: boolean, visit: TraversalCallback): void {
  const stack: { node: BspNode; own: boolean }[] = root ? [{ node: root, own: false }] : [];
  while (stack.length) {
    const { node, own } = stack.pop()!;
    const frontFirst = inFront(node.plane) === near;
    if (own) {
      const [a, b] = frontFirst ? [node.coplanarFront, node.coplanarBack] : [node.coplanarBack, node.coplanarFront];
      if (a.length) visit(a);
      if (b.length) visit(b);
      continue;
    }
    const [first, last] = frontFirst ? [node.front, node.back] : [node.back, node.front];
    if (last) stack.push({ node: last, own: false });
    stack.push({ node, own: true });
    if (first) stack.push({ node: first, own: false });
  }
}

// ── Mesh I/O ─────────────────────────────────────────────────────────────────

/** How far apart two points may be and still be one vertex: 10 µm in a model in metres, less in one under a metre across, more beyond 10 m from the origin (the arrays are 32-bit). */
function weldTolerance(polys: BspPolygon[]): number {
  let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const p of polys) for (const v of p.vertices) {
    lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y), Math.min(lo[2], v.z)];
    hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y), Math.max(hi[2], v.z)];
  }
  const size = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
  const far = Math.max(...lo.map(Math.abs), ...hi.map(Math.abs));
  return Math.max(1e-5 * Math.min(1, size || 1), far * 1e-6);
}

/** Gives points within `tol` of each other one index; `points` keeps the first of each. */
class Welder {
  readonly points: Vec3[] = [];
  private cells = new Map<string, number[]>();
  constructor(private tol: number) {}

  add(v: Vec3): number {
    const c = this.tol * 4, x = v.x / c, y = v.y / c, z = v.z / c;
    const [fx, fy, fz] = [Math.floor(x), Math.floor(y), Math.floor(z)];
    // The neighbouring cells only where the point is within the tolerance of them (a quarter cell).
    const near = (t: number, f: number) => t - f < 0.25 ? [f, f - 1] : t - f > 0.75 ? [f, f + 1] : [f];
    for (const i of near(x, fx)) for (const j of near(y, fy)) for (const k of near(z, fz)) {
      for (const n of this.cells.get(`${i}:${j}:${k}`) ?? []) if (this.points[n].distTo(v) <= this.tol) return n;
    }
    const key = `${fx}:${fy}:${fz}`, id = this.points.length;
    const cell = this.cells.get(key);
    if (cell) cell.push(id); else this.cells.set(key, [id]);
    this.points.push(v);
    return id;
  }
}

/**
 * Create BspPolygons from indexed triangle mesh data, facing outward. The winding of a closed,
 * consistently wound mesh says which way that is (all are flipped if its volume is negative).
 * Any other mesh has no inside to go by: there each triangle is turned away from the mesh's
 * centre, which is right for box-like shapes only.
 */
function polygonsFromMesh(positions: Float32Array, indices: Uint32Array): BspPolygon[] {
  const at = (i: number) => new Vec3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
  let tris: Vec3[][] = [];
  for (let i = 0; i + 2 < indices.length; i += 3) tris.push([at(indices[i]), at(indices[i + 1]), at(indices[i + 2])]);

  // Every edge walked once each way: closed, and wound one way.
  const welder = new Welder(weldTolerance(tris.map((vertices) => ({ vertices } as BspPolygon))));
  const directed = new Map<string, number>();
  let volume = 0;
  for (const [a, b, c] of tris) {
    const ids = [welder.add(a), welder.add(b), welder.add(c)];
    if (ids[0] === ids[1] || ids[1] === ids[2] || ids[2] === ids[0]) continue;
    for (let k = 0; k < 3; k++) {
      const e = `${ids[k]}>${ids[(k + 1) % 3]}`;
      directed.set(e, (directed.get(e) ?? 0) + 1);
    }
    volume += a.dot(b.cross(c));
  }
  let closed = directed.size > 0;
  for (const [e, n] of directed) {
    const [a, b] = e.split(">");
    if (directed.get(`${b}>${a}`) !== n) { closed = false; break; }
  }

  if (closed) {
    if (volume < 0) tris = tris.map(([a, b, c]) => [a, c, b]);
  } else {
    let centre = Vec3.zero();
    for (let i = 0; i < positions.length / 3; i++) centre = centre.add(at(i));
    centre = centre.mul(3 / positions.length);
    tris = tris.map(([a, b, c]) => {
      const outward = a.add(b).add(c).mul(1 / 3).sub(centre);
      return b.sub(a).cross(c.sub(a)).dot(outward) < 0 ? [a, c, b] : [a, b, c];
    });
  }
  // A triangle with no area has no plane.
  return tris.filter(([a, b, c]) => b.sub(a).cross(c.sub(a)).len() > 1e-14).map((t) => polygonFromVertices(t));
}

/** Triangulate convex polygons into typed arrays with shared vertices, closing the T-junctions between them. */
function polygonsToMesh(polys: BspPolygon[]): { positions: Float32Array; indices: Uint32Array } {
  const tol = weldTolerance(polys);
  const welder = new Welder(tol);
  const loops: number[][] = [];
  for (const p of polys) {
    const ids = p.vertices.map((v) => welder.add(v)).filter((id, i, all) => id !== all[(i + 1) % all.length]);
    // A sliver no wider than a vertex: its neighbours meet across it once they share their corners.
    if (ids.length >= 3 && width(ids, welder.points) > tol * 0.001) loops.push(ids);
  }
  closeTJunctions(loops, welder.points, tol);

  const positions = new Float32Array(welder.points.length * 3);
  welder.points.forEach((v, i) => positions.set([v.x, v.y, v.z], i * 3));
  const indices: number[] = [];
  for (const loop of loops) triangulateConvex(loop, welder.points, indices);
  return { positions, indices: new Uint32Array(indices) };
}

/**
 * Where one polygon's edge passes a corner of its neighbour, the two share no edge: a mesh with a
 * crack of no width. Puts such corners into the edge. The surface stays where it is.
 */
function closeTJunctions(loops: number[][], points: Vec3[], tol: number): void {
  // The nearest corners first: near the tip of a thin polygon, one may be within reach of two edges.
  for (const reach of [tol * 0.01, tol * 0.1, tol, tol * 2, tol * 2]) {
    const walked = new Map<string, number>();
    for (const loop of loops) loop.forEach((a, i) => {
      const e = `${a}>${loop[(i + 1) % loop.length]}`;
      walked.set(e, (walked.get(e) ?? 0) + 1);
    });
    const open = (a: number, b: number) => (walked.get(`${b}>${a}`) ?? 0) < walked.get(`${a}>${b}`)!
      || (walked.get(`${b}>${a}`) ?? 0) > walked.get(`${a}>${b}`)!;
    const corners = new Set<number>();
    for (const loop of loops) loop.forEach((a, i) => {
      const b = loop[(i + 1) % loop.length];
      if (open(a, b)) { corners.add(a); corners.add(b); }
    });
    if (!corners.size) return;
    // The corners in order along each axis: an edge looks only at those within its extent.
    const sorted = (["x", "y", "z"] as const).map((k) => ({ k, ids: [...corners].sort((a, b) => points[a][k] - points[b][k]) }));

    loops.forEach((loop, n) => {
      const out: number[] = [];
      loop.forEach((a, i) => {
        out.push(a);
        const b = loop[(i + 1) % loop.length];
        if (!open(a, b)) return;
        const p = points[a], d = points[b].sub(p), len = d.len();
        let best: { ids: number[]; from: number; to: number } | null = null;
        for (const { k, ids } of sorted) {
          const from = lowerBound(ids, (id) => points[id][k], Math.min(p[k], p[k] + d[k]) - tol);
          const to = lowerBound(ids, (id) => points[id][k], Math.max(p[k], p[k] + d[k]) + tol);
          if (!best || to - from < best.to - best.from) best = { ids, from, to };
        }
        const between: { id: number; t: number }[] = [];
        for (let j = best!.from; j < best!.to; j++) {
          const id = best!.ids[j];
          if (loop.includes(id) || out.includes(id)) continue;
          const t = points[id].sub(p).dot(d) / len;
          if (t > 0 && t < len && points[id].distTo(p.add(d.mul(t / len))) <= reach) between.push({ id, t });
        }
        between.sort((u, v) => u.t - v.t);
        for (const { id } of between) out.push(id);
      });
      if (out.length > loop.length) loops[n] = out;
    });
  }
}

/** The first index whose key is at least `value`. */
function lowerBound(ids: number[], key: (id: number) => number, value: number): number {
  let lo = 0, hi = ids.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (key(ids[mid]) < value) lo = mid + 1; else hi = mid; }
  return lo;
}

/** Cuts a convex loop, which may have corners along a straight side, into triangles; each as far from flat as it can be. */
function triangulateConvex(loop: number[], points: Vec3[], out: number[]): void {
  const ring = [...loop];
  // Twice the area over the square of the longest side: 0 when flat.
  const shape = (a: number, b: number, c: number) => {
    const p = points[a], q = points[b], r = points[c];
    const longest = Math.max(p.distTo(q), q.distTo(r), r.distTo(p));
    return q.sub(p).cross(r.sub(p)).len() / (longest * longest || 1);
  };
  while (ring.length > 3) {
    const n = ring.length;
    let best = 0, bestScore = -1;
    for (let i = 0; i < n; i++) {
      const a = ring[(i + n - 1) % n], b = ring[i], c = ring[(i + 1) % n];
      let score = shape(a, b, c);
      // The last four: both triangles count, or a good one leaves a flat one.
      if (n === 4) score = Math.min(score, shape(a, c, ring[(i + 2) % n]));
      else if (score > bestScore && width(ring.filter((_, j) => j !== i), points) < 1e-9) score = 0;
      if (score > bestScore) { best = i; bestScore = score; }
    }
    out.push(ring[(best + n - 1) % n], ring[best], ring[(best + 1) % n]);
    ring.splice(best, 1);
  }
  out.push(ring[0], ring[1], ring[2]);
}

/** How far a loop's corners lie from one line: 0 when it is flat. */
function width(ids: number[], points: Vec3[]): number {
  const o = points[ids[0]];
  let far = o, length = 0;
  for (const id of ids) { const d = points[id].distTo(o); if (d > length) { length = d; far = points[id]; } }
  const dir = far.sub(o);
  let w = 0;
  for (const id of ids) w = Math.max(w, dir.cross(points[id].sub(o)).len() / (length || 1));
  return w;
}

// ── Public API: BspTree class ────────────────────────────────────────────────

/**
 * A BSP tree of convex polygons, for CSG on closed solids: build with `fromPolygons`/`fromMesh`,
 * combine with `union`/`subtract`/`intersect` (new trees, inputs unchanged), read back with `toMesh()`
 * (indexed typed arrays, not a `Mesh`; `Mesh.fromArrays(positions, indices)` makes one). Also classifies points and walks polygons in depth order.
 *
 * Its limits: points a few micrometres apart (in a model in metres) count as one, so faces that
 * nearly coincide can leave a few open edges, more often far from the origin or above some
 * 20,000 triangles. Check a result that must be a solid with `mesh.validate({ solid: true })`.
 */
export class BspTree {
  /** The surface as it was given or as the last operation left it, not cut by the tree's planes. */
  private surface: BspPolygon[] | null = null;

  constructor(public root: BspNode | null) {}

  // ── Construction ──

  /** Build a BSP tree from polygons. */
  static fromPolygons(polys: BspPolygon[]): BspTree {
    const tree = new BspTree(buildNode(polys, true, toleranceOf(polys)));
    tree.surface = [...polys];
    return tree;
  }

  /** Build a BSP tree from an indexed triangle mesh: a closed one, wound one way (see `Mesh.validate`). */
  static fromMesh(positions: Float32Array, indices: Uint32Array): BspTree {
    return BspTree.fromPolygons(polygonsFromMesh(positions, indices));
  }

  // ── Queries ──

  /** The polygons of the surface. The tree's own planes don't cut them; the traversals visit the pieces they do cut. */
  toPolygons(): BspPolygon[] {
    return this.surface ? [...this.surface] : allPolygons(this.root);
  }

  /**
   * Triangulate all polygons and return them as typed arrays (shared vertices) — not a `Mesh`.
   * Corners that lie on a neighbour's edge are put into that edge, so a solid comes back closed.
   * For a `Mesh`: `const { positions, indices } = tree.toMesh(); Mesh.fromArrays(positions, indices)`.
   */
  toMesh(): { positions: Float32Array; indices: Uint32Array } {
    return polygonsToMesh(this.toPolygons());
  }

  /** Triangulate with flat (per-face) normals — ready for rendering.
   *  No vertex deduplication; each triangle gets its own 3 vertices + normal. */
  toFlatMesh(): { positions: Float32Array; normals: Float32Array; indices: Uint32Array } {
    const polys = this.toPolygons();
    // Count total triangles
    let nTris = 0;
    for (const p of polys) nTris += Math.max(0, p.vertices.length - 2);
    const positions = new Float32Array(nTris * 9);
    const normals = new Float32Array(nTris * 9);
    const indices = new Uint32Array(nTris * 3);
    let vi = 0, ii = 0;
    for (const p of polys) {
      const vs = p.vertices;
      if (vs.length < 3) continue;
      const nx = p.plane.normal.x, ny = p.plane.normal.y, nz = p.plane.normal.z;
      for (let j = 1; j < vs.length - 1; j++) {
        const base = vi / 3;
        positions[vi] = vs[0].x; positions[vi+1] = vs[0].y; positions[vi+2] = vs[0].z;
        normals[vi] = nx; normals[vi+1] = ny; normals[vi+2] = nz;
        vi += 3;
        positions[vi] = vs[j].x; positions[vi+1] = vs[j].y; positions[vi+2] = vs[j].z;
        normals[vi] = nx; normals[vi+1] = ny; normals[vi+2] = nz;
        vi += 3;
        positions[vi] = vs[j+1].x; positions[vi+1] = vs[j+1].y; positions[vi+2] = vs[j+1].z;
        normals[vi] = nx; normals[vi+1] = ny; normals[vi+2] = nz;
        vi += 3;
        indices[ii++] = base; indices[ii++] = base + 1; indices[ii++] = base + 2;
      }
    }
    return { positions, normals, indices };
  }

  /** Deep clone. */
  clone(): BspTree {
    const copy = new BspTree(cloneNode(this.root));
    copy.surface = this.surface && [...this.surface];
    return copy;
  }

  /** Flip solid inside/outside. */
  invert(): BspTree {
    invertNode(this.root);
    this.surface = this.surface && this.surface.map(flipPolygon);
    return this;
  }

  /** Classify a point relative to the solid. */
  classifyPoint(point: Vec3): PointClassification {
    return classifyPointNode(this.root, point);
  }

  // ── Traversal ──

  /** Visit polygons front-to-back from the given eye position. */
  traverseFrontToBack(eye: Vec3, visit: TraversalCallback): void {
    traverse(this.root, (plane) => plane.distToPoint(eye) > 0, true, visit);
  }

  /** Visit polygons back-to-front from the given eye position (painter's order). */
  traverseBackToFront(eye: Vec3, visit: TraversalCallback): void {
    traverse(this.root, (plane) => plane.distToPoint(eye) > 0, false, visit);
  }

  // ── CSG operations (return new trees, inputs unchanged) ──
  // Each keeps the parts of a's surface and of b's that bound the result. Where the two surfaces
  // coincide only a's part may stay, once: a is asked on one side of its polygons, b on both.

  /** Return a new tree representing the union of a and b. */
  static union(a: BspTree, b: BspTree): BspTree {
    const fromA = clipAll(a.toPolygons(), b, "front", "outside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "outside"), a, "back", "outside");
    return BspTree.fromPolygons([...fromA, ...fromB]);
  }

  /** Return a new tree representing a with b subtracted. */
  static subtract(a: BspTree, b: BspTree): BspTree {
    const fromA = clipAll(a.toPolygons(), b, "back", "outside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "inside"), a, "back", "inside");
    return BspTree.fromPolygons([...fromA, ...fromB.map(flipPolygon)]);
  }

  /** Return a new tree representing the intersection of a and b. */
  static intersect(a: BspTree, b: BspTree): BspTree {
    const fromA = clipAll(a.toPolygons(), b, "back", "inside");
    const fromB = clipAll(clipAll(b.toPolygons(), a, "front", "inside"), a, "back", "inside");
    return BspTree.fromPolygons([...fromA, ...fromB]);
  }
}

// ── Depth order for drawings ─────────────────────────────────────────────────

/** A polygon, or a piece of one, as `DepthOrder` returns it: in the model, far ones first. */
export interface DepthPiece<T = undefined> {
  /** The corners in the model. */
  points: Vec3[];
  /** The normal of the polygon the piece comes from (unit length): given, or from its corners. */
  normal: Vec3;
  data: T;
  /** Per edge (corner i to corner i + 1): true where it is an edge of the original polygon, false along a cut. */
  edges: boolean[];
  /** Whether the polygon had to be cut: its pieces then share `data` and `normal`. */
  cut: boolean;
}

/**
 * The polygons of a drawing in an exact painter's order, from any viewpoint.
 *
 * Sorting polygons by their mean depth goes wrong where a large face and a small one overlap
 * (a roof over a wall, a window in front of it): the roof comes and goes as the view turns. A
 * BSP tree puts them in an order that is right from everywhere, by cutting a polygon where the
 * plane of another passes through it. Build it once for a model, then ask for the order per
 * view: `from(eye)` for a perspective, `along(forward)` for a parallel view. `Perspective` and
 * `Axonometric` take a `DepthOrder` in place of a list of polygons.
 *
 * The polygons must be planar and convex (cut others into triangles first). A piece says which
 * of its edges are edges of the original (`edges`), so a drawing can outline the face and not
 * the cuts.
 */
export class DepthOrder<T = undefined> {
  private readonly tree: BspTree;
  /** How many pieces the polygons were cut into (at least as many as there are polygons). */
  readonly count: number;

  constructor(list: readonly { points: readonly Vec3[]; normal?: Vec3; data?: T }[]) {
    const sources: { points: readonly Vec3[]; normal: Vec3; data: T }[] = [];
    const polys: BspPolygon[] = [];
    for (const item of list) {
      if (item.points.length < 3) continue;
      const own = Polygon2D.normal3D(item.points as Vec3[]);
      sources.push({ points: item.points, normal: (item.normal ?? own).normalize(), data: item.data as T });
      polys.push({ vertices: [...item.points], plane: Plane.fromPointNormal(item.points[0], own), shared: sources.length - 1 });
    }
    // Not balanced: a drawing wants the fewest cuts, and its order is walked over the pieces.
    this.tree = new BspTree(buildNode(polys, false));
    let count = 0;
    for (const pg of allPolygons(this.tree.root)) {
      const src = sources[pg.shared as number];
      const n = pg.vertices.length;
      const edges = pg.vertices.map((a, i) => onOneEdge(src.points, a, pg.vertices[(i + 1) % n]));
      const piece: DepthPiece<T> = { points: pg.vertices, normal: src.normal, data: src.data, edges, cut: edges.includes(false) };
      pg.shared = piece;
      count++;
    }
    this.count = count;
  }

  /** The pieces from the farthest to the nearest, as seen from a point (a perspective). */
  from(eye: Vec3): DepthPiece<T>[] {
    return this.farToNear((plane) => plane.distToPoint(eye) > 0);
  }

  /** The pieces from the farthest to the nearest for a parallel view that looks along `forward` (into the drawing). */
  along(forward: Vec3): DepthPiece<T>[] {
    return this.farToNear((plane) => plane.normal.dot(forward) < 0);
  }

  private farToNear(inFront: (plane: Plane) => boolean): DepthPiece<T>[] {
    const out: DepthPiece<T>[] = [];
    traverse(this.tree.root, inFront, false, (polygons) => { for (const pg of polygons) out.push(pg.shared as DepthPiece<T>); });
    return out;
  }
}

/** Whether a and b both lie on one edge of the polygon (then a–b is part of its outline, not a cut). */
function onOneEdge(poly: readonly Vec3[], a: Vec3, b: Vec3): boolean {
  const TOL = 1e-4;
  const near = (q: Vec3, p0: Vec3, p1: Vec3) => {
    const d = p1.sub(p0), l2 = d.lenSq() || 1;
    const t = Math.max(0, Math.min(1, q.sub(p0).dot(d) / l2));
    return q.distTo(p0.add(d.mul(t))) < TOL;
  };
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i], p1 = poly[(i + 1) % poly.length];
    if (near(a, p0, p1) && near(b, p0, p1)) return true;
  }
  return false;
}
