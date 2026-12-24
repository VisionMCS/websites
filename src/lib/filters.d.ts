export function searchRecords<T>(
  rows: T[],
  query: string,
  keys: string[],
): T[];
export function filterBy<T>(rows: T[], field: string, values: string[]): T[];
export function applyFilters<T>(
  rows: T[],
  options: {
    query?: string;
    searchKeys?: string[];
    filters?: Record<string, string[]>;
  },
): T[];
