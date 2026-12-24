import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type Tone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";

/**
 * Presentational status pill. The caller resolves the tone from business config
 * and the label from the active locale, so this Foundation piece stays free of
 * any enum or language knowledge.
 * 纯展示状态徽章。调用方从业务配置解析色调、从当前语言解析标签，令该 Foundation
 * 组件不持有枚举或语言知识。
 */
export function StatusBadge({ tone = "neutral", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return <Badge variant={tone} className={cn(className)}>{children}</Badge>;
}
