import { recordId, site } from "@/content";
import { pageUrl } from "@/content/links";
import { PageHeader } from "@/components/admin/PageHeader";
import { Breadcrumbs } from "@/components/admin/Breadcrumbs";
import { EmptyState } from "@/components/admin/EmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ContactDetailPanels } from "@/components/crm/ContactDetailPanels";
import { contactStatusLabel, toneFor } from "@/components/crm/statusMap";
import { useCrm } from "@/components/crm/CrmProvider";

export function ContactDetails() {
  const { contacts } = useCrm();
  const contact = contacts.find((item) => item.id === recordId);
  const t = site.pages.contact;

  if (!contact) {
    return (
      <div className="space-y-6">
        <PageHeader title={t.title} description={t.description} />
        <EmptyState title={t.notFound} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs
        trail={[
          { label: site.pages.contacts.title, href: pageUrl("contacts") },
          { label: contact.name, href: pageUrl("contact", { id: contact.id }) },
        ]}
      />
      <PageHeader
        title={contact.name}
        description={`${contact.title} · ${contact.company}`}
        actions={
          <StatusBadge tone={toneFor("contact", contact.status)}>
            {contactStatusLabel(contact.status)}
          </StatusBadge>
        }
      />
      <ContactDetailPanels contact={contact} />
    </div>
  );
}
