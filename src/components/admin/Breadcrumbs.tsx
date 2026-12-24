import { ChevronRight } from "lucide-react";
import { site } from "@/content";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label={site.ui.back} className="flex items-center gap-1 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
              {crumb.href && !last ? (
                <a href={crumb.href} className="hover:text-ink">
                  {crumb.label}
                </a>
              ) : (
                <span className={last ? "text-ink-soft" : undefined} aria-current={last ? "page" : undefined}>
                  {crumb.label}
                </span>
              )}
              {!last && <ChevronRight className="size-3.5 text-faint" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
