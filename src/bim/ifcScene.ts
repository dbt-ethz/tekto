/**
 * `addIfcModel`: an IFC file, as `IfcModel.parse` reads it, into a scene. Each element is one
 * object with a key of its own, and the scene is told what it is called and part of, from what
 * the file states: its spatial structure, the openings doors and windows fill, the parts of a
 * whole. So `app.objectList` shows the file as a tree, and selection, hiding and Markup work.
 */
import type { RecordInfo, Scene, VisualStyle } from "../scene/Scene";
import type { IfcElementData, IfcModelData, IfcSpatialNode } from "./IfcModel";

/** Options for `addIfcModel`. */
export interface AddIfcOptions {
  /** The up axis of the scene (default "z", as appShell and the buildings have it). The file's own is turned to it. */
  up?: "y" | "z";
  /** The first part of the keys (default "ifc": `"ifc/1234"`). Give each file its own when a scene holds several. */
  collection?: string;
  /** How an element looks, over the colour of its class; `null` leaves it out. */
  style?(element: IfcElementData): Partial<VisualStyle> | null | undefined;
}

/** What `addIfcModel` returns. */
export interface IfcSceneModel {
  /** The element a key names (what is selected): its class, name, properties. */
  elementOf(key: string): IfcElementData | undefined;
  /** The key of an element, by its express id. */
  keyOf(expressID: number): string;
  /** Take its objects out of the scene. */
  dispose(): void;
}

/** The classes a building is mostly made of: the heading in a list, the colour, how much one sees through it. */
const LOOKS: Record<string, [heading: string, colour: string, opacity?: number]> = {
  wall: ["Walls", "#e8e2d4"], wallstandardcase: ["Walls", "#e8e2d4"], curtainwall: ["Curtain walls", "#9cc8e8", 0.45],
  slab: ["Slabs", "#d8d0bf"], roof: ["Roofs", "#a8705a"], stair: ["Stairs", "#c9a27a"], stairflight: ["Stair flights", "#c9a27a"],
  ramp: ["Ramps", "#c9a27a"], railing: ["Railings", "#5d6166"], beam: ["Beams", "#d6b07a"], column: ["Columns", "#d6b07a"],
  member: ["Members", "#d6b07a"], plate: ["Plates", "#9cc8e8", 0.45], covering: ["Coverings", "#dcd6c8"], footing: ["Footings", "#b9b6ae"],
  door: ["Doors", "#9b7653"], window: ["Windows", "#9cc8e8", 0.45], space: ["Spaces", "#d9cbe8", 0.3],
  furnishingelement: ["Furniture", "#c2a98a"], furniture: ["Furniture", "#c2a98a"], systemfurnitureelement: ["Furniture", "#c2a98a"],
  lightfixture: ["Lights", "#e0d9a8"], sanitaryterminal: ["Sanitary", "#e4e6e8"], flowterminal: ["Fixtures", "#c8ccd0"],
  flowsegment: ["Pipes and ducts", "#a9b2ba"], flowfitting: ["Pipe fittings", "#a9b2ba"], site: ["Site", "#a9b08f"], buildingelementproxy: ["Other parts", "#c4c2bc"],
};

const plain = (ifcClass: string) => ifcClass.replace(/^ifc/i, "");
const heading = (ifcClass: string) => LOOKS[plain(ifcClass).toLowerCase()]?.[0]
  ?? plain(ifcClass).replace(/(?<=[a-z])(?=[A-Z])/g, " ").replace(/^(.)(.*)$/, (_, a: string, b: string) => a.toUpperCase() + b.toLowerCase());

/**
 * Show an IFC file in a scene, element by element, with its structure (see `scene.describe`).
 * It stands at the origin (unless parsed with `recenter: false`), at the heights the file gives.
 *
 *   const model = await IfcModel.parse(await file.arrayBuffer(), { wasmPath: "/" });
 *   const shown = addIfcModel(app.scene, model);
 *   app.objectList({ selection });                              // storey › Walls › wall › window
 *   selection.onChange(([key]) => app.status(shown.elementOf(key)?.name ?? ""));
 */
