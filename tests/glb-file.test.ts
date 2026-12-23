/**
 * GLB both ways, checked against three.js' own GLTFLoader and against files put together by hand.
 */
import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { GlbFile, Mesh, MeshFactory, Scene, Vec3, type MeshPart } from "../src/core";

const size = (m: Mesh) => { const b = m.bounds(); return [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z].map((v) => +v.toFixed(5)); };

/** A GLB from its JSON and binary data. */
function glb(json: object, bin: Uint8Array): Uint8Array {
  let text = JSON.stringify({ asset: { version: "2.0" }, ...json });
  while (text.length % 4) text += " ";
  const out = new Uint8Array(28 + text.length + bin.length), v = new DataView(out.buffer);
  [0x46546c67, 2, out.length, text.length, 0x4e4f534a].forEach((n, i) => v.setUint32(i * 4, n, true));
  out.set(new TextEncoder().encode(text), 20);
  v.setUint32(20 + text.length, bin.length, true);
  v.setUint32(24 + text.length, 0x004e4942, true);
  out.set(bin, 28 + text.length);
  return out;
}

/** One triangle (0,0,0) (1,0,0) (0,1,0) under `node`. */
const triangle = (node: object, extra: object = {}) => glb({
  scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, ...node }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
  accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: "VEC3" }],
  bufferViews: [{ buffer: 0, byteLength: 36 }], buffers: [{ byteLength: 36 }], ...extra,
}, new Uint8Array(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer));

