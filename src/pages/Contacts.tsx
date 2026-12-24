import { site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { ContactTable } from "@/components/crm/ContactTable";

export function Contacts() {
  const t = site.pages.contacts;
  return (
    <div className="space-y-6">
      <PageHeader title={t.title} description={t.description} />
      <ContactTable />
    </div>
  );
}
