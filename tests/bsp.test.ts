import { describe, it, expect } from "vitest";
import { Vec3 } from "../src/kernel/math/vectors";
import { BspTree, DepthOrder, polygonFromVertices, BspPolygon } from "../src/kernel/algo/BspTree";
import { Mesh } from "../src/kernel/geometry/mesh/Mesh";
import { MeshFactory } from "../src/kernel/geometry/mesh/MeshFactory";

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Build a unit cube [0,1]^3 as 12 triangles. */
function unitCubePolygons(): BspPolygon[] {
  const v = [
    new Vec3(0,0,0), new Vec3(1,0,0), new Vec3(1,1,0), new Vec3(0,1,0), // bottom z=0
    new Vec3(0,0,1), new Vec3(1,0,1), new Vec3(1,1,1), new Vec3(0,1,1), // top z=1
  ];
  // 6 faces, each as a quad (CCW from outside)
  const faces: [number,number,number,number][] = [
    [0,3,2,1], // bottom (z=0, normal -Z)
    [4,5,6,7], // top    (z=1, normal +Z)
    [0,1,5,4], // front  (y=0, normal -Y)
    [2,3,7,6], // back   (y=1, normal +Y)
    [0,4,7,3], // left   (x=0, normal -X)
    [1,2,6,5], // right  (x=1, normal +X)
  ];
  return faces.map(f => polygonFromVertices(f.map(i => v[i])));
}

/** Build a cube from mesh data (positions + indices). */
function unitCubeMesh(): { positions: Float32Array; indices: Uint32Array } {
  const v = [
    0,0,0, 1,0,0, 1,1,0, 0,1,0,
    0,0,1, 1,0,1, 1,1,1, 0,1,1,
  ];
  // Each face → 2 triangles (CCW from outside)
  const idx = [
    0,3,2, 0,2,1, // bottom -Z
    4,5,6, 4,6,7, // top +Z
    0,1,5, 0,5,4, // front -Y
    2,3,7, 2,7,6, // back +Y
    0,4,7, 0,7,3, // left -X
    1,2,6, 1,6,5, // right +X
  ];
  return { positions: new Float32Array(v), indices: new Uint32Array(idx) };
}