export function addIfcModel(scene: Scene, model: IfcModelData, opts: AddIfcOptions = {}): IfcSceneModel {
  const collection = opts.collection ?? "ifc";
  const keyOf = (id: number) => `${collection}/${id}`;
  const elements = new Map(model.elements.map((e) => [e.expressID, e]));
  const told = new Set<string>(), objects: string[] = [];
  // web-ifc gives Y up, and `parse` centres the model: heights are given back, so storeys are where the file has them.
  const place = (xyz: Float32Array, up: number) => {
    const out = new Float32Array(xyz.length), z = opts.up !== "y";
    for (let i = 0; i < xyz.length; i += 3) {
      out[i] = xyz[i];
      out[i + 1] = z ? -xyz[i + 2] : xyz[i + 1] + up;
      out[i + 2] = z ? xyz[i + 1] + up : xyz[i + 2];
    }
    return out;
  };
  const say = (key: string, info: RecordInfo) => { told.add(key); scene.describe(key, info); };

  // Where the file puts each thing. Project and site get no row, nor does a building that is the only
  // one: the storeys are at the top. (A site often has a shape, the terrain, and is a part like others.)
  const above = new Map<number, number>(), nodes = new Map<number, IfcSpatialNode>();
  const is = (n: IfcSpatialNode | undefined, names: string) => !!n && new RegExp(`^ifc(${names})$`, "i").test(n.ifcClass);
  const spatial = (n: IfcSpatialNode | undefined) => is(n, "project|site|building|buildingstorey|space");
  const buildings = (n: IfcSpatialNode): number => (is(n, "building") ? 1 : 0) + n.children.reduce((sum, c) => sum + buildings(c), 0);
  const several = !!model.tree && buildings(model.tree) > 1;
  const walk = (n: IfcSpatialNode, parent?: number) => {
    nodes.set(n.expressID, n);
    const passed = is(n, "project|site") || (is(n, "building") && !several);
    if (!passed) {
      if (parent !== undefined) above.set(n.expressID, parent);
      if (spatial(n) && !elements.has(n.expressID)) {
        say(keyOf(n.expressID), {
          label: n.name || plain(n.ifcClass), ...(parent !== undefined ? { parent: keyOf(parent) } : {}), ...(is(n, "space") ? { group: "Spaces" } : {}),
        });
      }
    }
    for (const c of n.children) walk(c, passed ? parent : n.expressID);
  };
  if (model.tree) walk(model.tree);

  // A whole the file gives no shape of its own (a stair of flights, a curtain wall of plates).
  for (const e of model.elements) {
    const id = e.relations?.partOf, n = id === undefined || elements.has(id) ? undefined : nodes.get(id);
    if (!n || told.has(keyOf(n.expressID))) continue;
    const parent = above.get(n.expressID);
    say(keyOf(n.expressID), { label: n.name || `${plain(n.ifcClass)} ${n.expressID}`, group: heading(n.ifcClass), ...(parent !== undefined ? { parent: keyOf(parent) } : {}) });
  }

  for (const e of model.elements) {
    if (/^ifcopeningelement$/i.test(e.ifcClass)) continue;
    const style = opts.style?.(e);
    if (style === null) continue;
    const roof = is(nodes.get(e.relations?.partOf ?? -1), "roof");                                      // a roof's slabs look like a roof
    const look = LOOKS[roof ? "roof" : plain(e.ifcClass).toLowerCase()];
    const key = keyOf(e.expressID);
    // A window belongs to its wall, a flight to its stair: nearer than the storey both stand on.
    const rel = e.relations, whole = [rel?.hostedBy, rel?.partOf].find((id) => id !== undefined && id !== e.expressID && (elements.has(id) || told.has(keyOf(id))));
    const parent = whole ?? above.get(e.expressID);
    const inside = whole !== undefined && !spatial(nodes.get(whole));
    say(key, {
      label: e.name?.replace(/(.):\d+$/, "$1") || `${plain(e.ifcClass)} ${e.expressID}`,         // Revit ends a name with its own id
      ...(parent !== undefined && (told.has(keyOf(parent)) || elements.has(parent)) ? { parent: keyOf(parent) } : {}),
      ...(inside ? {} : { group: heading(e.ifcClass) }),
    });
    const { positions, normals, indices } = e.mesh;
    const obj = scene.withKey(key, () => scene.addFlatMesh(
      { ...e.mesh, positions: place(positions, model.center[1]), normals: normals && place(normals, 0), indices },
      { color: look?.[1] ?? "#c4c2bc", opacity: look?.[2] ?? 1, layer: heading(e.ifcClass), ...style },
    ));
    objects.push(obj.id);
  }

  return {
    elementOf: (key) => (key.startsWith(`${collection}/`) ? elements.get(Number(key.slice(collection.length + 1))) : undefined),
    keyOf,
    dispose() {
      for (const id of objects) scene.remove(id);
      for (const key of told) scene.describe(key, null);
    },
  };
}
