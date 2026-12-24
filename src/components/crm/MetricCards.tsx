import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface Metric {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
  icon?: LucideIcon;
}

/** KPI summary cards. Purely presentational; values computed by the caller. */
export function MetricCards({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const positive = (metric.delta ?? 0) >= 0;
        return (
          <Card key={metric.label} className="p-5">
            <div className="flex items-start justify-between">
              <p className="text-sm text-muted">{metric.label}</p>
              {Icon && <Icon className="size-4 text-faint" />}
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{metric.value}</p>
            {typeof metric.delta === "number" && (
              <p className={cn("mt-1 flex items-center gap-1 text-xs", positive ? "text-success" : "text-danger")}>
                {positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
                {Math.abs(metric.delta)}% {metric.hint}
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}
