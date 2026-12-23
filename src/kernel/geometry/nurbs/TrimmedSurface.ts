/**
 * TrimmedSurface — a NURBS surface of which only a part counts: an outline and holes drawn in its
 * parameters.
 */

import { Vec2 } from "../../math/vectors";
import { Mesh } from "../mesh/Mesh";
import type { NurbsSurface } from "../surfaces";
import { SurfaceEval } from "./bezier";
import { fillRegion } from "./fillRegion";

/** The loops of a `TrimmedSurface`, in the surface's parameters: points (u, v) from 0 to 1, open or closed, wound either way. */
export interface TrimLoops {
  /** What to keep: one simple loop. Default the whole surface. */
  outer?: Vec2[];
  /** What to cut out of it: simple loops, apart from each other and inside `outer`. */
  holes?: Vec2[][];
}

/**
 * A NURBS surface cut to loops in its parameter plane, and meshed so that the cut edges are exact:
 * the corners of the mesh along a trim lie on the surface, and on the loop.
 *
 *   const [cut] = NurbsIntersect.surfaceSurface(roof, pipe).curves;
 *   const withHole = new TrimmedSurface(roof, { holes: [cut.uvA] });
 *   const mesh = withHole.toMesh(48, 48);
 *
 * A loop is one closed curve in (u, v). One that crosses the seam of a closed surface is two curves
 * there; close them along the seam into two loops, or turn the surface so that the seam is elsewhere.
 *
 * @experimental No app uses this yet; it may still change.
 */
export class TrimmedSurface {
  readonly surface: NurbsSurface;
  /** The outline, counter-clockwise in (u, v), its first point not repeated. */
  readonly outer: Vec2[];
  /** The holes, clockwise. */
  readonly holes: Vec2[][];

  constructor(surface: NurbsSurface, loops: TrimLoops = {}) {
    this.surface = surface;
    this.outer = tidy(loops.outer ?? [new Vec2(0, 0), new Vec2(1, 0), new Vec2(1, 1), new Vec2(0, 1)], "the outer loop", true);
    this.holes = (loops.holes ?? []).map((h, i) => tidy(h, `hole ${i}`, false));
    this.holes.forEach((h, i) => {
      if (!h.every((p) => inRing(this.outer, p.x, p.y) || toRing(this.outer, p.x, p.y) < 1e-9)) throw new Error(`TrimmedSurface: hole ${i} reaches outside the outer loop; make the notch part of the outer loop`);
    });
  }

  /** Whether the point at (u, v) is on the part that is kept. */
  contains(u: number, v: number): boolean {
    return inRing(this.outer, u, v) && !this.holes.some((h) => inRing(h, u, v));
  }

