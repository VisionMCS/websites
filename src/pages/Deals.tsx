import { site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { DealsTable } from "@/components/crm/DealsTable";

export function Deals() {
  const t = site.pages.deals;
  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <DealsTable />
    </div>
  );
}
