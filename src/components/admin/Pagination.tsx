import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  pages,
  onChange,
  className,
}: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (pages <= 1) return null;
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Button
        variant="outline"
        size="icon"
        className="size-8"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label={site.ui.previous}
      >
        <ChevronLeft />
      </Button>
      <span className="min-w-16 text-center text-sm text-muted">
        {page} / {pages}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="size-8"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        aria-label={site.ui.next}
      >
        <ChevronRight />
      </Button>
    </div>
  );
}
