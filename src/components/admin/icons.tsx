import {
  BarChart3,
  Briefcase,
  CalendarClock,
  LayoutDashboard,
  LayoutGrid,
  Settings,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * navigation.json references an iconKey; the Foundation maps it to a Lucide
 * glyph so icons never leak into the business layer or the data files.
 * navigation.json 通过 iconKey 引用图标,Foundation 层把它映射到 Lucide 字形,
 * 使图标不外泄到业务层或数据文件中。
 */
const icons: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  users: Users,
  target: Target,
  handshake: Briefcase,
  kanban: LayoutGrid,
  "calendar-clock": CalendarClock,
  "bar-chart": BarChart3,
  settings: Settings,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? LayoutDashboard;
  return <Icon className={className} aria-hidden="true" />;
}
