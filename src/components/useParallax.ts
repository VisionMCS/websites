import { useEffect, useRef } from "react";

/**
 * Dependency-free scroll parallax: translates the node by a factor of its distance
 * from the viewport centre, using a single throttled scroll listener.
 * 零依赖滚动视差：以元素到视口中心的距离乘系数做位移，单一节流滚动监听。
 *
 * - Returns a ref to attach to the moving element; depth is the max pixel travel.
 *   返回挂载 ref；depth 为最大位移像素。
 * - `prefers-reduced-motion` and missing APIs leave the element untouched.
 *   reduced-motion 或不支持时保持原样。
 * - The listener and animation frame are always cleaned up on unmount.
 *   卸载时始终移除监听并取消动画帧。
 */
export function useParallax<T extends HTMLElement>(depth = 28) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const centre = rect.top + rect.height / 2 - window.innerHeight / 2;
      const ratio = Math.max(-1, Math.min(1, centre / (window.innerHeight / 2)));
      node.style.transform = `translate3d(0, ${(ratio * depth).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [depth]);
  return ref;
}
