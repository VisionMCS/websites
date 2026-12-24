import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { site, business, locale } from "@/content";
import { formatCurrency } from "@/lib/format";

const AXIS = "#94a3b8";
const GRID = "#e2e8f0";
const BRAND = "#4f46e5";
const success = "#16a34a";
const danger = "#dc2626";
export const SERIES_COLORS = [
  "#4f46e5",
  "#0284c7",
  "#16a34a",
  "#d97706",
  "#dc2626",
  "#7c3aed",
  "#0d9488",
];

interface CategoryDatum {
  label: string;
  value: number;
}

const money = (value: number) => formatCurrency(value, locale, business.currency);

export function BarSeries({
  data,
  color = BRAND,
  currency = false,
}: {
  data: CategoryDatum[];
  color?: string;
  currency?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: currency ? 12 : 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={{ fill: AXIS, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: AXIS, fontSize: 12 }} axisLine={false} tickLine={false} width={currency ? 72 : 40} />
        <Tooltip
          formatter={(value) => (currency ? money(Number(value)) : String(value))}
          contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
          labelStyle={{ color: "#0f172a" }}
        />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48} fill={color} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineSeries({ data }: { data: CategoryDatum[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey="label" tick={{ fill: AXIS, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: AXIS, fontSize: 12 }} axisLine={false} tickLine={false} width={72} />
        <Tooltip
          formatter={(value) => money(Number(value))}
          contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
          labelStyle={{ color: "#0f172a" }}
        />
        <Line type="monotone" dataKey="value" stroke={BRAND} strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function PieSeries({ data, colors }: { data: CategoryDatum[]; colors?: string[] }) {
  const palette = colors ?? SERIES_COLORS;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          cx="50%"
          cy="50%"
          innerRadius={58}
          outerRadius={92}
          paddingAngle={2}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={palette[index % palette.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => money(Number(value))}
          contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export const wonLostColors = [success, danger];
export { AXIS, GRID, BRAND, success, danger };
export const chartTooltipStyle = { fontSize: 12 };
export { site as chartSite };
