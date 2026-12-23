/**
 * Damped least squares (Levenberg–Marquardt) for a handful of unknowns: Newton's method where that
 * works, and a careful descent where the equations degenerate (touching surfaces, the pole of a
 * sphere). Internal to the NURBS searches.
 *
 * `f(x, r, J)` fills the m residuals and the m × n derivatives. `x` is improved in place; the
 * return value is the length of the residual there. With `clamp`, x stays within 0 … 1.
 *
 * With fewer equations than unknowns there is a choice of steps, and it takes the shortest:
 * `lengths` fills in the square of how far one unit of each unknown moves the point (else the
 * unknowns are weighed by the equations).
 */
export function solve(f: (x: Float64Array, r: Float64Array, J: Float64Array) => void, m: number, x: Float64Array, clamp: boolean, enough = 0, rounds = 60, lengths?: (d: Float64Array) => void): number {
  const n = x.length;
  const r = new Float64Array(m), J = new Float64Array(m * n), r2 = new Float64Array(m), J2 = new Float64Array(m * n);
  const A = new Float64Array(n * n), g = new Float64Array(n), dx = new Float64Array(n), y = new Float64Array(n), d = new Float64Array(n);
  const cost = (v: Float64Array) => { let s = 0; for (const e of v) s += e * e; return s; };
  f(x, r, J);
  let now = cost(r), damp = 1e-12;
  for (let round = 0; round < rounds && now > enough * enough; round++) {
    let trace = 0;
    for (let i = 0; i < n; i++) {
      g[i] = 0;
      for (let k = 0; k < m; k++) g[i] -= J[k * n + i] * r[k];
      for (let j = 0; j < n; j++) { let s = 0; for (let k = 0; k < m; k++) s += J[k * n + i] * J[k * n + j]; A[i * n + j] = s; }
      trace = Math.max(trace, A[i * n + i]);
    }
    if (!(trace > 0)) break;
    if (lengths) lengths(d); else for (let i = 0; i < n; i++) d[i] = A[i * n + i];
    const most = Math.max(...d);
    for (let i = 0; i < n; i++) d[i] = Math.max(d[i], most * 1e-9);
    let better = false;
    for (let attempt = 0; attempt < 16 && !better; attempt++) {
      if (!cholesky(A, g, dx, n, damp, d)) { damp = Math.max(damp * 100, 1e-12); continue; }
      let moved = 0;
      for (let i = 0; i < n; i++) {
        y[i] = x[i] + dx[i];
        if (clamp) y[i] = Math.min(1, Math.max(0, y[i]));
        moved = Math.max(moved, Math.abs(y[i] - x[i]));
      }
      if (moved < 1e-16) return Math.sqrt(now);
      f(y, r2, J2);
      const then = cost(r2);
      if (then < now) {
        better = true;
        x.set(y); r.set(r2); J.set(J2);
        const small = then > now * 0.9999 && moved < 1e-12;
        now = then;
        damp = Math.max(damp / 30, 1e-15);
        if (small) return Math.sqrt(now);
      } else damp = Math.max(damp * 30, 1e-12);
    }
    if (!better) break;
  }
  return Math.sqrt(now);
}

const L = new Float64Array(16);

/** (A + damp · d) dx = g, for a symmetric A of at most 4 × 4. */
function cholesky(A: Float64Array, g: Float64Array, dx: Float64Array, n: number, damp: number, d: Float64Array): boolean {
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
    let s = A[i * n + j];
    if (i === j) s += damp * d[i];
    for (let k = 0; k < j; k++) s -= L[i * n + k] * L[j * n + k];
    if (i === j) { if (!(s > 0)) return false; L[i * n + i] = Math.sqrt(s); } else L[i * n + j] = s / L[j * n + j];
  }
  for (let i = 0; i < n; i++) { let s = g[i]; for (let k = 0; k < i; k++) s -= L[i * n + k] * dx[k]; dx[i] = s / L[i * n + i]; }
  for (let i = n - 1; i >= 0; i--) { let s = dx[i]; for (let k = i + 1; k < n; k++) s -= L[k * n + i] * dx[k]; dx[i] = s / L[i * n + i]; }
  return true;
}
