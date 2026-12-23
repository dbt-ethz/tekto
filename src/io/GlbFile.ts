/**
 * Tekto IO: GLB, the one-file form of glTF 2.0, for Blender, game engines, viewers and phones.
 *
 * glTF is Y-up and in metres; both functions take `up`, the axis that is up in *your* model, and
 * turn the coordinates accordingly.
 */
import { Mesh } from "../kernel/geometry/mesh/Mesh";
import { Mat4, Vec3 } from "../kernel/math/vectors";
import { colorMaterial } from "./index";
import { toParts, type MeshPart, type MeshPartInput } from "./MeshPart";

const MAGIC = 0x46546c67, JSON_CHUNK = 0x4e4f534a, BIN_CHUNK = 0x004e4942;
const FLOAT = 5126, UINT32 = 5125, UINT16 = 5123;
const DEFAULT_METALNESS = 0, DEFAULT_ROUGHNESS = 0.65;   // as `VisualStyle` in Studio light

/**
 * Which way is up in the model outside the file (`"y"`: a `sketch()`, `MeshFactory`; `"z"`: an
 * `appShell()`, BIM, CAD), and a factor to its unit: `serialize` multiplies by `scale` to get
 * metres (0.001 for a model in millimetres), `parse` multiplies the file's metres by it.
 */
export interface GlbOptions { up: "y" | "z"; scale?: number }

/**
 * GLB (binary glTF 2.0) to and from mesh parts: names, layers, colours, opacity, metalness and
 * roughness, normals, uvs and vertex colours both ways. A layer is a node with its parts under it.
 *
 *   download(GlbFile.serialize(app.scene.toMeshParts(), { up: "z" }), "model.glb");
 *   for (const p of GlbFile.parse(bytes, { up: "z" }).parts) scene.addMesh(p.mesh, { color: p.color, layer: p.layer });
 */