  /**
   * The mesh, wound like `NurbsSurface.toMesh` (normals along du × dv). As there, `uDivs` and
   * `vDivs` say how finely: a point per grid crossing inside, and edges no longer than a grid
   * cell. Along a loop its own points are all kept. Where edges of the surface coincide (the seam
   * and the poles of a revolved one) the mesh is joined.
   */
  toMesh(uDivs = 32, vDivs = 32): Mesh {
    if (!Number.isInteger(uDivs) || !Number.isInteger(vDivs) || uDivs < 1 || vDivs < 1) throw new Error(`TrimmedSurface.toMesh: divisions must be whole numbers ≥ 1, got ${uDivs} × ${vDivs}`);
    // Triangles that are round in space are not in (u, v): work in a plane stretched to the surface's proportions.
    const [su, sv] = this.lengths();
    const dense = (ring: Vec2[]) => ring.flatMap((p, i) => {
      const q = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(q.x - p.x) * uDivs, Math.abs(q.y - p.y) * vDivs) - 1e-9));
      return Array.from({ length: n }, (_, k) => new Vec2(p.x + ((q.x - p.x) * k) / n, p.y + ((q.y - p.y) * k) / n));
    });
    const outer = dense(this.outer), holes = this.holes.map(dense);
    const flat = (r: Vec2[]) => r.map((p) => new Vec2(p.x * su, p.y * sv));

    // Grid points inside, but none so near a loop that it would make a sliver.
    const inner: Vec2[] = [], edges = [outer, ...holes].map(flat), reach = 0.4 * Math.min(su / uDivs, sv / vDivs);
    for (let i = 1; i < uDivs; i++) for (let j = 1; j < vDivs; j++) {
      const u = i / uDivs, v = j / vDivs;
      if (this.contains(u, v) && edges.every((r) => toRing(r, u * su, v * sv) > reach)) inner.push(new Vec2(u, v));
    }
    let tri: Uint32Array;
    try {
      tri = fillRegion(edges[0], edges.slice(1), flat(inner));
    } catch (e) {
      throw new Error(`TrimmedSurface.toMesh: ${(e as Error).message}`);
    }

    const uv = [outer, ...holes, inner].flat(), at = uv.map((p) => this.surface.getPoint(p.x, p.y));
    // Seams and poles: points on the surface's own edges that are one place in space become one node.
    const alias = at.map((_, i) => i), rim = uv.flatMap((p, i) => (p.x <= 0 || p.x >= 1 || p.y <= 0 || p.y >= 1 ? [i] : []));
    let size = 0;
    for (const p of at) size = Math.max(size, p.distTo(at[0]));
    rim.forEach((i, k) => { for (let m = 0; m < k; m++) if (alias[rim[m]] === rim[m] && at[i].distTo(at[rim[m]]) <= 1e-9 * size) { alias[i] = rim[m]; break; } });

    const mesh = new Mesh(), node = new Map<number, number>();
    const id = (i: number) => { const a = alias[i]; let n = node.get(a); if (n === undefined) node.set(a, n = mesh.addNode(at[a])); return n; };
    for (let t = 0; t < tri.length; t += 3) {
      const a = id(tri[t]), b = id(tri[t + 1]), c = id(tri[t + 2]);
      if (a !== b && b !== c && c !== a) mesh.addTriangle(a, b, c);
    }
    mesh.computeVertexNormals();
    return mesh;
  }

  /** About how long the surface is along u and along v. */
  private lengths(): [number, number] {
    const e = new SurfaceEval(this.surface);
    let u = 0, v = 0;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { e.at((i + 0.5) / 8, (j + 0.5) / 8); u += Math.hypot(...e.du) / 64; v += Math.hypot(...e.dv) / 64; }
    if (!(u > 0) || !(v > 0)) throw new Error("TrimmedSurface.toMesh: the surface has no area");
    return [u, v];
  }
}

function tidy(loop: Vec2[], what: string, ccw: boolean): Vec2[] {
  const ring: Vec2[] = [];
  for (const p of loop) {
    if (!(p.x >= -1e-9 && p.x <= 1 + 1e-9 && p.y >= -1e-9 && p.y <= 1 + 1e-9)) throw new Error(`TrimmedSurface: ${what} has the point (${p.x}, ${p.y}); parameters run from 0 to 1`);
    const q = new Vec2(Math.min(1, Math.max(0, p.x)), Math.min(1, Math.max(0, p.y))), last = ring[ring.length - 1];
    if (!last || last.distTo(q) > 1e-9) ring.push(q);
  }
  while (ring.length > 1 && ring[0].distTo(ring[ring.length - 1]) <= 1e-9) ring.pop();
  let area = 0;
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; area += p.x * q.y - q.x * p.y; });
  if (ring.length < 3 || Math.abs(area) < 1e-14) throw new Error(`TrimmedSurface: ${what} encloses nothing (${ring.length} points); a loop has to close within one sheet of (u, v), and one across a seam does not`);
  return area > 0 === ccw ? ring : ring.reverse();
}

function inRing(ring: Vec2[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

function toRing(ring: Vec2[], x: number, y: number): number {
  let best = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], dx = b.x - a.x, dy = b.y - a.y;
    const k = Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(a.x + k * dx - x, a.y + k * dy - y));
  }
  return best;
}
