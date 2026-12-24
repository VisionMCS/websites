export function compare(a: unknown, b: unknown): number;
export function sortRecords<T>(
  rows: T[],
  accessor: (row: T) => string | number | null | undefined,
  direction?: "asc" | "desc",
): T[];
