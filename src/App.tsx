import { site, page } from "./content";
import { AdminLayout } from "./components/admin/AdminLayout";
import { CrmProvider } from "./components/crm/CrmProvider";
import registry from "./pages/registry.json";
import { components } from "./pages/components";

export function App() {
  const definition = registry.find((item) => item.id === page);
  const Page = definition && components[definition.component];
  if (!Page) throw new Error(`Missing page component: ${page}`);
  return (
    <CrmProvider>
      <a href="#main" className="sr-only focus:not-sr-only">
        {site.ui.skipToContent}
      </a>
      <AdminLayout>
        <main id="main">
          <Page />
        </main>
      </AdminLayout>
    </CrmProvider>
  );
}
