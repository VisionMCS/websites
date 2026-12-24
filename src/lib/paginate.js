/**
 * Pure pagination math shared by every table. 供所有表格复用的纯分页计算。
 */

export function pageCount(total, pageSize) {
  if (pageSize <= 0) return 1;
  return Math.max(1, Math.ceil(total / pageSize));
}

/** Clamp a requested page into range and slice the rows. 将页码夹到范围内并切分行。 */
export function paginate(rows, page, pageSize) {
  const pages = pageCount(rows.length, pageSize);
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * pageSize;
  return {
    page: current,
    pages,
    start,
    end: Math.min(start + pageSize, rows.length),
    rows: rows.slice(start, start + pageSize),
  };
}
