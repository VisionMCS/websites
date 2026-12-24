import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { site } from "@/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FilterBar({
  children,
  onClear,
  className,
}: {
  children: ReactNode;
  onClear?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end gap-3", className)}>
      {children}
      {onClear && (
        <Button variant="ghost" size="sm" onClick={onClear} className="h-9">
          <RotateCcw />
          {site.ui.clearFilters}
        </Button>
      )}
    </div>
  );
}
