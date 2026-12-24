import { business, site, locale } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { ChartCard } from "@/components/admin/ChartCard";
import { ClientOnly } from "@/components/admin/ClientOnly";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricCards, type Metric } from "@/components/crm/MetricCards";
import { ActivityTimeline } from "@/components/crm/ActivityTimeline";
import { BarSeries, LineSeries } from "@/components/crm/Charts";
import { formatCurrency } from "@/lib/format";
import { Briefcase, Target, TrendingUp, Users } from "lucide-react";

const monthKey = (value: string) => (value || "").slice(0, 7);

export function Dashboard() {
  const { contacts, deals, leads, activities } = useCrmLocal();
  const open = deals.filter((deal) => deal.stage !== "won" && deal.stage !== "lost");
  const won = deals.filter((deal) => deal.stage === "won");
  const pipelineValue = open.reduce((sum, deal) => sum + deal.amount, 0);
  const t = site.pages.dashboard;

  const metrics: Metric[] = [
    { label: t.metricContacts, value: String(contacts.length), icon: Users },
    { label: t.metricOpenDeals, value: String(open.length), icon: Briefcase },
    {
      label: t.metricPipeline,
      value: formatCurrency(pipelineValue, locale, business.currency),
      icon: TrendingUp,
    },
    { label: t.metricNewLeads, value: String(leads.filter((l) => l.status === "new").length), icon: Target },
  ];

  const funnel = business.stages.map((stage) => ({
    label: site.stageLabels[stage],
    value: deals.filter((deal) => deal.stage === stage).length,
  }));
  const stageValue = business.stages.map((stage) => ({
    label: site.stageLabels[stage],
    value: deals
      .filter((deal) => deal.stage === stage)
      .reduce((sum, deal) => sum + deal.amount, 0),
  }));
  const byMonth = new Map<string, number>();
  won.forEach((deal) => {
    const key = monthKey(deal.expectedClose);
    byMonth.set(key, (byMonth.get(key) ?? 0) + deal.amount);
  });
  const revenue = [...byMonth.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([label, value]) => ({ label, value }));

  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <MetricCards metrics={metrics} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title={t.stageTitle} note={t.stageNote}>
          <ClientOnly>
            <BarSeries data={stageValue} currency />
          </ClientOnly>
        </ChartCard>
        <ChartCard title={t.funnelTitle} note={t.funnelNote}>
          <ClientOnly>
            <BarSeries data={funnel} color="#0284c7" />
          </ClientOnly>
        </ChartCard>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title={t.revenueTitle} note={t.revenueNote}>
          <ClientOnly>
            {revenue.length ? <LineSeries data={revenue} /> : null}
          </ClientOnly>
        </ChartCard>
        <Card>
          <CardHeader>
            <CardTitle>{t.recentActivities}</CardTitle>
          </CardHeader>
          <CardContent className="max-h-[280px] overflow-y-auto">
            <ActivityTimeline limit={6} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Local import kept at the bottom to avoid a circular-looking header block.
import { useCrm as useCrmLocal } from "@/components/crm/CrmProvider";
