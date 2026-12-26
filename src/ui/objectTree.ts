/** The object list's rows as a tree, and the lines of it a filter and the folding leave. No DOM. */
import type { ObjectRow } from "./ObjectList";

/** A row or a heading, with what is under it. */
export interface ObjectNode {
  /** A row's key; for a group's heading, one of its own. */
  id: string;
  label: string;
  /** Nothing itself: a group, or a row marked `heading`. */
  head: boolean;
  row?: ObjectRow;
  parent: ObjectNode | null;
  depth: number;
  children: ObjectNode[];
  /** The things in it, itself first. */
  keys: string[];
  /** How many things it holds, their own parts not counted. */
  count: number;
}

/** A line of the list. `keys` and `count` are the node's, or what the filter leaves of them. */
export interface ObjectLine { node: ObjectNode; keys: string[]; count: number; open: boolean; folds: boolean }

/** The rows in their order, each under its parent and there under its group. A row whose parent is not there is at the top. */
export function objectTree(rows: readonly ObjectRow[]): { top: ObjectNode[]; byId: Map<string, ObjectNode> } {
  const byId = new Map<string, ObjectNode>(), top: ObjectNode[] = [];
  const node = (id: string, label: string, head: boolean, row?: ObjectRow): ObjectNode => {
    const n = { id, label, head, row, parent: null, depth: 0, children: [], keys: [], count: 0 };
    byId.set(id, n);
    return n;
  };
  const rowOf = new Map(rows.map((r) => [r.key, r]));
  const parentOf = (r: ObjectRow): ObjectRow | undefined => {
    const seen = new Set([r.key]);
    for (let p = r.parent; p !== undefined; p = rowOf.get(p)?.parent) {
      if (seen.has(p)) return undefined;                                   // part of itself: at the top
      seen.add(p);
    }
    return r.parent === undefined ? undefined : rowOf.get(r.parent);
  };
  for (const r of rowOf.values()) node(r.key, r.label, !!r.heading, r);
  for (const r of rowOf.values()) {
    const up = parentOf(r);
    let under = up ? byId.get(up.key)! : null;
    if (r.group) {
      const id = `${up?.key ?? ""}\n${r.group}`;
      let g = byId.get(id);
      if (!g) { g = node(id, r.group, true); g.parent = under; (under?.children ?? top).push(g); }
      under = g;
    }
    const n = byId.get(r.key)!;
    n.parent = under;
    (under?.children ?? top).push(n);
  }
  const finish = (list: ObjectNode[], depth: number): ObjectNode[] => list.filter((n) => {
    n.depth = depth;
    n.children = finish(n.children, depth + 1);
    if (!n.head) n.keys.push(n.id);
    for (const c of n.children) {
      for (const k of c.keys) n.keys.push(k);
      n.count += c.head ? c.count : 1;
    }
    if (!n.keys.length) byId.delete(n.id);
    return n.keys.length > 0;
  });
  return { top: finish(top, 0), byId };
}

/**
 * The lines on show. Every word of the filter must be in a row's name or in the names above it, so
 * "ground wall" finds the walls of the ground floor; what is part of a thing is found by a word of
 * its own only, or a wall would bring all its windows.
 */
export function objectLines(top: readonly ObjectNode[], filter: string, isOpen: (n: ObjectNode) => boolean): ObjectLine[] {
  const words = filter.toLowerCase().split(/\s+/).filter(Boolean), out: ObjectLine[] = [];
  const all = (list: readonly ObjectNode[]) => {
    for (const node of list) {
      const open = node.children.length > 0 && isOpen(node);
      out.push({ node, keys: node.keys, count: node.count, open, folds: node.children.length > 0 });
      if (open) all(node.children);
    }
  };
  const found = (node: ObjectNode, path: string, part: boolean): ObjectLine | null => {
    const own = node.label.toLowerCase(), text = `${path} ${own}`, at = out.length;
    const hit = !node.head && words.every((w) => text.includes(w)) && (!part || words.some((w) => own.includes(w)));
    const line: ObjectLine = { node, keys: hit ? [node.id] : [], count: 0, open: false, folds: false };
    out.push(line);
    for (const c of node.children) {
      const l = found(c, text, part || !node.head);
      if (!l) continue;
      line.open = line.folds = true;
      for (const k of l.keys) line.keys.push(k);
      line.count += c.head ? l.count : l.keys[0] === c.id ? 1 : 0;
    }
    if (line.keys.length) return line;
    out.length = at;
    return null;
  };
  if (words.length) for (const n of top) found(n, "", false); else all(top);
  return out;
}
