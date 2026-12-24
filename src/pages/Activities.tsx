import { site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { ActivityTimeline } from "@/components/crm/ActivityTimeline";

export function Activities() {
  const t = site.pages.activities;
  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <Card className="p-2 sm:p-4">
        <ActivityTimeline />
      </Card>
    </div>
  );
}
