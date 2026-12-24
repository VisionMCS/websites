import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm shadow-sm placeholder:text-faint focus-visible:border-brand",
        className,
      )}
      {...props}
    />
  );
}
export { Textarea };
