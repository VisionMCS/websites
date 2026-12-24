import { site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { LeadTable } from "@/components/crm/LeadTable";

export function Leads() {
  const t = site.pages.leads;
  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <LeadTable />
    </div>
  );
}
