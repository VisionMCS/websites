import { brand, locale, locales, site, localizedPath } from "@/content";
import { useCrm } from "@/components/crm/CrmProvider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, Globe, Menu, Moon, Sun } from "lucide-react";

export function Header({ onMenu }: { onMenu: () => void }) {
  const { theme, dispatch } = useCrm();
  const current = locales.find((item) => item.code === locale);
  return (
    <header className="sticky top-0 z-30 flex h-[var(--header-height)] items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label={site.ui.toggleNav}
        className="rounded-md p-2 text-ink-soft hover:bg-surface-2 lg:hidden"
      >
        <Menu className="size-5" />
      </button>
      <span className="text-sm font-semibold text-ink lg:hidden">{brand.shortName}</span>
      <div className="flex-1" />
      <span className="hidden rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs text-muted sm:inline">
        {site.ui.demoBadge}
      </span>
      <Button
        variant="ghost"
        size="icon"
        aria-label={theme === "dark" ? site.ui.themeLight : site.ui.themeDark}
        onClick={() => dispatch({ type: "set-theme", theme: theme === "dark" ? "light" : "dark" })}
      >
        {theme === "dark" ? <Sun /> : <Moon />}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" aria-label={site.ui.switchLanguage}>
            <Globe />
            {current?.label}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {locales.map((item) => (
            <DropdownMenuItem key={item.code} asChild>
              <a
                href={localizedPath(item.code)}
                aria-current={item.code === locale ? "true" : undefined}
                className="flex w-full items-center gap-2"
              >
                {/* Current language must read as current, not only be announced. */}
                {/* 当前语言需要可见的选中样式，不只是无障碍标注。 */}
                <span className="flex-1">{item.label}</span>
                {item.code === locale && <Check aria-hidden="true" className="text-brand" />}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div
        className="ml-1 flex size-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white"
        aria-hidden="true"
      >
        N
      </div>
    </header>
  );
}
