import { business, site } from "@/content";
import type { Tone } from "@/components/admin/StatusBadge";
import type { ActivityType, Contact, DealStage, LeadStatus, Source } from "@/content/types";

const toneSet: Record<string, Tone> = {
  brand: "brand",
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "info",
  neutral: "neutral",
};

/** Resolve the visual tone for a "<kind>:<value>" enum via business config. */
export function toneFor(kind: string, value: string): Tone {
  return toneSet[business.statusTones[`${kind}:${value}`] ?? "neutral"] ?? "neutral";
}

export const dealStageLabel = (stage: DealStage) => site.stageLabels[stage] ?? stage;
export const leadStatusLabel = (status: LeadStatus) => site.leadStatusLabels[status] ?? status;
export const contactStatusLabel = (status: Contact["status"]) =>
  site.contactStatusLabels[status] ?? status;
export const activityTypeLabel = (type: ActivityType) => site.activityTypeLabels[type] ?? type;
export const sourceLabel = (source: Source) => site.sourceLabels[source] ?? source;