function cubeAt(cx: number, cy: number, cz: number, size: number): BspPolygon[] {
  const s = size / 2;
  const v = [
    new Vec3(cx-s,cy-s,cz-s), new Vec3(cx+s,cy-s,cz-s),
    new Vec3(cx+s,cy+s,cz-s), new Vec3(cx-s,cy+s,cz-s),
    new Vec3(cx-s,cy-s,cz+s), new Vec3(cx+s,cy-s,cz+s),
    new Vec3(cx+s,cy+s,cz+s), new Vec3(cx-s,cy+s,cz+s),
  ];
  const faces: [number,number,number,number][] = [
    [0,3,2,1], [4,5,6,7], [0,1,5,4], [2,3,7,6], [0,4,7,3], [1,2,6,5],
  ];
  return faces.map(f => polygonFromVertices(f.map(i => v[i])));
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe("BspTree", () => {

  describe("construction", () => {
    it("builds from polygons", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      expect(tree.root).not.toBeNull();
      const polys = tree.toPolygons();
      // Should have at least 6 polygons (may have more due to splits)
      expect(polys.length).toBeGreaterThanOrEqual(6);
    });

    it("builds from mesh data", () => {
      const { positions, indices } = unitCubeMesh();
      const tree = BspTree.fromMesh(positions, indices);
      expect(tree.root).not.toBeNull();
      expect(tree.toPolygons().length).toBeGreaterThanOrEqual(12);
    });

    it("handles empty input", () => {
      const tree = BspTree.fromPolygons([]);
      expect(tree.root).toBeNull();
      expect(tree.toPolygons()).toEqual([]);
    });
  });

  describe("point classification", () => {
    it("classifies points inside a cube", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      expect(tree.classifyPoint(new Vec3(0.5, 0.5, 0.5))).toBe("inside");
    });

    it("classifies points outside a cube", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      expect(tree.classifyPoint(new Vec3(2, 0.5, 0.5))).toBe("outside");
      expect(tree.classifyPoint(new Vec3(-1, 0.5, 0.5))).toBe("outside");
      expect(tree.classifyPoint(new Vec3(0.5, 0.5, 2))).toBe("outside");
    });

    it("classifies points on a face as 'on'", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      expect(tree.classifyPoint(new Vec3(0.5, 0.5, 0))).toBe("on");
      expect(tree.classifyPoint(new Vec3(0.5, 0.5, 1))).toBe("on");
    });
  });

  describe("clone and invert", () => {
    it("clone produces independent copy", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      const cloned = tree.clone();
      expect(cloned.toPolygons().length).toBe(tree.toPolygons().length);
      // Mutating original should not affect clone
      tree.invert();
      expect(cloned.classifyPoint(new Vec3(0.5, 0.5, 0.5))).toBe("inside");
    });

    it("invert flips inside/outside", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      tree.invert();
      expect(tree.classifyPoint(new Vec3(0.5, 0.5, 0.5))).toBe("outside");
      expect(tree.classifyPoint(new Vec3(2, 0.5, 0.5))).toBe("inside");
    });
  });

  describe("mesh roundtrip", () => {
    it("roundtrip preserves geometry", () => {
      const { positions, indices } = unitCubeMesh();
      const tree = BspTree.fromMesh(positions, indices);
      const out = tree.toMesh();
      // Should have valid triangles
      expect(out.indices.length).toBeGreaterThanOrEqual(12 * 3);
      expect(out.positions.length).toBeGreaterThanOrEqual(8 * 3);
      // All vertices should be in [0,1] range
      for (let i = 0; i < out.positions.length; i++) {
        expect(out.positions[i]).toBeGreaterThanOrEqual(-1e-4);
        expect(out.positions[i]).toBeLessThanOrEqual(1 + 1e-4);
      }
    });
  });

  describe("CSG operations", () => {
    it("union of two non-overlapping cubes has more polygons", () => {
      const a = BspTree.fromPolygons(cubeAt(0, 0, 0, 1));
      const b = BspTree.fromPolygons(cubeAt(3, 0, 0, 1));
      const result = BspTree.union(a, b);
      const polys = result.toPolygons();
      // Two separate cubes: should have polygons from both
      expect(polys.length).toBeGreaterThanOrEqual(12);
      // Points inside both original cubes should be inside the union
      expect(result.classifyPoint(new Vec3(0, 0, 0))).toBe("inside");
      expect(result.classifyPoint(new Vec3(3, 0, 0))).toBe("inside");
      // Point between them should be outside
      expect(result.classifyPoint(new Vec3(1.5, 0, 0))).toBe("outside");
    });

    it("union of overlapping cubes contains both", () => {
      const a = BspTree.fromPolygons(cubeAt(0, 0, 0, 2));
      const b = BspTree.fromPolygons(cubeAt(1, 0, 0, 2));
      const result = BspTree.union(a, b);
      // Points inside either cube should be inside the union
      expect(result.classifyPoint(new Vec3(-0.5, 0, 0))).toBe("inside");
      expect(result.classifyPoint(new Vec3(1.5, 0, 0))).toBe("inside");
      expect(result.classifyPoint(new Vec3(0.5, 0, 0))).toBe("inside");
      // Point clearly outside both
      expect(result.classifyPoint(new Vec3(5, 0, 0))).toBe("outside");
    });

    it("subtract removes volume", () => {
      const a = BspTree.fromPolygons(cubeAt(0, 0, 0, 2));
      const b = BspTree.fromPolygons(cubeAt(1, 0, 0, 2));
      const result = BspTree.subtract(a, b);
      // Point in A but not B → inside
      expect(result.classifyPoint(new Vec3(-0.8, 0, 0))).toBe("inside");
      // Point in overlap → outside (subtracted)
      expect(result.classifyPoint(new Vec3(0.5, 0, 0))).toBe("outside");
      // Point only in B → outside
      expect(result.classifyPoint(new Vec3(1.5, 0, 0))).toBe("outside");
    });

    it("intersect keeps only overlap", () => {
      const a = BspTree.fromPolygons(cubeAt(0, 0, 0, 2));
      const b = BspTree.fromPolygons(cubeAt(1, 0, 0, 2));
      const result = BspTree.intersect(a, b);
      // Point in overlap → inside
      expect(result.classifyPoint(new Vec3(0.5, 0, 0))).toBe("inside");
      // Point only in A → outside
      expect(result.classifyPoint(new Vec3(-0.8, 0, 0))).toBe("outside");
      // Point only in B → outside
      expect(result.classifyPoint(new Vec3(1.8, 0, 0))).toBe("outside");
    });
  });

  describe("traversal", () => {
    it("front-to-back visits all polygons", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      const total = tree.toPolygons().length;
      let visited = 0;
      tree.traverseFrontToBack(new Vec3(5, 5, 5), (polys) => { visited += polys.length; });
      expect(visited).toBe(total);
    });

    it("back-to-front visits all polygons", () => {
      const tree = BspTree.fromPolygons(unitCubePolygons());
      const total = tree.toPolygons().length;
      let visited = 0;
      tree.traverseBackToFront(new Vec3(5, 5, 5), (polys) => { visited += polys.length; });
      expect(visited).toBe(total);
    });
  });
});

