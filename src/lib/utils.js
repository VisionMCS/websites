import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names with Tailwind-aware de-duplication. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
