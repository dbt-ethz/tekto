/**
 * Ear clipping, the one place it is done for rings that may pass a point twice (a ring cut open to
 * its holes). Internal: `Mesh.indices` cuts concave faces with it, `Polygon2D.triangulateWithHoles`
 * its joined rings.
 */

/**
 * The n − 2 triangles of a counter-clockwise ring, as indices into it, or null where there are none:
 * the ring crosses itself or has no area. No triangle is turned over; some have no area where
 * corners lie on a line or on each other and nothing better is left.
 *
 * `pick` says which ear goes first: the "first" one round the ring, or the "best" shaped, so that
 * points along a straight side end up as corners of good triangles and not of slivers.
 */
export function clipEars(x: ArrayLike<number>, y: ArrayLike<number>, pick: "first" | "best"): number[] | null {
  const n = x.length;
  const area = (a: number, b: number, c: number) => (x[b] - x[a]) * (y[c] - y[a]) - (y[b] - y[a]) * (x[c] - x[a]);
  const same = (a: number, b: number) => x[a] === x[b] && y[a] === y[b];
  let size = 0;
  for (let i = 1; i + 1 < n; i++) size += area(0, i, i + 1);
  if (!(size > 0)) return null;
  const eps = 1e-12 * size;

  const left = Array.from({ length: n }, (_, i) => i), out: number[] = [];
  const before = (j: number) => left[(j + left.length - 1) % left.length], after = (j: number) => left[(j + 1) % left.length];
  /**
   * How good an ear corner j is, 0 for none. `touch` lets other corners lie on the triangle's sides.
   * A corner where the ring turns back on itself comes before any ear: it encloses nothing, and an
   * ear beside it could take in what the way back leaves out.
   */
  const ear = (j: number, touch: boolean): number => {
    const a = before(j), b = left[j], c = after(j), twice = area(a, b, c);
    if (Math.abs(twice) <= eps && (x[b] - x[a]) * (x[c] - x[b]) + (y[b] - y[a]) * (y[c] - y[b]) <= 0) return Infinity;
    if (!(twice > eps)) return 0;
    for (let i = 0; i < left.length; i++) {
      const p = left[i];
      if (p === a || p === b || p === c) continue;
      const ca = area(c, a, p);
      if (ca < -eps) continue;
      const ab = area(a, b, p), bc = area(b, c, p);
      if (ab < -eps || bc < -eps) continue;
      if (ab > eps && bc > eps && ca > eps) return 0;                    // inside
      if (!touch && !same(p, a) && !same(p, b) && !same(p, c)) return 0; // on a side
      // On a side or a corner: in the way if the ring goes on from there into the triangle.
      for (const q of [before(i), after(i)]) {
        if ((ab > eps || area(a, b, q) > eps) && (bc > eps || area(b, c, q) > eps) && (ca > eps || area(c, a, q) > eps)) return 0;
      }
    }
    return pick === "first" ? 1 : twice / ((x[b] - x[a]) ** 2 + (y[b] - y[a]) ** 2 + (x[c] - x[b]) ** 2 + (y[c] - y[b]) ** 2 + (x[a] - x[c]) ** 2 + (y[a] - y[c]) ** 2);
  };
  // Cutting an ear changes only its two neighbours: the ring gets smaller, so what was no ear stays none.
  const shape = left.map((_, j) => ear(j, false));
  const choose = () => {
    let best = -1;
    for (let j = 0; j < left.length; j++) if (shape[j] > (best < 0 ? 0 : shape[best])) best = j;
    return best;
  };
  while (left.length > 3) {
    let j = choose();
    if (j < 0) {                           // corners on each other or on a line, or a crossing
      for (let i = 0; i < left.length; i++) shape[i] = ear(i, true);
      j = choose();
      if (j < 0) j = left.findIndex((b, i) => Math.abs(area(before(i), b, after(i))) <= eps);
      if (j < 0) return null;
    }
    out.push(before(j), left[j], after(j));
    left.splice(j, 1); shape.splice(j, 1);
    const next = j % left.length, prev = (j + left.length - 1) % left.length;
    shape[prev] = ear(prev, false); shape[next] = ear(next, false);
  }
  if (area(left[0], left[1], left[2]) < -eps) return null;
  out.push(left[0], left[1], left[2]);
  return out;
}
