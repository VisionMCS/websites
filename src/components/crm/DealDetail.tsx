import * as React from "react";
import { business, contactsById, locale, site, usersById } from "@/content";
import { pageUrl } from "@/content/links";
import type { Deal, DealStage } from "@/content/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { activityTypeLabel, dealStageLabel, toneFor } from "./statusMap";
import { useCrm } from "./CrmProvider";
import { formatCurrency, formatDate } from "@/lib/format";

interface Props {
  deal: Deal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (deal: Deal) => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <div className="text-sm text-ink">{children}</div>
    </div>
  );
}

/**
 * Client-side deal detail dialog. It renders one deal, its primary contact and
 * its linked activities. It is intentionally not a static route: detail views
 * live in-session so the static page budget stays inside the hosting limit.
 * 交易详情弹窗（纯客户端，不新增静态路由）：展示单条交易、主联系人与关联交易活动。
 */
export function DealDetail({ deal, open, onOpenChange, onEdit }: Props) {
  const { deals, activities, dispatch, notify } = useCrm();
  // Read the live record so stage moves reflect immediately. 读取会话内实时记录，阶段变更后立即可见。
  const current = deal ? (deals.find((item) => item.id === deal.id) ?? deal) : null;
  if (!current) return null;

  const t = site.pages.deals;
  const owner = usersById[current.owner];
  const contact = contactsById[current.contactId];
  const related = activities.filter(
    (activity) => activity.dealId === current.id,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2">
            <span>{current.name}</span>
            <StatusBadge tone={toneFor("deal", current.stage)}>
              {dealStageLabel(current.stage)}
            </StatusBadge>
          </DialogTitle>
          <DialogDescription>
            {t.detailIntro} · {current.company}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label={t.colAmount}>
            <span className="font-semibold tabular-nums text-brand">
              {formatCurrency(current.amount, locale)}
            </span>
          </Field>
          <Field label={t.colProbability}>
            <span className="tabular-nums">{current.probability}%</span>
          </Field>
          <Field label={t.colOwner}>{owner?.name ?? current.owner}</Field>
          <Field label={t.colClose}>{formatDate(current.expectedClose, locale)}</Field>
          <Field label={t.createdOn}>{formatDate(current.createdAt, locale)}</Field>
          <Field label={t.linkedContact}>
            {contact ? (
              <a
                className="inline-flex flex-wrap items-center gap-1 text-brand underline underline-offset-4 hover:text-brand-hover"
                href={pageUrl("contact", { id: contact.id })}
              >
                <span className="text-ink">{contact.name}</span>
                <span className="text-xs text-muted">· {contact.company}</span>
                <span className="text-xs">{t.openContact}</span>
              </a>
            ) : (
              <span className="text-muted">{site.ui.none}</span>
            )}
          </Field>
        </div>

        <div className="space-y-2 rounded-lg border border-line bg-surface-2 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t.changeStage}
          </p>
          <Select
            value={current.stage}
            onValueChange={(value) => {
              dispatch({
                type: "move-deal",
                id: current.id,
                stage: value as DealStage,
              });
              notify(site.ui.confirmDemo, "success");
            }}
          >
            <SelectTrigger className="w-56">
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
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t.relatedActivities}
          </p>
          {related.length === 0 ? (
            <p className="rounded-md border border-dashed border-line px-3 py-4 text-center text-xs text-faint">
              {t.noRelatedActivities}
            </p>
          ) : (
            <ul className="divide-y divide-line rounded-lg border border-line">
              {related.map((activity) => (
                <li
                  key={activity.id}
                  className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <StatusBadge tone={toneFor("activity", activity.type)}>
                      {activityTypeLabel(activity.type)}
                    </StatusBadge>
                    <span className="truncate text-ink">{activity.subject}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted">
                    {formatDate(activity.timestamp.slice(0, 10), locale)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
            {site.ui.close}
          </Button>
          <Button type="button" onClick={() => onEdit(current)}>
            {site.ui.edit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
