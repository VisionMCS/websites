import * as React from "react";

/**
 * Renders children only after hydration so browser-only chart libraries never
 * run inside renderToString (no SSR/hydration mismatch, no FOUC).
 * 仅在水合后渲染子节点，令浏览器专用的图表库不会在 renderToString 中运行
 * （避免服务端/水合差异与闪烁）。
 */
export function ClientOnly({
  children,
  fallback = null,
  minHeight = 260,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  minHeight?: number;
}) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted)
    return (
      <div
        className="flex items-center justify-center rounded-md bg-surface-2 text-sm text-faint"
        style={{ minHeight }}
      >
        {fallback ?? "…"}
      </div>
    );
  return <>{children}</>;
}
