import * as React from "react";
import { business, locale, site, usersById } from "@/content";
import type { Deal, DealStage } from "@/content/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { SearchInput } from "@/components/admin/SearchInput";
import { FilterBar } from "@/components/admin/FilterBar";
import { EmptyState } from "@/components/admin/EmptyState";
import { applyFilters } from "@/lib/filters";
import { formatCurrency, formatDate } from "@/lib/format";
import { dealStageLabel, toneFor } from "./statusMap";
import { DealDetail } from "./DealDetail";
import { DealDialog } from "./DealDialog";
import { useCrm } from "./CrmProvider";
import { Eye } from "lucide-react";

/**
 * Sales pipeline as stage-grouped tables. Each stage is one section with its own
 * count and monetary total, and a compact table of the deals sitting in it. This
 * replaces the narrow card board: every row keeps the full field set readable, and
 * a row can be opened into the deal detail dialog.
 * 以“按阶段分组的表格”呈现销售管道：每个阶段一个区块，含该阶段笔数与金额合计，
 * 下方是该阶段交易的紧凑表格；替代原先的窄列卡片看板，每行字段完整可读，
 * 且可点“查看”打开交易详情弹窗。
 */
export function PipelineStages() {
  const { deals, dispatch, notify } = useCrm();
  const [query, setQuery] = React.useState("");
  const [owner, setOwner] = React.useState("all");
  const [detail, setDetail] = React.useState<Deal | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Deal | null>(null);
  const [editOpen, setEditOpen] = React.useState(false);

  const p = site.pages.pipeline;
  const d = site.pages.deals;

  const visible = applyFilters(deals, {
    query,
    searchKeys: ["name", "company"],
    filters: { owner: [owner] },
  });
  const groups = business.stages
    .map((stage) => {
      const items = visible.filter((deal) => deal.stage === stage);
      return {
        stage,
        items,
        total: items.reduce((sum, deal) => sum + deal.amount, 0),
      };
    })
    .filter((group) => group.items.length > 0);

  const openDetail = (deal: Deal) => {
    setDetail(deal);
    setDetailOpen(true);
  };
  const openEdit = (deal: Deal) => {
    setDetailOpen(false);
    setEditing(deal);
    setEditOpen(true);
  };

  return (
    <div className="space-y-4">
      <FilterBar
        onClear={
          query || owner !== "all"
            ? () => {
                setQuery("");
                setOwner("all");
              }
            : undefined
        }
      >
        <SearchInput value={query} onChange={setQuery} placeholder={d.search} />
        <Select value={owner} onValueChange={setOwner}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder={d.filterOwner} />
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

      {groups.length === 0 ? (
        <EmptyState title={d.emptyTitle} body={d.emptyBody} />
      ) : (
        groups.map((group) => (
          <section
            key={group.stage}
            aria-labelledby={`stage-${group.stage}`}
            className="space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id={`stage-${group.stage}`}
                className="flex items-center gap-2 text-sm font-semibold text-ink"
              >
                <StatusBadge tone={toneFor("deal", group.stage)}>
                  {dealStageLabel(group.stage)}
                </StatusBadge>
                <span className="text-xs font-normal text-muted">
                  {group.items.length} {p.countLabel}
                </span>
              </h2>
              <p className="text-xs text-faint tabular-nums">
                {p.total}: {formatCurrency(group.total, locale)}
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg border border-line bg-surface shadow-card">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>{d.colName}</TableHead>
                    <TableHead>{d.colCompany}</TableHead>
                    <TableHead>{d.colOwner}</TableHead>
                    <TableHead className="text-right">{d.colAmount}</TableHead>
                    <TableHead className="text-right">{d.colProbability}</TableHead>
                    <TableHead>{d.colClose}</TableHead>
                    <TableHead>{d.formStage}</TableHead>
                    <TableHead className="text-right">
                      <span className="sr-only">{site.ui.actions}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {group.items.map((deal) => (
                    <TableRow key={deal.id}>
                      <TableCell className="font-medium text-ink">{deal.name}</TableCell>
                      <TableCell className="text-muted">{deal.company}</TableCell>
                      <TableCell className="text-muted">
                        {usersById[deal.owner]?.name ?? deal.owner}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatCurrency(deal.amount, locale)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted">
                        {deal.probability}%
                      </TableCell>
                      <TableCell className="text-muted tabular-nums">
                        {formatDate(deal.expectedClose, locale)}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={deal.stage}
                          onValueChange={(value) => {
                            dispatch({
                              type: "move-deal",
                              id: deal.id,
                              stage: value as DealStage,
                            });
                            notify(site.ui.confirmDemo, "success");
                          }}
                        >
                          <SelectTrigger className="h-8 w-40 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {business.stages.map((value) => (
                              <SelectItem key={value} value={value}>
                                {dealStageLabel(value)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          aria-label={`${site.ui.viewDetails}: ${deal.name}`}
                          onClick={() => openDetail(deal)}
                        >
                          <Eye />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        ))
      )}

      <DealDetail
        deal={detail}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onEdit={openEdit}
      />
      <DealDialog open={editOpen} onOpenChange={setEditOpen} deal={editing} />
    </div>
  );
}
