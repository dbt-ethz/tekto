/**
 * A named, coloured mesh on a layer: what the mesh formats that keep objects apart (GLB, 3dm,
 * STEP) write and read, and what `scene.toMeshParts()` gives.
 */
import type { Mesh } from "../kernel/geometry/mesh/Mesh";

/**
 * One object of a mesh file: a `Mesh` with the name, layer and look it has there. Everything but
 * `mesh` is optional. `color` is CSS hex; `opacity`, `metalness` and `roughness` are 0..1.
 */
export interface MeshPart {
  mesh: Mesh;
  name?: string;
  layer?: string;
  color?: string;
  opacity?: number;
  metalness?: number;
  roughness?: number;
  /** Shaded facet by facet: the file then gets no smoothed normals. */
  flatShading?: boolean;
  doubleSided?: boolean;
}

/** What the mesh writers take: a mesh, a part, or a list of either. */
export type MeshPartInput = Mesh | MeshPart | readonly (Mesh | MeshPart)[];

/** The input as parts without the empty ones; throws on a coordinate that is not a number. Internal. */
export function toParts(input: MeshPartInput, caller: string): MeshPart[] {
  const list = (Array.isArray(input) ? input : [input]) as (Mesh | MeshPart)[];
  const parts = list.map((p): MeshPart => ("mesh" in p ? p : { mesh: p })).filter((p) => p.mesh.faceCount > 0);
  if (parts.length === 0) throw new Error(`${caller}: nothing to write: no mesh with a face`);
  parts.forEach((p, i) => {
    const { positions, indices } = p.mesh;
    for (const n of indices) {
      const o = n * 3;
      if (!Number.isFinite(positions[o] + positions[o + 1] + positions[o + 2])) {
        throw new Error(`${caller}: mesh ${i}${p.name ? ` ("${p.name}")` : ""} has a non-finite coordinate at node ${n}`);
      }
    }
  });
  return parts;
}
