import { useCrm } from "@/components/crm/CrmProvider";
import { cn } from "@/lib/utils";
import { CheckCircle2, Info } from "lucide-react";

export function AppToaster() {
  const { toasts, dispatch } = useCrm();
  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <button
          key={toast.id}
          type="button"
          onClick={() => dispatch({ type: "dismiss-toast", id: toast.id })}
          className={cn(
            "pointer-events-auto flex items-start gap-2 rounded-lg border border-line bg-surface p-3 text-left text-sm shadow-pop",
            toast.tone === "danger" && "border-danger/40",
          )}
        >
          {toast.tone === "danger" ? (
            <Info className="mt-0.5 size-4 text-danger" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-4 text-success" />
          )}
          <span className="text-ink">{toast.message}</span>
        </button>
      ))}
    </div>
  );
}