describe("traversal order", () => {
  // Two parallel squares facing +Z, at z = 0 and z = 1, seen from z = 5.
  const square = (z: number) => polygonFromVertices([new Vec3(0, 0, z), new Vec3(1, 0, z), new Vec3(1, 1, z), new Vec3(0, 1, z)], `z${z}`);
  const order = (walk: "traverseFrontToBack" | "traverseBackToFront") => {
    const tree = BspTree.fromPolygons([square(0), square(1)]);
    const seen: string[] = [];
    tree[walk](new Vec3(0.5, 0.5, 5), (polys) => polys.forEach(p => seen.push(String(p.shared))));
    return seen;
  };
  it("front-to-back visits the nearer polygon first", () => {
    expect(order("traverseFrontToBack")).toEqual(["z1", "z0"]);
  });
  it("back-to-front (painter's order) visits the farther polygon first", () => {
    expect(order("traverseBackToFront")).toEqual(["z0", "z1"]);
  });
});

describe("CSG on meshes gives solids", () => {
  const tree = (m: Mesh) => { const { positions, indices } = m.toMeshData(); return BspTree.fromMesh(positions, indices); };
  const combine = (op: "union" | "subtract" | "intersect", a: Mesh, b: Mesh) => {
    const { positions, indices } = BspTree[op](tree(a), tree(b)).toMesh();
    return new Mesh(positions, indices);
  };
  const moved = (m: Mesh, x: number, y = 0, z = 0) => { m.translate(x, y, z); return m; };
  const solid = (m: Mesh) => expect(m.validate({ solid: true }).issues).toEqual([]);

  it("boxes: a corner, a flush face, side by side", () => {
    const cases: [Mesh, "union" | "subtract" | "intersect", number][] = [
      [moved(MeshFactory.box(1, 1, 1), 0.5, 0.5, 0.5), "subtract", 0.875],
      [MeshFactory.box(0.5, 1, 0.5), "subtract", 0.75],        // through, both ends flush
      [moved(MeshFactory.box(1, 1, 1), 1), "union", 2],         // one shared face, gone from the result
      [MeshFactory.box(1, 1, 1), "intersect", 1],               // itself
      [MeshFactory.box(1, 1, 1), "union", 1],
    ];
    for (const [b, op, volume] of cases) {
      const r = combine(op, MeshFactory.box(1, 1, 1), b);
      solid(r);
      expect(r.volume()).toBeCloseTo(volume, 6);
    }
    expect(combine("subtract", MeshFactory.box(1, 1, 1), MeshFactory.box(1, 1, 1)).faceCount).toBe(0);
  });

  // 0.12.2: 1,993 open edges at 960 triangles each; a stack overflow at 9,024.
  it("two spheres of 960 and of 9,024 triangles: closed, and the volumes add up", () => {
    for (const s of [32, 96]) {
      const a = MeshFactory.sphere(0.7, s, s / 2), b = moved(MeshFactory.sphere(0.7, s, s / 2), 0.5, 0.03, 0.02);
      const ta = tree(a), tb = tree(b);
      const [u, d, i] = (["union", "subtract", "intersect"] as const).map((op) => {
        const { positions, indices } = BspTree[op](ta, tb).toMesh();
        return new Mesh(positions, indices);
      });
      for (const m of [u, d, i]) solid(m);
      expect(u.volume()).toBeCloseTo(2 * a.volume() - i.volume(), 5);
      expect(d.volume()).toBeCloseTo(a.volume() - i.volume(), 5);
      expect(u.faceCount).toBeLessThan(a.faceCount * 5);        // cut along the seam, not everywhere
    }
  }, 30_000);   // about a second, on a machine with nothing else to do

  // 0.12.2 turned every triangle away from the mesh's centre: the inside of a torus came out reversed.
  it("a mesh that is not convex keeps its own winding, and one inside-out is turned", () => {
    const torus = MeshFactory.torus(1, 0.3, 32, 16);
    const cutter = moved(MeshFactory.box(4, 4, 4), 2);          // half of it
    const half = combine("subtract", torus, cutter);
    solid(half);
    expect(half.volume()).toBeCloseTo(torus.volume() / 2, 5);
    const { positions, indices } = torus.toMeshData();
    const reversed = BspTree.fromMesh(positions, Uint32Array.from(indices).reverse());
    expect(reversed.classifyPoint(new Vec3(1, 0, 0))).toBe(tree(torus).classifyPoint(new Vec3(1, 0, 0)));
  });

  it("leaves what the other solid does not touch uncut", () => {
    const a = MeshFactory.sphere(0.7, 32, 16);
    expect(combine("subtract", a, moved(MeshFactory.box(1, 1, 1), 5)).faceCount).toBe(tree(a).toPolygons().length);
  });

  it("a drawing order of many faces does not overflow the stack", () => {
    const { positions: p, indices: ix } = MeshFactory.sphere(1, 90, 60).toMeshData();
    const at = (i: number) => new Vec3(p[ix[i] * 3], p[ix[i] * 3 + 1], p[ix[i] * 3 + 2]);
    const faces = Array.from({ length: ix.length / 3 }, (_, t) => ({ points: [at(t * 3), at(t * 3 + 1), at(t * 3 + 2)] }));
    const order = new DepthOrder(faces);
    expect(order.from(new Vec3(5, 0, 0)).length).toBe(order.count);
  });
});
