import { ASSET, SHEET_W, SHEET_H, cellRect } from "../data/gallery";

// Apply one sheet-cropped print to a DOM element via background-size/position.
// The shared contact sheet is never sliced or re-hosted. / 共享贴图永不切片或转存。
export function applyCropToEl(el: HTMLElement | null, i: number): void {
  if (!el) return;
  const r = cellRect(i);
  const W = el.clientWidth || el.offsetWidth, Ht = el.clientHeight || el.offsetHeight;
  if (!W || !Ht) return;
  const sX = W / r.w, sY = Ht / r.h;
  el.style.backgroundImage = `url("${ASSET}")`;
  el.style.backgroundSize = `${SHEET_W * sX}px ${SHEET_H * sY}px`;
  el.style.backgroundPosition = `${-r.x * sX}px ${-r.y * sY}px`;
  el.style.backgroundRepeat = "no-repeat";
}
