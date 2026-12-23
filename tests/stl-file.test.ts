/**
 * STL both ways, checked against three.js' own STLLoader and STLExporter.
 */
import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { STLExporter } from "three/examples/jsm/exporters/STLExporter.js";
import { Mesh, MeshFactory, StlFile } from "../src/core";

describe("StlFile", () => {
  it("writes a solid that reads back closed, with its volume", () => {
    const sphere = MeshFactory.sphere(0.7, 24, 12);
    const bytes = StlFile.serialize(sphere, { scale: 1000 });
    expect(bytes.length).toBe(84 + 50 * sphere.triangleCount);
    const back = StlFile.parse(bytes, { scale: 0.001 });
    expect(back.nodeCount).toBe(sphere.nodeCount);
    expect(back.boundaryEdges()).toHaveLength(0);
    expect(back.validate().issues).toEqual([]);
    expect(back.volume()).toBeCloseTo(sphere.volume(), 6);
  });

  it("three.js reads what it writes: positions, facet normals", () => {
    const geo = new STLLoader().parse(StlFile.serialize(MeshFactory.box(2, 4, 6)).buffer);
    expect(geo.getAttribute("position").count).toBe(36);
    geo.computeBoundingBox();
    const size = geo.boundingBox!.getSize(new THREE.Vector3());
    expect(size.toArray()).toEqual([2, 4, 6]);
    const n = geo.getAttribute("normal"), p = geo.getAttribute("position");
    for (let i = 0; i < n.count; i++) {     // outward: every normal points away from the centre
      expect(n.getX(i) * p.getX(i) + n.getY(i) * p.getY(i) + n.getZ(i) * p.getZ(i)).toBeGreaterThan(0.9);
    }
  });

  it("reads three.js' binary and ASCII files", () => {
    const geo = new THREE.BoxGeometry(1, 2, 3);
    const obj = new THREE.Mesh(geo);
    const ascii = new STLExporter().parse(obj, { binary: false });
    const binary = new STLExporter().parse(obj, { binary: true });
    for (const data of [ascii, new TextEncoder().encode(ascii), new Uint8Array(binary.buffer as ArrayBuffer)]) {
      const mesh = StlFile.parse(data);
      expect([mesh.nodeCount, mesh.faceCount]).toEqual([8, 12]);
      expect(mesh.volume()).toBeCloseTo(6, 6);
    }
  });

  it("a binary file whose header begins with solid is still binary", () => {
    const bytes = StlFile.serialize(MeshFactory.box(1, 1, 1));
    bytes.set(new TextEncoder().encode("solid facet from some CAD "));
    expect(StlFile.parse(bytes).faceCount).toBe(12);
  });

  it("stands a Y-up model upright, and joins several meshes", () => {
    const tower = MeshFactory.box(1, 5, 1), other = MeshFactory.box(1, 5, 1);
    other.translate(4, 0, 0);
    const b = StlFile.parse(StlFile.serialize([tower, { mesh: other, name: "b" }], { up: "y" })).bounds();
    expect([b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z]).toEqual([5, 1, 5]);
    expect(StlFile.parse(StlFile.serialize(tower, { up: "y" })).volume()).toBeCloseTo(5, 6);   // turned, not mirrored
  });

  it("says what is wrong", () => {
    expect(() => StlFile.parse(new Uint8Array(10))).toThrow(/too few/);
    expect(() => StlFile.parse(StlFile.serialize(MeshFactory.box(1, 1, 1)).slice(0, 200))).toThrow(/12 triangles announced/);
    expect(() => StlFile.serialize(new Mesh())).toThrow(/nothing to write/);
    const bad = MeshFactory.box(1, 1, 1);
    bad.positions[0] = NaN;
    expect(() => StlFile.serialize(bad)).toThrow(/non-finite/);
    expect(() => StlFile.serialize(MeshFactory.box(1, 1, 1), { scale: 0 })).toThrow(/scale/);
  });
});
