import { site, page } from "./content";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { SdkProvider } from "./integrations/SdkProvider";
import registry from "./pages/registry.json";
import { components } from "./pages/components";
export function App() {
  const definition = registry.find((item) => item.id === page);
  const Page = definition && components[definition.component];
  if (!Page) throw new Error(`Missing page component: ${page}`);
  return (
    <SdkProvider>
      <div id="top">
        <ScrollProgress />
        <a className="skip-link" href="#main">
          {site.ui.skip}
        </a>
        <Header />
        <main id="main">
          <Page />
        </main>
        <Footer />
      </div>
    </SdkProvider>
  );
}
