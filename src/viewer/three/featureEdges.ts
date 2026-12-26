/**
 * The lines of a hidden-line drawing, from a triangle geometry in one pass: its creases (sharp
 * and open edges, always drawn) and its possible contours (the slight folds of a curved
 * surface, drawn only while one side faces the eye and the other faces away).
 */
import * as THREE from "three";

/** A fold flatter than this is no fold: both triangles lie in one plane. */
const FLAT = 1 - 1e-9;

export interface FeatureEdges {
  /** What `THREE.EdgesGeometry` gives: two points per line. */
  creases: THREE.BufferGeometry;
  /** Two points per line, with the normals of both faces in `faceA` and `faceB`; null if none. */
  contours: THREE.BufferGeometry | null;
}

/** Sort the edges of `geo` into creases (folded by more than `angle` degrees) and contours. */
export function featureEdges(geo: THREE.BufferGeometry, angle: number): FeatureEdges {
  const pos = geo.getAttribute("position");
  const index = geo.getIndex();
  const count = index ? index.count : pos.count;
  const sharp = Math.cos(THREE.MathUtils.DEG2RAD * angle);

  // Corners that coincide are one point, as in EdgesGeometry: most meshes here are not welded.
  const ids = new Map<string, number>();
  const point = new Int32Array(pos.count).fill(-1);
  const idOf = (i: number): number => {
    if (point[i] < 0) {
      const key = `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
      let id = ids.get(key);
      if (id === undefined) ids.set(key, id = ids.size);
      point[i] = id;
    }
    return point[i];
  };

  const creases: number[] = [];
  const line: number[] = [], faceA: number[] = [], faceB: number[] = [];
  const put = (to: number[], i: number) => { to.push(pos.getX(i), pos.getY(i), pos.getZ(i)); };
  // an edge met once: its two corners, and its face's normal; null once its neighbour is found
  const open = new Map<number, { a: number; b: number; n: THREE.Vector3 } | null>();
  const key = (p: number, q: number) => p * 67108864 + q;      // 2^26 points, exact in a double

  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  const at = [0, 0, 0], id = [0, 0, 0];
  for (let i = 0; i + 2 < count; i += 3) {
    for (let k = 0; k < 3; k++) { at[k] = index ? index.getX(i + k) : i + k; id[k] = idOf(at[k]); }
    if (id[0] === id[1] || id[1] === id[2] || id[2] === id[0]) continue;       // no area
    A.fromBufferAttribute(pos, at[0]); B.fromBufferAttribute(pos, at[1]); C.fromBufferAttribute(pos, at[2]);
    const n = C.clone().sub(B).cross(A.sub(B)).normalize();
    for (let k = 0; k < 3; k++) {
      const j = (k + 1) % 3;
      const back = key(id[j], id[k]), there = key(id[k], id[j]);
      const other = open.get(back);
      if (other) {
        const cos = n.dot(other.n);
        if (cos <= sharp) { put(creases, at[k]); put(creases, at[j]); }
        else if (cos < FLAT) {
          put(line, at[k]); put(line, at[j]);
          for (let e = 0; e < 2; e++) { faceA.push(n.x, n.y, n.z); faceB.push(other.n.x, other.n.y, other.n.z); }
        }
        open.set(back, null);
      } else if (!open.has(there)) open.set(there, { a: at[k], b: at[j], n });
    }
  }
  for (const e of open.values()) if (e) { put(creases, e.a); put(creases, e.b); }

  const geometry = (attributes: Record<string, number[]>) => {
    const g = new THREE.BufferGeometry();
    for (const [name, v] of Object.entries(attributes)) g.setAttribute(name, new THREE.Float32BufferAttribute(v, 3));
    return g;
  };
  return {
    creases: geometry({ position: creases }),
    contours: line.length ? geometry({ position: line, faceA, faceB }) : null,
  };
}

/** Draws the lines of `FeatureEdges.contours` that are on the contour from where the eye is. */
export class ContourMaterial extends THREE.LineBasicMaterial {
  override onBeforeCompile = (shader: { vertexShader: string }): void => {
    shader.vertexShader = "attribute vec3 faceA;\nattribute vec3 faceB;\n" + shader.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      {
        vec3 toEye = isOrthographic ? vec3(0.0, 0.0, 1.0) : -mvPosition.xyz;
        // both faces towards the eye, or both away: no contour here, and the line leaves the view
        if (dot(normalMatrix * faceA, toEye) * dot(normalMatrix * faceB, toEye) > 0.0)
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    );
  };
  override customProgramCacheKey = (): string => "tekto-contour";
}
