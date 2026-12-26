import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { ContourMaterial, featureEdges } from "../src/viewer/three/featureEdges";

const segments = (g: THREE.BufferGeometry): string[] => {
  const p = g.getAttribute("position"), out: string[] = [];
  const at = (i: number) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => (Math.round(v * 1e3) / 1e3 + 0).toFixed(3)).join(",");
  for (let i = 0; i < p.count; i += 2) out.push([at(i), at(i + 1)].sort().join(" "));
  return out.sort();
};

describe("featureEdges", () => {
  const shapes: Record<string, THREE.BufferGeometry> = {
    box: new THREE.BoxGeometry(4, 3, 0.02),
    cylinder: new THREE.CylinderGeometry(1, 1, 3, 24),
    open: new THREE.CylinderGeometry(1, 1, 3, 24, 1, true),
    sphere: new THREE.SphereGeometry(1, 16, 12),
    unwelded: new THREE.TorusGeometry(2, 0.5, 8, 24).toNonIndexed(),
  };
  for (const [name, geo] of Object.entries(shapes)) {
    it(`finds the creases EdgesGeometry finds: ${name}`, () => {
      expect(segments(featureEdges(geo, 30).creases)).toEqual(segments(new THREE.EdgesGeometry(geo, 30)));
    });
  }

  it("a flat-sided part has no contours: its creases are its outline", () => {
    expect(featureEdges(shapes.box, 30).contours).toBeNull();
  });

  it("a cylinder's contours are its upright edges, each with the normals of both sides", () => {
    const c = featureEdges(shapes.cylinder, 30).contours!;
    expect(c.getAttribute("position").count).toBe(24 * 2);
    const a = c.getAttribute("faceA"), b = c.getAttribute("faceB");
    for (let i = 0; i < a.count; i++) {
      const dot = a.getX(i) * b.getX(i) + a.getY(i) * b.getY(i) + a.getZ(i) * b.getZ(i);
      expect(dot).toBeCloseTo(Math.cos(Math.PI / 12), 5);
    }
  });

  it("a cloned contour material still draws contours", () => {
    const m = new ContourMaterial({ color: 0x112233 }).clone();
    expect(m).toBeInstanceOf(ContourMaterial);
    expect(m.customProgramCacheKey()).toBe("tekto-contour");
    const shader = { vertexShader: "#include <project_vertex>" };
    m.onBeforeCompile(shader);
    expect(shader.vertexShader).toContain("faceA");
  });
});
