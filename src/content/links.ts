import { locale, localizedPath } from "./index";

/**
 * Resolve an absolute-from-root-relative URL for a registered page id, with an
 * optional record id for detail routes and an optional hash fragment for
 * shareable in-page state. 为已注册页面解析 URL；详情路由可带记录 id，可选 hash
 * 片段用于可分享的页面内状态。
 */
export function pageUrl(
  page = "dashboard",
  params: Record<string, string> = {},
  hash = "",
) {
  return `${localizedPath(locale, page, params.id ?? "")}${hash}`;
}
