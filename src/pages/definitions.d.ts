import type { SiteContent } from "../content/types";
interface Definition {
  id: string;
  path: string;
  component: string;
  collection?: string;
  title: string;
  description?: string;
}
export function expandPages(
  content: SiteContent,
  definitions: Definition[],
): { page: string; id: string; title: string; description: string }[];
