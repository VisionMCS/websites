import { Search, X } from "lucide-react";
import { site } from "@/content";
import { cn } from "@/lib/utils";

export function SearchInput({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full max-w-xs", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
      <input
        type="search"
        value={value}
        aria-label={placeholder ?? site.ui.search}
        placeholder={placeholder ?? site.ui.searchPlaceholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full rounded-md border border-input bg-surface pl-9 pr-8 text-sm shadow-sm placeholder:text-faint focus:border-brand"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={site.ui.clearFilters}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-faint hover:text-ink"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}
