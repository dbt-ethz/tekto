/** `app.objectList`: the records shown in a scene, as an `ObjectList` in a tab of the panel. */
import type { Scene } from "../scene/Scene";
import type { ThreeRenderer } from "../viewer/three/ThreeRenderer";
import type { ControlPanel } from "../ui/ControlPanel";
import type { Theme } from "../ui/theme";
import { ObjectList, type ObjectRow } from "../ui/ObjectList";
import type { AppTools } from "./appTools";
import type { AppObjectList, AppObjectListOptions } from "./AppShell";

export function sceneObjectList(
  app: { scene: Scene; renderer: ThreeRenderer; panel: ControlPanel; tools: AppTools; theme: Theme },
  opts: AppObjectListOptions,
): AppObjectList {
  const { scene, renderer, panel, tools } = app;
  const tab = opts.tab ?? "Objects";
  const idsOf = (keys: readonly string[]) => { const want = new Set(keys); return scene.all().filter((o) => o.key && want.has(o.key)).map((o) => o.id); };

  const rows = (): ObjectRow[] => {
    const out = new Map<string, ObjectRow>();
    for (const o of scene.all()) {
      const key = o.key;
      if (!key || out.has(key) || opts.filter?.(key, o) === false) continue;
      const slash = key.indexOf("/");
      out.set(key, {
        key,
        label: opts.label?.(key, o) || o.style.label || key.slice(slash + 1),
        group: opts.group?.(key, o) ?? o.style.layer ?? (slash > 0 ? key.slice(0, slash) : undefined),
      });
    }
    return [...out.values()];
  };

  const list = new ObjectList({
    rows, selection: opts.selection, rename: opts.rename, theme: app.theme,
    hidden: { get: () => renderer.hidden, set: (keys) => renderer.setHidden(keys), onChange: (cb) => renderer.onHidden(cb) },
    onFrame: (keys) => { const ids = idsOf(keys); if (ids.length) renderer.fitTo(ids); },
    onMenu: (key, at) => {
      const id = idsOf([key])[0];
      if (id) tools.openMenu(id, at, opts.rename ? [{ label: "Rename", keys: "F2", run: () => list.startRename(key) }] : []);
    },
  });

  // Rebuilding a record takes its objects away and adds new ones: read the rows once it is done.
  let queued = 0;
  const refresh = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; list.refresh(); }); };
  const offScene = scene.on((e) => {
    if (e.type === "object:add" || e.type === "object:remove" || e.type === "scene:clear"
      || (e.type === "object:style" && ("label" in e.style || "layer" in e.style))) refresh();
  });
  const offTab = panel.addTab({ name: tab, render: (host) => host.appendChild(list.el) });
  return {
    refresh: () => list.refresh(),
    show: () => panel.showTab(tab),
    dispose() { offScene(); if (queued) cancelAnimationFrame(queued); offTab(); list.dispose(); },
  };
}
