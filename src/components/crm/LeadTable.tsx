import * as React from "react";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";
import { site, usersById, locale } from "@/content";
import type { Lead } from "@/content/types";
import { DataTable } from "@/components/admin/DataTable";
import { FilterBar } from "@/components/admin/FilterBar";
import { SearchInput } from "@/components/admin/SearchInput";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applyFilters } from "@/lib/filters";
import { formatCurrency, formatDate } from "@/lib/format";
import { leadStatusLabel, sourceLabel, toneFor } from "./statusMap";
import { useCrm } from "./CrmProvider";

const column = createColumnHelper<Lead>();

/** Business component for the leads table (filters + columns + money). */
export function LeadTable() {
  const { leads } = useCrm();
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [source, setSource] = React.useState("all");

  const columns: ColumnDef<Lead, any>[] = [
    column.accessor("name", {
      header: site.pages.leads.colName,
      cell: (info) => (
        <div>
          <p className="font-medium text-ink">{info.row.original.name}</p>
          <p className="truncate text-xs text-muted">{info.row.original.email}</p>
        </div>
      ),
    }),
    column.accessor("company", { header: site.pages.leads.colCompany }),
    column.accessor("status", {
      header: site.pages.leads.colStatus,
      cell: (info) => (
        <StatusBadge tone={toneFor("lead", info.getValue())}>
          {leadStatusLabel(info.getValue())}
        </StatusBadge>
      ),
    }),
    column.accessor("source", {
      header: site.pages.leads.colSource,
      cell: (info) => sourceLabel(info.getValue()),
    }),
    column.accessor("owner", {
      header: site.pages.leads.colOwner,
      cell: (info) => usersById[info.getValue()]?.name ?? info.getValue(),
    }),
    column.accessor("score", {
      header: site.pages.leads.colScore,
      cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
    }),
    column.accessor("value", {
      header: site.pages.leads.colValue,
      cell: (info) => (
        <span className="font-medium tabular-nums">
          {formatCurrency(info.getValue(), locale)}
        </span>
      ),
    }),
    column.accessor("createdAt", {
      header: site.pages.leads.colCreated,
      cell: (info) => <span className="text-muted">{formatDate(info.getValue(), locale)}</span>,
    }),
  ];

  const rows = applyFilters(leads, {
    query,
    searchKeys: ["name", "company", "email"],
    filters: { status: [status], source: [source] },
  });

  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      emptyTitle={site.pages.leads.emptyTitle}
      emptyBody={site.pages.leads.emptyBody}
      toolbar={
        <FilterBar
          onClear={
            query || status !== "all" || source !== "all"
              ? () => {
                  setQuery("");
                  setStatus("all");
                  setSource("all");
                }
              : undefined
          }
        >
          <SearchInput value={query} onChange={setQuery} placeholder={site.pages.leads.search} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder={site.pages.leads.filterStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{site.ui.all}</SelectItem>
              {(["new", "contacted", "qualified", "unqualified"] as const).map((value) => (
                <SelectItem key={value} value={value}>
                  {leadStatusLabel(value)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={source} onValueChange={setSource}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder={site.pages.leads.filterSource} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{site.ui.all}</SelectItem>
              {(["referral", "website", "outbound", "event", "partner"] as const).map((value) => (
                <SelectItem key={value} value={value}>
                  {sourceLabel(value)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FilterBar>
      }
    />
  );
}
