import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full rounded-md border border-input bg-surface px-3 py-1 text-sm shadow-sm transition placeholder:text-faint focus-visible:border-brand disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
export { Input };