export const GlbFile = {
  /** Meshes as one GLB. Polygon faces are written as triangles; positions as 32-bit floats, so move a model with site coordinates near the origin first. */
  serialize(input: MeshPartInput, options: GlbOptions): Uint8Array<ArrayBuffer> {
    const { zUp, scale } = check(options, "GlbFile.serialize");
    const parts = toParts(input, "GlbFile.serialize");
    const buffers: Uint8Array[] = [];
    let length = 0;
    const bufferViews: object[] = [], accessors: object[] = [], meshes: object[] = [];
    const nodes: { name?: string; mesh?: number; children?: number[] }[] = [];
    const roots: number[] = [];
    const add = (data: Float32Array | Uint32Array | Uint16Array, componentType: number, type: string, size: number, target: number, extra: object = {}): number => {
      const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      bufferViews.push({ buffer: 0, byteOffset: length, byteLength: bytes.length, target });
      accessors.push({ bufferView: bufferViews.length - 1, componentType, count: data.length / size, type, ...extra });
      buffers.push(bytes);
      length += bytes.length;
      const pad = (4 - (length % 4)) % 4;
      if (pad) { buffers.push(new Uint8Array(pad)); length += pad; }
      return accessors.length - 1;
    };

    const materials: object[] = [], materialIndex = new Map<string, number>();
    const materialOf = (p: MeshPart): number => {
      const opacity = p.opacity ?? 1;
      const { name, color } = colorMaterial(p.color ?? "#cccccc", opacity);
      const rgb = p.mesh.colors ? [1, 1, 1] : hexToLinear(color as string);   // vertex colours replace the part's
      const material = {
        name: p.mesh.colors ? "vertex_colors" : name,
        pbrMetallicRoughness: {
          baseColorFactor: [...rgb, opacity],
          metallicFactor: p.metalness ?? DEFAULT_METALNESS,
          roughnessFactor: p.roughness ?? DEFAULT_ROUGHNESS,
        },
        ...(opacity < 1 ? { alphaMode: "BLEND" } : {}),
        ...(p.doubleSided ? { doubleSided: true } : {}),
      };
      const key = JSON.stringify(material);
      let i = materialIndex.get(key);
      if (i === undefined) { i = materials.push(material) - 1; materialIndex.set(key, i); }
      return i;
    };

    const layerNode = new Map<string, { children: number[] }>();
    for (const p of parts) {
      const d = p.mesh.toMeshData();
      const turn = (a: Float32Array, k: number) => {
        for (let i = 0; i < a.length; i += 3) {
          const x = a[i] * k, y = a[i + 1] * k, z = a[i + 2] * k;
          a[i] = x; a[i + 1] = zUp ? z : y; a[i + 2] = zUp ? -y : z;
        }
        return a;
      };
      const positions = turn(d.positions, scale);
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      positions.forEach((v, i) => { min[i % 3] = Math.min(min[i % 3], v); max[i % 3] = Math.max(max[i % 3], v); });
      const attributes: Record<string, number> = { POSITION: add(positions, FLOAT, "VEC3", 3, 34962, { min, max }) };
      if (!p.flatShading) attributes.NORMAL = add(unitNormals(turn(d.normals, 1)), FLOAT, "VEC3", 3, 34962);
      if (d.uvs) attributes.TEXCOORD_0 = add(d.uvs, FLOAT, "VEC2", 2, 34962);
      if (d.colors) attributes.COLOR_0 = add(d.colors, FLOAT, "VEC4", 4, 34962);
      const small = positions.length / 3 < 65535;
      const indices = small ? add(Uint16Array.from(d.indices), UINT16, "SCALAR", 1, 34963) : add(d.indices, UINT32, "SCALAR", 1, 34963);
      meshes.push({ ...(p.name ? { name: p.name } : {}), primitives: [{ attributes, indices, material: materialOf(p) }] });
      const node = nodes.push({ ...(p.name ? { name: p.name } : {}), mesh: meshes.length - 1 }) - 1;
      if (!p.layer) { roots.push(node); continue; }
      let layer = layerNode.get(p.layer);
      if (!layer) {
        layer = { children: [] };
        layerNode.set(p.layer, layer);
        roots.push(nodes.push({ name: p.layer, children: layer.children }) - 1);
      }
      layer.children.push(node);
    }

    const json = new TextEncoder().encode(JSON.stringify({
      asset: { version: "2.0", generator: "tekto" },
      scene: 0, scenes: [{ nodes: roots }], nodes, meshes, materials, accessors, bufferViews,
      buffers: [{ byteLength: length }],
    }));
    const jsonLength = Math.ceil(json.length / 4) * 4;
    const out = new Uint8Array(12 + 8 + jsonLength + 8 + length);
    const view = new DataView(out.buffer);
    [MAGIC, 2, out.length, jsonLength, JSON_CHUNK].forEach((v, i) => view.setUint32(i * 4, v, true));
    out.fill(0x20, 20, 20 + jsonLength);
    out.set(json, 20);
    view.setUint32(20 + jsonLength, length, true);
    view.setUint32(24 + jsonLength, BIN_CHUNK, true);
    let at = 28 + jsonLength;
    for (const b of buffers) { out.set(b, at); at += b.length; }
    return out;
  },

  /**
   * The meshes of a GLB as parts, placed as in the file's scene (node transforms applied; one
   * part per primitive). A part's `layer` is the name of the node above it, when that node holds
   * no mesh itself. Nodes are kept as in the file: a hard edge has two nodes per corner, so join
   * them with `MeshCleanup.mergeIdenticalVertices` before editing or measuring a solid.
   *
   * Read: triangles, strips and fans, uncompressed. Left out, each named in `warnings`: textures
   * (a material's plain colour stays), points and lines, skins, morph targets and animations (the
   * mesh comes in its rest shape). Throws on what it cannot read at all: Draco or meshopt
   * compression, sparse accessors, data in a second file, a `.gltf` with its `.bin` beside it.
   */
  parse(data: ArrayBuffer | Uint8Array, options: GlbOptions): { parts: MeshPart[]; warnings: string[] } {
    const { zUp, scale } = check(options, "GlbFile.parse");
    const { json, bin } = chunks(data instanceof Uint8Array ? data : new Uint8Array(data));
    const warnings = new Set<string>();
    const cannot = (json.extensionsRequired ?? []).filter((e: string) => !HARMLESS.has(e));
    if (cannot.length) throw new Error(`GlbFile.parse: the file needs ${cannot.join(", ")}, which tekto does not read; export it without compression`);
    if (json.animations?.length) warnings.add("animations left out");
    if (json.textures?.length) warnings.add("textures left out");

    const parts: MeshPart[] = [];
    const visit = (index: number, above: Mat4, layer: string | undefined, seen: Set<number>) => {
      if (seen.has(index)) throw new Error(`GlbFile.parse: node ${index} is its own ancestor`);
      const node = json.nodes?.[index];
      if (!node) throw new Error(`GlbFile.parse: there is no node ${index}`);
      const world = above.multiply(nodeMatrix(node));
      if (node.skin !== undefined) warnings.add("skins left out (rest shape)");
      if (node.mesh !== undefined) {
        const mesh = json.meshes[node.mesh];
        (mesh.primitives as any[]).forEach((prim, k) => {
          const mode = prim.mode ?? 4;
          if (mode < 4) { warnings.add(mode === 0 ? "points left out" : "lines left out"); return; }
          if (prim.targets) warnings.add("morph targets left out (rest shape)");
          const name = node.name ?? mesh.name;
          parts.push({
            mesh: readPrimitive(json, bin, prim, mode, world, zUp, scale),
            ...(name ? { name: mesh.primitives.length > 1 ? `${name}_${k}` : name } : {}),
            ...(layer ? { layer } : {}),
            ...lookOf(json.materials?.[prim.material], prim.attributes.NORMAL === undefined),
          });
        });
      }
      const inside = new Set(seen).add(index);
      const next = node.mesh === undefined ? node.name ?? layer : layer;
      for (const c of node.children ?? []) visit(c, world, next, inside);
    };
    const roots: number[] = json.scenes?.[json.scene ?? 0]?.nodes ?? [];
    for (const r of roots) visit(r, Mat4.identity(), undefined, new Set());
    return { parts, warnings: [...warnings] };
  },
};

