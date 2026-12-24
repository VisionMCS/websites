import { business, site, locale } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { ChartCard } from "@/components/admin/ChartCard";
import { ClientOnly } from "@/components/admin/ClientOnly";
import { Card, CardContent } from "@/components/ui/card";
import { BarSeries, PieSeries, wonLostColors } from "@/components/crm/Charts";
import { formatCurrency } from "@/lib/format";
import { sourceLabel, activityTypeLabel } from "@/components/crm/statusMap";
import { useCrm } from "@/components/crm/CrmProvider";

export function Reports() {
  const { deals, leads, activities } = useCrm();
  const t = site.pages.reports;
  const won = deals.filter((d) => d.stage === "won");
  const lost = deals.filter((d) => d.stage === "lost");
  const openValue = deals
    .filter((d) => d.stage !== "won" && d.stage !== "lost")
    .reduce((sum, d) => sum + d.amount, 0);
  const wonValue = won.reduce((sum, d) => sum + d.amount, 0);

  const stageValue = business.stages.map((stage) => ({
    label: site.stageLabels[stage],
    value: deals.filter((d) => d.stage === stage).reduce((s, d) => s + d.amount, 0),
  }));
  const wonLost = [
    { label: site.stageLabels.won, value: wonValue },
    { label: site.stageLabels.lost, value: lost.reduce((s, d) => s + d.amount, 0) },
  ];
  const bySource = business.sources.map((source) => ({
    label: sourceLabel(source),
    value: leads.filter((l) => l.source === source).length,
  }));
  const byActivity = business.activityTypes.map((type) => ({
    label: activityTypeLabel(type),
    value: activities.filter((a) => a.type === type).length,
  }));
  const byMonth = new Map<string, number>();
  deals.forEach((d) => {
    const key = (d.createdAt || "").slice(0, 7);
    byMonth.set(key, (byMonth.get(key) ?? 0) + 1);
  });
  const trend = [...byMonth.entries()].sort().map(([label, value]) => ({ label, value }));

  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <Card>
        <CardContent className="grid grid-cols-2 gap-4 py-5 sm:grid-cols-4">
          <Stat label={t.openPipeline} value={formatCurrency(openValue, locale, business.currency)} />
          <Stat label={t.closedWon} value={formatCurrency(wonValue, locale, business.currency)} />
          <Stat label={t.leadsBySource} value={String(leads.length)} />
          <Stat label={t.activitiesByType} value={String(activities.length)} />
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title={t.revenueByStage}>
          <ClientOnly>
            <BarSeries data={stageValue} currency />
          </ClientOnly>
        </ChartCard>
        <ChartCard title={t.wonLost}>
          <ClientOnly>
            <PieSeries data={wonLost} colors={wonLostColors} />
          </ClientOnly>
        </ChartCard>
        <ChartCard title={t.leadsBySource}>
          <ClientOnly>
            <BarSeries data={bySource} color="#7c3aed" />
          </ClientOnly>
        </ChartCard>
        <ChartCard title={t.activitiesByType}>
          <ClientOnly>
            <BarSeries data={byActivity} color="#0d9488" />
          </ClientOnly>
        </ChartCard>
      </div>
      <ChartCard title={t.dealsTrend}>
        <ClientOnly>
          <BarSeries data={trend} color="#0284c7" />
        </ClientOnly>
      </ChartCard>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold text-ink">{value}</p>
    </div>
  );
}
