/**
 * Stable sorting over a keyed accessor. 基于取键访问器的稳定排序。
 */

/** Compare two values of unknown primitive type, nulls last. */
export function compare(a, b) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

/**
 * Sort records ascending or descending by an accessor. The accessor receives the
 * record and returns a comparable primitive. 按访问器升/降序排序记录。
 */
export function sortRecords(rows, accessor, direction = "asc") {
  const factor = direction === "desc" ? -1 : 1;
  return rows
    .map((row, index) => ({ row, index, key: accessor(row) }))
    .sort((x, y) => {
      const diff = compare(x.key, y.key);
      return diff !== 0 ? diff * factor : x.index - y.index;
    })
    .map((entry) => entry.row);
}