/** Extensions a file may "require" that change nothing tekto reads. */
const HARMLESS = new Set(["KHR_mesh_quantization", "KHR_texture_transform", "KHR_materials_unlit", "KHR_materials_transmission",
  "KHR_materials_ior", "KHR_materials_clearcoat", "KHR_materials_emissive_strength", "KHR_materials_specular", "KHR_lights_punctual"]);

function check(options: GlbOptions, caller: string): { zUp: boolean; scale: number } {
  const { up, scale = 1 } = options ?? {};
  if (up !== "y" && up !== "z") throw new Error(`${caller}: say which way is up in the model: { up: "y" } (a sketch, MeshFactory) or { up: "z" } (appShell, BIM, CAD)`);
  if (!(Number.isFinite(scale) && scale > 0)) throw new Error(`${caller}: scale must be a positive number, got ${scale}`);
  return { zUp: up === "z", scale };
}

function chunks(bytes: Uint8Array): { json: any; bin: Uint8Array | null } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 20 || view.getUint32(0, true) !== MAGIC) {
    throw new Error(bytes[0] === 0x7b
      ? "GlbFile.parse: this is a .gltf (JSON with its data beside it); export it as .glb"
      : "GlbFile.parse: not a GLB file");
  }
  if (view.getUint32(4, true) !== 2) throw new Error(`GlbFile.parse: glTF ${view.getUint32(4, true)}, only 2.0 is read`);
  let json: any = null, bin: Uint8Array | null = null;
  for (let at = 12; at + 8 <= bytes.length;) {
    const length = view.getUint32(at, true), type = view.getUint32(at + 4, true);
    if (at + 8 + length > bytes.length) throw new Error("GlbFile.parse: the file is cut off");
    const body = bytes.subarray(at + 8, at + 8 + length);
    if (type === JSON_CHUNK) json = JSON.parse(new TextDecoder().decode(body));
    else if (type === BIN_CHUNK && !bin) bin = body;
    at += 8 + length;
  }
  if (!json) throw new Error("GlbFile.parse: no JSON chunk");
  return { json, bin };
}

