import * as React from "react";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";
import { site, usersById, locale } from "@/content";
import type { Contact } from "@/content/types";
import { DataTable } from "@/components/admin/DataTable";
import { FilterBar } from "@/components/admin/FilterBar";
import { SearchInput } from "@/components/admin/SearchInput";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applyFilters } from "@/lib/filters";
import { formatDate } from "@/lib/format";
import { pageUrl } from "@/content/links";
import { contactStatusLabel, sourceLabel, toneFor } from "./statusMap";
import { useCrm } from "./CrmProvider";

const column = createColumnHelper<Contact>();

/**
 * Business component: configures columns, filters and navigation for contacts.
 * It owns the CRM meaning; DataTable stays generic.
 * 业务组件：负责联系人的列、筛选与跳转配置；DataTable 保持通用。
 */
export function ContactTable() {
  const { contacts } = useCrm();
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [owner, setOwner] = React.useState("all");

  const columns: ColumnDef<Contact, any>[] = [
    column.accessor("name", {
      header: site.pages.contacts.colName,
      cell: (info) => (
        <div className="min-w-0">
          <p className="font-medium text-ink">{info.row.original.name}</p>
          <p className="truncate text-xs text-muted">{info.row.original.email}</p>
        </div>
      ),
    }),
    column.accessor("company", { header: site.pages.contacts.colCompany }),
    column.accessor("title", {
      header: site.pages.contacts.colTitle,
      cell: (info) => <span className="text-muted">{info.getValue()}</span>,
      enableSorting: true,
    }),
    column.accessor("status", {
      header: site.pages.contacts.colStatus,
      cell: (info) => (
        <StatusBadge tone={toneFor("contact", info.getValue())}>
          {contactStatusLabel(info.getValue())}
        </StatusBadge>
      ),
    }),
    column.accessor("owner", {
      header: site.pages.contacts.colOwner,
      cell: (info) => usersById[info.getValue()]?.name ?? info.getValue(),
    }),
    column.accessor("source", {
      header: site.pages.contacts.colSource,
      cell: (info) => sourceLabel(info.getValue()),
    }),
    column.accessor("tags", {
      header: site.pages.contacts.colTags,
      enableSorting: false,
      cell: (info) => (
        <div className="flex flex-wrap gap-1">
          {info.getValue().map((tag: string) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      ),
    }),
    column.accessor("lastContact", {
      header: site.pages.contacts.colLastContact,
      cell: (info) => <span className="text-muted">{formatDate(info.getValue(), locale)}</span>,
    }),
  ];

  const rows = applyFilters(contacts, {
    query,
    searchKeys: ["name", "company", "title", "email"],
    filters: { status: [status], owner: [owner] },
  });

  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      onRowClick={(row) => {
        window.location.href = pageUrl("contact", { id: row.id });
      }}
      emptyTitle={site.pages.contacts.emptyTitle}
      emptyBody={site.pages.contacts.emptyBody}
      toolbar={
        <FilterBar
          onClear={
            query || status !== "all" || owner !== "all"
              ? () => {
                  setQuery("");
                  setStatus("all");
                  setOwner("all");
                }
              : undefined
          }
        >
          <SearchInput value={query} onChange={setQuery} placeholder={site.pages.contacts.search} />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder={site.pages.contacts.filterStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{site.ui.all}</SelectItem>
              {(["active", "prospect", "archived"] as const).map((value) => (
                <SelectItem key={value} value={value}>
                  {contactStatusLabel(value)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={owner} onValueChange={setOwner}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder={site.pages.contacts.filterOwner} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{site.ui.all}</SelectItem>
              {                Object.values(usersById).map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </FilterBar>
      }
    />
  );
}
