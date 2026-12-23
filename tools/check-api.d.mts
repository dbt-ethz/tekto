/** Names in `before` (an llms-full.txt) that `after` no longer has, as "entry: Name" or "entry: Name.member". */
export function removedNames(before: string, after: string): string[];
/** Of those, the names the stable core promises on `today` (YYYY-MM-DD). */
export function brokenPromises(gone: string[], stable: { until: string; names: string[] }, today: string): string[];
