import * as React from "react";
import { CalendarClock, CheckCircle2, Circle, Mail, MessageSquare, Phone, StickyNote } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site, contactsById, locale, usersById } from "@/content";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/admin/EmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/format";
import { activityTypeLabel, toneFor } from "./statusMap";
import { useCrm } from "./CrmProvider";

const typeIcon: Record<string, LucideIcon> = {
  call: Phone,
  email: Mail,
  meeting: CalendarClock,
  task: CheckCircle2,
  note: StickyNote,
};

/** Vertical activity feed; pass a contactId to scope it to one person. */
export function ActivityTimeline({
  contactId,
  limit,
}: {
  contactId?: string;
  limit?: number;
}) {
  const { activities, dispatch, notify } = useCrm();
  let items = contactId ? activities.filter((a) => a.contactId === contactId) : activities;
  items = [...items].sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
  if (limit) items = items.slice(0, limit);

  if (items.length === 0)
    return (
      <EmptyState title={site.pages.contact.activityEmpty} />
    );

  return (
    <ol className="relative space-y-1">
      {items.map((activity) => {
        const Icon = typeIcon[activity.type] ?? StickyNote;
        const contact = contactsById[activity.contactId];
        return (
          <li key={activity.id} className="flex gap-3 rounded-md px-2 py-2.5 hover:bg-surface-2">
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <p className="text-sm font-medium text-ink">{activity.subject}</p>
                <StatusBadge tone={toneFor("activity", activity.type)}>
                  {activityTypeLabel(activity.type)}
                </StatusBadge>
              </div>
              <p className="text-xs text-muted">
                {contact ? contact.name : activity.contactId} · {usersById[activity.owner]?.name} ·{" "}
                {formatDate(activity.timestamp, locale)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              aria-label={activity.done ? site.ui.markUndone : site.ui.markDone}
              onClick={() => {
                dispatch({ type: "toggle-activity", id: activity.id });
                notify(site.ui.confirmDemo, "success");
              }}
            >
              {activity.done ? (
                <CheckCircle2 className="size-4 text-success" />
              ) : (
                <Circle className="size-4 text-faint" />
              )}
            </Button>
          </li>
        );
      })}
    </ol>
  );
}
