import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { business, site } from "@/content";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "./EmptyState";
import { Pagination } from "./Pagination";
import { cn } from "@/lib/utils";

/**
 * Framework-agnostic data table: column model, sorting and pagination come from
 * TanStack Table; every business decision lives in the columns a caller passes
 * in. This component holds no CRM knowledge.
 * 语言/业务无关的数据表格：列模型、排序、分页由 TanStack Table 提供，所有业务判断
 * 都在调用方传入的列定义里；本组件不含任何 CRM 知识。
 */
export function DataTable<TData>({
  columns,
  data,
  pageSize: initialPageSize,
  emptyTitle,
  emptyBody,
  onRowClick,
  getRowId,
  toolbar,
}: {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pageSize?: number;
  emptyTitle?: string;
  emptyBody?: string;
  onRowClick?: (row: TData) => void;
  getRowId?: (row: TData, index: number) => string;
  toolbar?: React.ReactNode;
}) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pageIndex, setPageIndex] = React.useState(0);
  const pageSize = initialPageSize ?? business.pageSize;

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
  });

  React.useEffect(() => {
    const pages = Math.max(1, Math.ceil(data.length / pageSize));
    if (pageIndex > pages - 1) setPageIndex(pages - 1);
  }, [data.length, pageIndex, pageSize]);

  const rows = table.getRowModel().rows;
  const slice = rows.slice(pageIndex * pageSize, pageIndex * pageSize + pageSize);
  const pages = Math.max(1, Math.ceil(data.length / pageSize));
  const from = data.length === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, data.length);

  return (
    <div className="space-y-3">
      {toolbar}
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-card">
        {data.length === 0 ? (
          <EmptyState title={emptyTitle ?? site.ui.emptyTitle} body={emptyBody ?? site.ui.emptyBody} />
        ) : (
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    const sorted = header.column.getIsSorted();
                    return (
                      <TableHead
                        key={header.id}
                        className="p-0"
                        aria-sort={
                          !canSort
                            ? undefined
                            : sorted === "asc"
                              ? "ascending"
                              : sorted === "desc"
                                ? "descending"
                                : "none"
                        }
                      >
                        {header.isPlaceholder ? null : canSort ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className="flex h-[var(--table-header-height)] w-full items-center gap-1 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted hover:text-ink"
                            aria-label={`${header.column.columnDef.header} ${site.ui.sort}`}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {sorted === "asc" ? (
                              <ArrowUp className="size-3.5" />
                            ) : sorted === "desc" ? (
                              <ArrowDown className="size-3.5" />
                            ) : (
                              <ChevronsUpDown className="size-3.5 opacity-50" />
                            )}
                          </button>
                        ) : (
                          <div className="flex h-[var(--table-header-height)] items-center px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </div>
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {slice.map((row) => (
                <TableRow
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  className={cn(onRowClick && "cursor-pointer")}
                  aria-selected={onRowClick ? true : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
      {data.length > 0 && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            {site.ui.showing} {from}–{to} {site.ui.of} {data.length}
          </p>
          <Pagination page={pageIndex + 1} pages={pages} onChange={(next) => setPageIndex(next - 1)} />
        </div>
      )}
    </div>
  );
}
