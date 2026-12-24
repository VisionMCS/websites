/**
 * Pure, unit-testable filtering helpers shared by every CRM table.
 * 纯函数筛选工具，供所有 CRM 表格复用，可直接单元测试。
 */

/** Case-insensitive substring search across a list of string fields. */
export function searchRecords(rows, query, keys) {
  const needle = (query || "").trim().toLowerCase();
  if (!needle) return [...rows];
  return rows.filter((row) =>
    keys.some((key) => {
      const value = row[key];
      return typeof value === "string" && value.toLowerCase().includes(needle);
    }),
  );
}

/**
 * Keep rows whose field matches one of the active filter values. An empty or
 * "all" filter is a pass-through so it composes with the search step.
 * 保留字段命中任一激活筛选值的行；空/全部筛选透传，可与搜索叠加。
 */
export function filterBy(rows, field, values) {
  if (!values || values.length === 0) return [...rows];
  const active = values.filter((value) => value !== "all");
  if (active.length === 0) return [...rows];
  const set = new Set(active);
  return rows.filter((row) => set.has(String(row[field])));
}

/** Combine search + multiple field filters in one pass. */
export function applyFilters(rows, { query = "", searchKeys = [], filters = {} }) {
  let result = searchRecords(rows, query, searchKeys);
  for (const [field, values] of Object.entries(filters))
    result = filterBy(result, field, values);
  return result;
}
