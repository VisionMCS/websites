import type { BagItem } from "../data/gallery";

export interface BagInput { i: number; size: string; frame: string; qty: number }

// Merge an added line into the bag, clearing the "new" flag on prior rows. / 合并购物袋行项。
export function mergeBag(bag: BagItem[], item: BagInput, maxQty = 9): BagItem[] {
  const idx = bag.findIndex((x) => x.i === item.i && x.size === item.size && x.frame === item.frame);
  const next = bag.map((x) => ({ ...x, new: false }));
  if (idx >= 0) next[idx] = { ...next[idx], qty: Math.min(maxQty, next[idx].qty + item.qty), new: true };
  else next.push({ ...item, new: true });
  return next;
}

export function bagTotal(bag: BagItem[], priceOf: (i: number) => number): number {
  return bag.reduce((s, x) => s + priceOf(x.i) * x.qty, 0);
}