const COMPONENTS: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const READERS: Record<number, { size: number; get: (v: DataView, o: number) => number; max: number }> = {
  5120: { size: 1, get: (v, o) => v.getInt8(o), max: 127 },
  5121: { size: 1, get: (v, o) => v.getUint8(o), max: 255 },
  5122: { size: 2, get: (v, o) => v.getInt16(o, true), max: 32767 },
  5123: { size: 2, get: (v, o) => v.getUint16(o, true), max: 65535 },
  5125: { size: 4, get: (v, o) => v.getUint32(o, true), max: 4294967295 },
  5126: { size: 4, get: (v, o) => v.getFloat32(o, true), max: 1 },
};

/** An accessor's numbers, whatever they are stored as. */
function read(json: any, bin: Uint8Array | null, index: number): { values: Float64Array; size: number } {
  const a = json.accessors?.[index];
  if (!a) throw new Error(`GlbFile.parse: there is no accessor ${index}`);
  if (a.sparse) throw new Error("GlbFile.parse: sparse accessors are not read");
  const size = COMPONENTS[a.type], reader = READERS[a.componentType];
  if (!size || !reader) throw new Error(`GlbFile.parse: accessor ${index} is ${a.type} of ${a.componentType}`);
  const values = new Float64Array(a.count * size);
  if (a.bufferView === undefined) return { values, size };   // the spec: all zeros
  const bv = json.bufferViews[a.bufferView];
  if (bv.buffer !== 0 || json.buffers[0].uri !== undefined || !bin) throw new Error("GlbFile.parse: the data is in another file; export it as one .glb");
  const start = (bv.byteOffset ?? 0) + (a.byteOffset ?? 0), stride = bv.byteStride ?? size * reader.size;
  if (a.count && start + (a.count - 1) * stride + size * reader.size > bin.length) throw new Error(`GlbFile.parse: accessor ${index} reaches past the data`);
  const view = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  for (let i = 0; i < a.count; i++) {
    for (let k = 0; k < size; k++) {
      const v = reader.get(view, start + i * stride + k * reader.size);
      values[i * size + k] = a.normalized ? Math.max(v / reader.max, -1) : v;
    }
  }
  return { values, size };
}

