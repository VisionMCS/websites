import { site, usersById, locale } from "@/content";
import type { Contact } from "@/content/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/format";
import { contactStatusLabel, sourceLabel, dealStageLabel, toneFor } from "./statusMap";
import { ActivityTimeline } from "./ActivityTimeline";
import { useCrm } from "./CrmProvider";

/** Detail panels for one contact: profile, linked deals and activity history. */
export function ContactDetailPanels({ contact }: { contact: Contact }) {
  const { deals } = useCrm();
  const relatedDeals = deals.filter((deal) => deal.contactId === contact.id);
  const owner = usersById[contact.owner];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>{site.pages.contact.overview}</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            <Row label={site.pages.contact.emailLabel} value={contact.email} />
            <Row label={site.pages.contact.phoneLabel} value={contact.phone} />
            <Row label={site.pages.contact.location} value={`${contact.city}, ${contact.country}`} />
            <Row label={site.pages.contact.owner} value={owner?.name ?? contact.owner} />
            <Row label={site.ui.source} value={sourceLabel(contact.source)} />
            <Row label={site.pages.contact.createdAt} value={formatDate(contact.createdAt, locale)} />
            <Row label={site.pages.contact.lastContact} value={formatDate(contact.lastContact, locale)} />
            <div>
              <p className="text-xs text-muted">{site.pages.contact.tagsLabel}</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {contact.tags.length ? (
                  contact.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-faint">{site.ui.none}</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{site.pages.contact.activityTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityTimeline contactId={contact.id} />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{site.pages.contact.dealsTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {relatedDeals.length === 0 && (
              <p className="text-sm text-muted">{site.pages.contact.dealsEmpty}</p>
            )}
            {relatedDeals.map((deal) => (
              <div key={deal.id} className="flex items-center justify-between gap-2 rounded-md border border-line p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{deal.name}</p>
                  <StatusBadge tone={toneFor("deal", deal.stage)}>{dealStageLabel(deal.stage)}</StatusBadge>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-brand">
                  {formatCurrency(deal.amount, locale)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{site.pages.contact.notes}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-ink-soft">
              {contact.notes || site.pages.contact.noNotes}
            </p>
          </CardContent>
        </Card>

        <div className="flex items-center gap-2 text-sm text-muted">
          <StatusBadge tone={toneFor("contact", contact.status)}>
            {contactStatusLabel(contact.status)}
          </StatusBadge>
          <span>{site.ui.demoBadge}</span>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 break-words text-sm text-ink">{value}</p>
    </div>
  );
}
