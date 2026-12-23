/**
 * Tekto IO: STL, the triangle format of 3D printing. No names, no colours, no unit.
 */
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { toParts, type MeshPartInput } from "./MeshPart";

const HEADER = 80;
const FACET = 50;   // 12 floats and a 2-byte attribute

/**
 * STL to and from a `Mesh`: `parse` reads binary and ASCII files, `serialize` writes binary.
 * STL stores loose triangles, so `parse` joins their corners back into shared nodes; it has no
 * unit, so say with `scale` what your numbers are (slicers read millimetres).
 *
 *   download(StlFile.serialize(mesh, { scale: 1000 }), "part.stl");   // metres → millimetres
 *   const mesh = StlFile.parse(await file.arrayBuffer(), { scale: 0.001 });
 */
export const StlFile = {
  /**
   * An STL file as one `Mesh` with shared nodes. Corners at exactly the same position are
   * joined, triangles that collapse by it are dropped. All `solid`s of an ASCII file go into the
   * one mesh. `scale` multiplies the coordinates; the axes stay as in the file (STL is Z-up by
   * custom).
   */
  parse(data: ArrayBuffer | Uint8Array | string, options: { scale?: number } = {}): Mesh {
    const scale = checkScale(options.scale, "StlFile.parse");
    if (typeof data === "string") return weld(asciiCorners(data), scale);
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    // A binary header may begin with "solid" too: the size is what tells the two apart.
    const count = bytes.length >= HEADER + 4 ? view.getUint32(HEADER, true) : -1;
    if (count >= 0 && bytes.length === HEADER + 4 + count * FACET) return weld(binaryCorners(view, count), scale);
    const text = new TextDecoder().decode(bytes);
    if (/^\s*solid\b/i.test(text) && /\bfacet\b|\bendsolid\b/i.test(text)) return weld(asciiCorners(text), scale);
    if (count >= 0 && bytes.length > HEADER + 4 + count * FACET) return weld(binaryCorners(view, count), scale);
    throw new Error(count < 0
      ? `StlFile.parse: ${bytes.length} bytes are too few for an STL file`
      : `StlFile.parse: neither ASCII nor a whole binary STL (${count} triangles announced, ${bytes.length} bytes)`);
  },

  /**
   * A mesh, or several as one, as binary STL. Polygon faces are written as triangles. `scale`
   * multiplies the coordinates (1000: metres → millimetres). `up` is the model's up axis:
   * `"z"` (default) writes it as it is, `"y"` stands a Y-up model (a `sketch()`, `MeshFactory`)
   * upright on a printer's bed.
   */
  serialize(input: MeshPartInput, options: { scale?: number; up?: "y" | "z" } = {}): Uint8Array<ArrayBuffer> {
    const scale = checkScale(options.scale, "StlFile.serialize");
    const yUp = options.up === "y";
    const parts = toParts(input, "StlFile.serialize");
    const count = parts.reduce((n, p) => n + p.mesh.indices.length / 3, 0);
    const bytes = new Uint8Array(HEADER + 4 + count * FACET);
    bytes.set(new TextEncoder().encode("binary STL, written by tekto"));   // must not begin with "solid"
    const view = new DataView(bytes.buffer);
    view.setUint32(HEADER, count, true);
    let at = HEADER + 4;
    const c = new Float64Array(9);
    for (const { mesh } of parts) {
      const { positions, indices } = mesh;
      for (let t = 0; t < indices.length; t += 3) {
        for (let k = 0; k < 3; k++) {
          const o = indices[t + k] * 3;
          const x = positions[o] * scale, y = positions[o + 1] * scale, z = positions[o + 2] * scale;
          c[k * 3] = x; c[k * 3 + 1] = yUp ? -z : y; c[k * 3 + 2] = yUp ? y : z;
        }
        const ux = c[3] - c[0], uy = c[4] - c[1], uz = c[5] - c[2];
        const vx = c[6] - c[0], vy = c[7] - c[1], vz = c[8] - c[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        view.setFloat32(at, nx / len, true); view.setFloat32(at + 4, ny / len, true); view.setFloat32(at + 8, nz / len, true);
        for (let i = 0; i < 9; i++) view.setFloat32(at + 12 + i * 4, c[i], true);
        at += FACET;
      }
    }
    return bytes;
  },
};

function checkScale(scale: number | undefined, caller: string): number {
  if (scale === undefined) return 1;
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`${caller}: scale must be a positive number, got ${scale}`);
  return scale;
}

function binaryCorners(view: DataView, count: number): Float32Array {
  const out = new Float32Array(count * 9);
  for (let t = 0, at = HEADER + 4; t < count; t++, at += FACET) {
    for (let i = 0; i < 9; i++) out[t * 9 + i] = view.getFloat32(at + 12 + i * 4, true);
  }
  return out;
}

function asciiCorners(text: string): Float32Array {
  const out: number[] = [];
  const re = /\bvertex\s+(\S+)\s+(\S+)\s+(\S+)/gi;
  for (let m = re.exec(text); m; m = re.exec(text)) out.push(+m[1], +m[2], +m[3]);
  if (out.length % 9 !== 0) throw new Error(`StlFile.parse: ${out.length / 3} vertices do not make whole triangles`);
  return Float32Array.from(out);
}

/** Loose triangle corners → a mesh with shared nodes, by exact position. */
function weld(corners: Float32Array, scale: number): Mesh {
  const n = corners.length / 3;
  let size = 16;
  while (size < n * 2) size *= 2;
  const slots = new Int32Array(size).fill(-1);
  const xyz = new Float32Array(corners.length);
  const ids = new Uint32Array(n);
  for (let i = 0; i < corners.length; i++) {
    if (!Number.isFinite(corners[i])) throw new Error(`StlFile.parse: triangle ${Math.floor(i / 9)} has a non-finite coordinate`);
    if (corners[i] === 0) corners[i] = 0;   // −0 and 0 are one place
  }
  const bits = new Int32Array(corners.buffer, corners.byteOffset, corners.length);
  let count = 0;
  for (let i = 0; i < n; i++) {
    const o = i * 3;
    let h = Math.imul(bits[o], 73856093) ^ Math.imul(bits[o + 1], 19349663) ^ Math.imul(bits[o + 2], 83492791);
    h ^= h >>> 15;
    let s = h & (size - 1);
    for (;; s = (s + 1) & (size - 1)) {
      const id = slots[s];
      if (id < 0) {
        slots[s] = count;
        xyz[count * 3] = corners[o]; xyz[count * 3 + 1] = corners[o + 1]; xyz[count * 3 + 2] = corners[o + 2];
        ids[i] = count++;
        break;
      }
      if (xyz[id * 3] === corners[o] && xyz[id * 3 + 1] === corners[o + 1] && xyz[id * 3 + 2] === corners[o + 2]) { ids[i] = id; break; }
    }
  }
  const indices = new Uint32Array(n);
  let k = 0;
  for (let t = 0; t < n; t += 3) {
    const a = ids[t], b = ids[t + 1], c = ids[t + 2];
    if (a === b || b === c || c === a) continue;
    indices[k++] = a; indices[k++] = b; indices[k++] = c;
  }
  const positions = Float64Array.from(xyz.subarray(0, count * 3), (v) => v * scale);
  return new Mesh(positions, indices.subarray(0, k));
}