function readPrimitive(json: any, bin: Uint8Array | null, prim: any, mode: number, world: Mat4, zUp: boolean, scale: number): Mesh {
  const positions = read(json, bin, prim.attributes.POSITION).values;
  const count = positions.length / 3;
  const list = prim.indices === undefined ? Float64Array.from({ length: count }, (_, i) => i) : read(json, bin, prim.indices).values;
  const m = world.m;
  // The normal matrix (cofactors: the inverse transpose, up to length) and whether the transform mirrors.
  const [a, b, c, d, e, f, g, h, i] = [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]];
  const n = [e * i - f * h, f * g - d * i, d * h - e * g, c * h - b * i, a * i - c * g, b * g - a * h, b * f - c * e, c * d - a * f, a * e - b * d];
  const mirrored = a * n[0] + b * n[1] + c * n[2] < 0;

  const tris: number[] = [];
  const tri = (p: number, q: number, r: number) => {
    if (p === q || q === r || r === p) return;
    if (Math.max(p, q, r) >= count) throw new Error(`GlbFile.parse: a triangle names vertex ${Math.max(p, q, r)} of ${count}`);
    if (mirrored) tris.push(p, r, q); else tris.push(p, q, r);
  };
  if (mode === 4) for (let t = 0; t + 2 < list.length; t += 3) tri(list[t], list[t + 1], list[t + 2]);
  else if (mode === 5) for (let t = 0; t + 2 < list.length; t++) { if (t % 2) tri(list[t + 1], list[t], list[t + 2]); else tri(list[t], list[t + 1], list[t + 2]); }
  else for (let t = 1; t + 1 < list.length; t++) tri(list[0], list[t], list[t + 1]);

  for (let k = 0; k < positions.length; k += 3) {
    const x = positions[k], y = positions[k + 1], z = positions[k + 2];
    const X = (a * x + b * y + c * z + m[12]) * scale, Y = (d * x + e * y + f * z + m[13]) * scale, Z = (g * x + h * y + i * z + m[14]) * scale;
    positions[k] = X; positions[k + 1] = zUp ? -Z : Y; positions[k + 2] = zUp ? Y : Z;
  }
  let normals: Float32Array | undefined;
  if (prim.attributes.NORMAL !== undefined) {
    const s = mirrored ? -1 : 1;
    normals = Float32Array.from(read(json, bin, prim.attributes.NORMAL).values);
    for (let k = 0; k < normals.length; k += 3) {
      const x = normals[k] * s, y = normals[k + 1] * s, z = normals[k + 2] * s;
      const X = n[0] * x + n[1] * y + n[2] * z, Y = n[3] * x + n[4] * y + n[5] * z, Z = n[6] * x + n[7] * y + n[8] * z;
      normals[k] = X; normals[k + 1] = zUp ? -Z : Y; normals[k + 2] = zUp ? Y : Z;
    }
    unitNormals(normals);
  }
  const uvs = prim.attributes.TEXCOORD_0 === undefined ? undefined : read(json, bin, prim.attributes.TEXCOORD_0).values;
  let colors: Float32Array | undefined;
  if (prim.attributes.COLOR_0 !== undefined) {
    const { values, size } = read(json, bin, prim.attributes.COLOR_0);
    colors = new Float32Array(count * 4).fill(1);
    for (let v = 0; v < count; v++) for (let k = 0; k < size; k++) colors[v * 4 + k] = values[v * size + k];
  }
  return new Mesh(positions, tris, normals, uvs, colors);
}

function nodeMatrix(node: any): Mat4 {
  if (node.matrix) return new Mat4(Float64Array.from(node.matrix));
  const [x, y, z, w] = node.rotation ?? [0, 0, 0, 1], [sx, sy, sz] = node.scale ?? [1, 1, 1], [tx, ty, tz] = node.translation ?? [0, 0, 0];
  return new Mat4(Float64Array.from([
    (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
    tx, ty, tz, 1,
  ]));
}

function lookOf(material: any, noNormals: boolean): Omit<MeshPart, "mesh"> {
  const pbr = material?.pbrMetallicRoughness ?? {};
  const [r, g, b, alpha] = pbr.baseColorFactor ?? [1, 1, 1, 1];
  return {
    color: "#" + [r, g, b].map((v: number) => Math.round(toSrgb(v) * 255).toString(16).padStart(2, "0")).join(""),
    opacity: (material?.alphaMode ?? "OPAQUE") === "BLEND" ? alpha : 1,
    // A material that leaves these out is a metal of roughness 1 by the spec; no material at all says nothing.
    ...(material ? { metalness: pbr.metallicFactor ?? 1, roughness: pbr.roughnessFactor ?? 1 } : {}),
    ...(noNormals ? { flatShading: true } : {}),
    ...(material?.doubleSided ? { doubleSided: true } : {}),
  };
}

/** glTF asks for unit normals; a node without a face has none. */
function unitNormals(a: Float32Array): Float32Array {
  for (let i = 0; i < a.length; i += 3) {
    const v = new Vec3(a[i], a[i + 1], a[i + 2]), l = v.len();
    if (l > 1e-12) { a[i] = v.x / l; a[i + 1] = v.y / l; a[i + 2] = v.z / l; }
    else { a[i] = 0; a[i + 1] = 1; a[i + 2] = 0; }
  }
  return a;
}

const toSrgb = (v: number) => { const c = Math.min(1, Math.max(0, v)); return c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055; };
function hexToLinear(hex: string): number[] {
  const h = hex.replace("#", ""), full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}
