export function pageCount(total: number, pageSize: number): number;
export function paginate<T>(
  rows: T[],
  page: number,
  pageSize: number,
): { page: number; pages: number; start: number; end: number; rows: T[] };