describe("GlbFile", () => {
  it("keeps names, layers and looks, and the solid itself", () => {
    const parts: MeshPart[] = [
      { mesh: MeshFactory.box(1, 2, 3), name: "slab", layer: "concrete", color: "#c9b79c", roughness: 0.9 },
      { mesh: MeshFactory.sphere(1, 16, 8), name: "lamp", layer: "glass", color: "#9cc8e8", opacity: 0.4, metalness: 0.2, doubleSided: true },
      { mesh: MeshFactory.box(1, 1, 1), name: "loose", color: "#ff0000", flatShading: true },
    ];
    for (const up of ["y", "z"] as const) {
      const { parts: back, warnings } = GlbFile.parse(GlbFile.serialize(parts, { up }), { up });
      expect(warnings).toEqual([]);
      const by = (name: string) => back.find((p) => p.name === name)!;
      expect(by("slab")).toMatchObject({ layer: "concrete", color: "#c9b79c", roughness: 0.9, metalness: 0, opacity: 1 });
      expect(by("lamp")).toMatchObject({ layer: "glass", color: "#9cc8e8", opacity: 0.4, metalness: 0.2, doubleSided: true });
      expect(by("loose")).toMatchObject({ color: "#ff0000", flatShading: true });
      expect(by("loose").layer).toBeUndefined();
      expect(size(by("slab").mesh)).toEqual([1, 2, 3]);
      expect(by("slab").mesh.volume()).toBeCloseTo(6, 5);
    }
  });

  it("a Z-up model stands up in the file, and its unit becomes metres", () => {
    const post = MeshFactory.box(100, 200, 3000);          // mm, 3 m tall in z
    const bytes = GlbFile.serialize(post, { up: "z", scale: 0.001 });
    expect(size(GlbFile.parse(bytes, { up: "y" }).parts[0].mesh)).toEqual([0.1, 3, 0.2]);
    const back = GlbFile.parse(bytes, { up: "z", scale: 1000 }).parts[0].mesh;
    expect(size(back)).toEqual([100, 200, 3000]);
    expect(back.volume()).toBeCloseTo(6e7, -1);
  });

  it("three.js reads what it writes", async () => {
    const vivid = new Mesh([0, 0, 0, 1, 0, 0, 0, 0, 1], [0, 1, 2], undefined, [0, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]);
    const bytes = GlbFile.serialize([
      { mesh: MeshFactory.box(1, 2, 3), name: "wall", layer: "walls", color: "#c9b79c", opacity: 0.5 }, { mesh: vivid, name: "vivid" },
    ], { up: "z" });
    const gltf = await new GLTFLoader().parseAsync(bytes.buffer, "");
    const wall = gltf.scene.getObjectByName("wall") as THREE.Mesh;
    expect(wall.parent!.name).toBe("walls");
    const material = wall.material as THREE.MeshStandardMaterial;
    expect("#" + material.color.getHexString()).toBe("#c9b79c");
    expect([material.opacity, material.transparent]).toEqual([0.5, true]);
    expect(new THREE.Box3().setFromObject(wall).getSize(new THREE.Vector3()).toArray()).toEqual([1, 3, 2]);   // z up → y up
    const n = wall.geometry.getAttribute("normal"), p = wall.geometry.getAttribute("position");
    for (let i = 0; i < n.count; i++) expect(n.getX(i) * p.getX(i) + n.getY(i) * p.getY(i) + n.getZ(i) * p.getZ(i)).toBeGreaterThan(0);
    const v = gltf.scene.getObjectByName("vivid") as THREE.Mesh;
    expect(Array.from(v.geometry.getAttribute("color").array)).toEqual([1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]);
    expect(Array.from(v.geometry.getAttribute("uv").array)).toEqual([0, 0, 1, 0, 0, 1]);
  });

  it("applies the transforms of a file's nodes; a mirrored part stays the right way out", () => {
    const at = (node: object) => GlbFile.parse(triangle(node), { up: "y" }).parts[0].mesh;
    const h = Math.SQRT1_2;
    const turned = at({ translation: [10, 0, 0], rotation: [0, 0, h, h], scale: [2, 1, 1] });   // a quarter turn about z
    expect(turned.getPosition(1).sub(new Vec3(10, 2, 0)).len()).toBeLessThan(1e-9);
    expect(turned.getPosition(2).sub(new Vec3(9, 0, 0)).len()).toBeLessThan(1e-9);
    expect(turned.normals[2]).toBeCloseTo(1);
    expect(at({ scale: [-1, 1, 1] }).normals[2]).toBeCloseTo(1);
  });

  it("reads quantized positions with a stride", () => {
    const bin = new Uint8Array(new Int16Array([0, 0, 0, 0, 32767, 0, 0, 0, 0, 32767, 0, 0]).buffer);
    const file = glb({
      scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, scale: [4, 4, 4] }], extensionsRequired: ["KHR_mesh_quantization"],
      meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
      accessors: [{ bufferView: 0, componentType: 5122, normalized: true, count: 3, type: "VEC3" }],
      bufferViews: [{ buffer: 0, byteLength: 24, byteStride: 8 }], buffers: [{ byteLength: 24 }],
    }, bin);
    expect(size(GlbFile.parse(file, { up: "y" }).parts[0].mesh)).toEqual([4, 4, 0]);
  });

  it("says what it leaves out, and what it cannot read", () => {
    const r = GlbFile.parse(triangle({ skin: 0 }, { animations: [{}], textures: [{}] }), { up: "y" });
    expect(r.warnings).toEqual(["animations left out", "textures left out", "skins left out (rest shape)"]);
    expect(() => GlbFile.parse(triangle({}, { extensionsRequired: ["KHR_draco_mesh_compression"] }), { up: "y" })).toThrow(/KHR_draco_mesh_compression/);
    expect(() => GlbFile.parse(new TextEncoder().encode('{"asset":{"version":"2.0"},"scenes":[]}'), { up: "y" })).toThrow(/\.gltf/);
    expect(() => GlbFile.parse(triangle({}).slice(0, 90), { up: "y" })).toThrow(/cut off/);
    expect(() => GlbFile.serialize(MeshFactory.box(1, 1, 1), {} as any)).toThrow(/which way is up/);
  });

  it("scene.toMeshParts gives what is shown, where it is shown", () => {
    const scene = new Scene();
    const box = scene.addMesh(MeshFactory.box(1, 1, 1), { layer: "a", color: "#112233", label: "box" });
    scene.addMesh(MeshFactory.box(1, 1, 1), { visible: false });
    scene.addMesh(MeshFactory.box(1, 1, 1), { noExport: true });
    scene.addSegment(new Vec3(0, 0, 0), new Vec3(0, 0, 2), { tubeRadius: 0.1 });
    scene.withKey("blocks/k1", () => scene.addFlatMesh(MeshFactory.box(2, 2, 2).toMeshData()));
    scene.update(box.id, { transform: { position: new Vec3(5, 0, 0), scale: new Vec3(-2, 1, 1) } });
    const parts = scene.toMeshParts();
    expect(parts.map((p) => p.name)).toEqual(["box", "seg_4", "blocks/k1"]);
    expect(parts[0]).toMatchObject({ layer: "a", color: "#112233" });
    expect(size(parts[0].mesh)).toEqual([2, 1, 1]);
    expect((parts[0].mesh.bounds().min.x + parts[0].mesh.bounds().max.x) / 2).toBeCloseTo(5);
    expect(parts[0].mesh.volume()).toBeCloseTo(2);          // mirrored, and still outside out
    expect(box.mesh!.volume()).toBeCloseTo(1);              // the scene's own mesh is untouched
    expect(GlbFile.serialize(parts, { up: "z" }).length).toBeGreaterThan(1000);
  });
});
