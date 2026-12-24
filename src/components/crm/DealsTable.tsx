import * as React from "react";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";
import { Pencil, Eye, Plus, Trash2 } from "lucide-react";
import { site, usersById, locale } from "@/content";
import type { Deal } from "@/content/types";
import { DataTable } from "@/components/admin/DataTable";
import { FilterBar } from "@/components/admin/FilterBar";
import { SearchInput } from "@/components/admin/SearchInput";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { applyFilters } from "@/lib/filters";
import { formatCurrency, formatDate } from "@/lib/format";
import { dealStageLabel, toneFor } from "./statusMap";
import { DealDialog } from "./DealDialog";
import { DealDetail } from "./DealDetail";
import { useCrm } from "./CrmProvider";

const column = createColumnHelper<Deal>();
const stages = ["lead", "qualified", "proposal", "negotiation", "won", "lost"] as const;

/** Business component for the deals table with a working create/edit dialog. */
export function DealsTable() {
  const { deals, dispatch, notify } = useCrm();
  const [query, setQuery] = React.useState("");
  const [stage, setStage] = React.useState("all");
  const [owner, setOwner] = React.useState("all");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Deal | null>(null);
  const [detail, setDetail] = React.useState<Deal | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);

  const openDetail = (deal: Deal) => {
    setDetail(deal);
    setDetailOpen(true);
  };
  const openEditFromDetail = (deal: Deal) => {
    setDetailOpen(false);
    setEditing(deal);
    setDialogOpen(true);
  };

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (deal: Deal) => {
    setEditing(deal);
    setDialogOpen(true);
  };

  const columns: ColumnDef<Deal, any>[] = [
    column.accessor("name", {
      header: site.pages.deals.colName,
      cell: (info) => <span className="font-medium text-ink">{info.getValue()}</span>,
    }),
    column.accessor("company", { header: site.pages.deals.colCompany }),
    column.accessor("stage", {
      header: site.pages.deals.colStage,
      cell: (info) => (
        <StatusBadge tone={toneFor("deal", info.getValue())}>{dealStageLabel(info.getValue())}</StatusBadge>
      ),
    }),
    column.accessor("amount", {
      header: site.pages.deals.colAmount,
      cell: (info) => (
        <span className="font-medium tabular-nums">{formatCurrency(info.getValue(), locale)}</span>
      ),
    }),
    column.accessor("probability", {
      header: site.pages.deals.colProbability,
      cell: (info) => <span className="tabular-nums text-muted">{info.getValue()}%</span>,
    }),
    column.accessor("owner", {
      header: site.pages.deals.colOwner,
      cell: (info) => usersById[info.getValue()]?.name ?? info.getValue(),
    }),
    column.accessor("expectedClose", {
      header: site.pages.deals.colClose,
      cell: (info) => <span className="text-muted">{formatDate(info.getValue(), locale)}</span>,
    }),
    column.display({
      id: "actions",
      enableSorting: false,
      header: () => <span className="sr-only">{site.ui.actions}</span>,
      cell: (info) => (
        <div
          className="flex items-center justify-end gap-1"
          onClick={(event) => event.stopPropagation()}
        >
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label={`${site.ui.viewDetails}: ${info.row.original.name}`}
            onClick={() => openDetail(info.row.original)}
          >
            <Eye />
          </Button>
          <Button variant="ghost" size="icon" className="size-8" aria-label={site.ui.edit} onClick={() => openEdit(info.row.original)}>
            <Pencil />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-danger hover:bg-danger-soft"
            aria-label={site.ui.remove}
            onClick={() => {
              dispatch({ type: "delete-deal", id: info.row.original.id });
              notify(site.ui.confirmDemo, "danger");
            }}
          >
            <Trash2 />
          </Button>
        </div>
      ),
    }),
  ];

  const rows = applyFilters(deals, {
    query,
    searchKeys: ["name", "company"],
    filters: { stage: [stage], owner: [owner] },
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus />
          {site.pages.deals.newDeal}
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        onRowClick={openDetail}
        emptyTitle={site.pages.deals.emptyTitle}
        emptyBody={site.pages.deals.emptyBody}
        toolbar={
          <FilterBar
            onClear={
              query || stage !== "all" || owner !== "all"
                ? () => {
                    setQuery("");
                    setStage("all");
                    setOwner("all");
                  }
                : undefined
            }
          >
            <SearchInput value={query} onChange={setQuery} placeholder={site.pages.deals.search} />
            <Select value={stage} onValueChange={setStage}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder={site.pages.deals.filterStage} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{site.ui.all}</SelectItem>
                {stages.map((value) => (
                  <SelectItem key={value} value={value}>
                    {dealStageLabel(value)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={owner} onValueChange={setOwner}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder={site.pages.deals.filterOwner} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{site.ui.all}</SelectItem>
                {Object.values(usersById).map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FilterBar>
        }
      />
      <DealDialog open={dialogOpen} onOpenChange={setDialogOpen} deal={editing} />
      <DealDetail
        deal={detail}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onEdit={openEditFromDetail}
      />
    </div>
  );
}
