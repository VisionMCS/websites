import { site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { PipelineStages } from "@/components/crm/PipelineStages";

export function Pipeline() {
  const t = site.pages.pipeline;
  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <p className="text-sm text-muted">{t.boardHint}</p>
      <PipelineStages />
    </div>
  );
}
