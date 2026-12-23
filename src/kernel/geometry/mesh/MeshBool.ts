/**
 * Tekto MeshBool — booleans of solids given as `Mesh`: union, subtract, intersect, split.
 *
 * A thin wrapper over Manifold (`manifold-3d`, WebAssembly, Apache-2.0), whose results are closed
 * by construction and which handles 100,000s of triangles in milliseconds. `BspTree` does the same
 * for small solids with no dependency; `PolygonBool` is the 2D counterpart.
 *
 * `manifold-3d` is an OPTIONAL peer dependency, loaded by a dynamic import when `MeshBool.load`
 * is called, so it stays out of an app that doesn't use it. An app that does installs it:
 *
 *   npm install manifold-3d
 */
import type { Vec3 } from "../../math/vectors";
import type { Plane } from "../Plane";
import { Mesh } from "./Mesh";

// The part of manifold-3d's API used here. Its own types are not imported: tekto's declarations
// must compile in an app that has not installed it.
interface WasmMesh {
  numProp: number;
  vertProperties: Float64Array;
  triVerts: Uint32Array;
  merge(): WasmMesh;
}
interface WasmSolid {
  splitByPlane(normal: [number, number, number], originOffset: number): [WasmSolid, WasmSolid];
  getMesh64(): WasmMesh;
  delete(): void;
}
interface ManifoldModule {
  setup(): void;
  Mesh64: new (o: { numProp: number; vertProperties: Float64Array; triVerts: Uint32Array }) => WasmMesh;
  Manifold: {
    new (mesh: WasmMesh): WasmSolid;
    union(solids: WasmSolid[]): WasmSolid;
    difference(solids: WasmSolid[]): WasmSolid;
    intersection(solids: WasmSolid[]): WasmSolid;
  };
}

/** Options for `MeshBool.load`. */
export interface MeshBoolOptions {
  /** The address of `manifold.wasm`. With Vite: `import wasmUrl from "manifold-3d/manifold.wasm?url"`. Not needed in Node. */
  wasmUrl?: string;
}

/**
 * Booleans of closed meshes, closed results at any size. Needs the optional `manifold-3d`
 * package: `load()` it once (async), then every call is synchronous, inside a sketch too.
 * The meshes passed in stay as they are; a mesh that is not a solid throws, saying why.
 *
 *   import wasmUrl from "manifold-3d/manifold.wasm?url";
 *   const bool = await MeshBool.load({ wasmUrl });
 *   const panel = bool.subtract(slab, ...holes);      // all the holes in one go
 */
export class MeshBool {
  private static loading: Promise<MeshBool> | null = null;

  private constructor(private wasm: ManifoldModule) {}

  /** Loads the WebAssembly module; later calls give the same one back, whatever their options. */
  static load(options: MeshBoolOptions = {}): Promise<MeshBool> {
    MeshBool.loading ??= MeshBool.start(options).catch((e) => {
      MeshBool.loading = null;    // the next call may have the right address
      throw e;
    });
    return MeshBool.loading;
  }

  private static async start({ wasmUrl }: MeshBoolOptions): Promise<MeshBool> {
    let init: (config?: { locateFile: () => string }) => Promise<ManifoldModule>;
    try {
      // @ts-ignore - optional peer dependency: resolved by the app that installed it
      init = (await import("manifold-3d")).default as unknown as typeof init;
    } catch (e) {
      throw new Error(`MeshBool.load: the package manifold-3d did not load; is it installed (npm install manifold-3d)? ${(e as Error).message}`);
    }
    let wasm: ManifoldModule;
    try {
      wasm = await init(wasmUrl ? { locateFile: () => wasmUrl } : undefined);
    } catch (e) {
      const hint = wasmUrl ? `nothing usable at ${wasmUrl}` : `pass its address: import wasmUrl from "manifold-3d/manifold.wasm?url"; MeshBool.load({ wasmUrl })`;
      throw new Error(`MeshBool.load: manifold.wasm did not load; ${hint}. ${(e as Error)?.message ?? e}`);
    }
    wasm.setup();
    return new MeshBool(wasm);
  }

  /** The space taken by any of the solids, as one mesh. */
  union(...meshes: Mesh[]): Mesh {
    return this.combine("union", "union", meshes);
  }

  /** The first solid without the space taken by any of the others. */
  subtract(mesh: Mesh, ...cutters: Mesh[]): Mesh {
    return this.combine("subtract", "difference", [mesh, ...cutters]);
  }

  /** The space taken by all of the solids at once; a mesh with no faces if there is none. */
  intersect(...meshes: Mesh[]): Mesh {
    return this.combine("intersect", "intersection", meshes);
  }

  /** Cuts a solid along a plane into two solids: the part the plane's normal points to (`front`) and the rest. Either may have no faces. */
  split(mesh: Mesh, plane: Plane): { front: Mesh; back: Mesh } {
    const all: WasmSolid[] = [];
    try {
      const { x, y, z } = plane.normal as Vec3;
      all.push(this.solid(mesh, "split", "the mesh"));
      const [front, back] = all[0].splitByPlane([x, y, z], -plane.d);
      all.push(front, back);
      return { front: read(front), back: read(back) };
    } finally {
      for (const s of all) s.delete();
    }
  }

  private combine(call: string, op: "union" | "difference" | "intersection", meshes: Mesh[]): Mesh {
    if (!meshes.length) return new Mesh();
    const all: WasmSolid[] = [];     // WebAssembly memory: not garbage-collected
    try {
      meshes.forEach((m, i) => all.push(this.solid(m, call, `mesh ${i + 1} of ${meshes.length}`)));
      const result = this.wasm.Manifold[op]([...all]);
      all.push(result);
      return read(result);
    } finally {
      for (const s of all) s.delete();
    }
  }

  private solid(mesh: Mesh, call: string, which: string): WasmSolid {
    const at = new Map<number, number>();
    const vertProperties = new Float64Array(mesh.nodeCount * 3);
    for (const n of mesh.nodes()) {
      const { x, y, z } = n.position, i = at.size;
      vertProperties.set([x, y, z], i * 3);
      at.set(n.id, i);
    }
    const triVerts = Uint32Array.from(mesh.indices, (id) => at.get(id)!);
    // Faces that touch but don't share their corners (an STL, a loft's seam) are joined.
    const input = new this.wasm.Mesh64({ numProp: 3, vertProperties, triVerts }).merge();
    let solid: WasmSolid;
    try {
      solid = new this.wasm.Manifold(input);
    } catch (e) {
      const { issues, counts: { boundaryEdges } } = mesh.validate();
      if (boundaryEdges) issues.unshift(`${boundaryEdges} open edges`);
      throw new Error(`MeshBool.${call}: ${which} is not a solid: ${issues.join("; ") || (e as Error).message}`);
    }
    if (signedVolume(mesh) < 0) {
      solid.delete();
      throw new Error(`MeshBool.${call}: ${which} is inside-out, its faces point inward: MeshTransform.flipFaces(mesh)`);
    }
    return solid;
  }
}

function read(solid: WasmSolid): Mesh {
  const { numProp, vertProperties, triVerts } = solid.getMesh64();
  if (numProp !== 3) throw new Error(`MeshBool: expected positions only, got ${numProp} values a vertex`);
  return new Mesh(vertProperties, triVerts);
}

function signedVolume(mesh: Mesh): number {
  const p = mesh.positions, ix = mesh.indices;
  let v = 0;
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1])
      + p[a + 1] * (p[b + 2] * p[c] - p[b] * p[c + 2])
      + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return v / 6;
}
