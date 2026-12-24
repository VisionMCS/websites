import { navigation, brand, site, page, asset } from "@/content";
import { pageUrl } from "@/content/links";
import { NavIcon } from "./icons";
import { cn } from "@/lib/utils";

/** Detail routes highlight their list item. 详情路由高亮所属列表项。 */
const parentOf: Record<string, string> = { contact: "contacts" };

export function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const active = parentOf[page] ?? page;
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-overlay lg:hidden",
          mobileOpen ? "block" : "hidden",
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label={site.nav.dashboard}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[var(--sidebar-width)] flex-col bg-sidebar text-sidebar-ink transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-[var(--header-height)] items-center gap-2.5 px-5">
          <img src={asset(brand.logo.src)} alt="" className="size-8 rounded-md" />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">{brand.name}</p>
            <p className="text-[11px] text-sidebar-ink/70">{site.brand.tagline}</p>
          </div>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {navigation.sections.map((section) => (
            <div key={section.labelKey}>
              <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-sidebar-ink/50">
                {(site.nav.group as unknown as Record<string, string>)[section.labelKey.replace("nav.group.", "")] ?? section.labelKey}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = item.page === active;
                  return (
                    <li key={item.id}>
                      <a
                        href={pageUrl(item.page)}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-sidebar-active text-sidebar-active-ink"
                            : "text-sidebar-ink hover:bg-sidebar-hover hover:text-white",
                        )}
                      >
                        {/* Selected-state indicator: keeps the active item readable for
                            users who cannot rely on the fill alone. 选中指示条：不仅靠底色区分。 */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-full bg-sidebar-indicator"
                          />
                        )}
                        <NavIcon name={item.iconKey} className="size-4 shrink-0" />
                        <span>{(site.nav as unknown as Record<string, string>)[item.labelKey.replace("nav.", "")] ?? item.labelKey}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="px-5 py-4 text-[11px] text-sidebar-ink/50">{brand.copyright}</div>
      </aside>
    </>
  );
}
