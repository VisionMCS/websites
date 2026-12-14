import type { ReactNode } from "react";
import { useInView } from "./useInView";

/**
 * Cinematic line-by-line title reveal (Scout-style split text).
 * 电影感逐行标题揭示（参考 Scout 的逐行显现）。
 *
 * Each entry becomes an overflow-clipped line whose inner block slides up when the
 * heading scrolls into view. Hidden states require the `.js` class, and the global
 * `prefers-reduced-motion` rule removes the transition entirely.
 * 每项渲染为裁剪行，滚动进入视口时内层上滑。隐藏态依赖 `.js`，
 * reduced-motion 下被全局规则关闭，内容始终可见。
 */
export function SplitLines({
  lines,
  className = "",
  as = "h1",
  id,
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2";
  id?: string;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  const Tag = as as "h1";
  return (
    <Tag
      ref={ref}
      id={id}
      data-split=""
      className={`split${inView ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
    >
      {lines.map((line, index) => (
        <span className="split-line" key={index}>
          <span className="split-inner" style={{ transitionDelay: `${index * 90}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
