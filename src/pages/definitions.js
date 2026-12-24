import contacts from "../content/data/contacts.json" with { type: "json" };
import leads from "../content/data/leads.json" with { type: "json" };
import deals from "../content/data/deals.json" with { type: "json" };
import activities from "../content/data/activities.json" with { type: "json" };

/**
 * Language-neutral collections reachable from the registry through a
 * "data.<name>" path. Detail routes (for example contacts/{id}) are expanded
 * from this map so record identity never depends on a translation file.
 * 语言中性集合，可通过注册表的 "data.<名称>" 路径访问。详情路由（如 contacts/{id}）
 * 由此映射展开，使记录标识不依赖任何翻译文件。
 */
const DATA = { contacts, leads, deals, activities };

export function getValue(object, path) {
  if (!path) return undefined;
  return path.split(".").reduce((value, key) => value?.[key], object);
}

export function collectionRecords(content, definition) {
  if (!definition.collection) return [null];
  if (definition.collection.startsWith("data.")) {
    const name = definition.collection.slice("data.".length);
    if (!(name in DATA))
      throw new Error(`Unknown data collection: ${definition.collection}`);
    return DATA[name];
  }
  return getValue(content, definition.collection);
}

export function expandPages(content, registry) {
  return registry.flatMap((definition) => {
    const records = collectionRecords(content, definition) ?? [null];
    if (!Array.isArray(records))
      throw new Error(`Invalid collection: ${definition.collection}`);
    return records.map((record) => {
      const source = record ?? content;
      const title = getValue(source, definition.title);
      const description = definition.description
        ? getValue(source, definition.description)
        : content.meta.description;
      if (typeof title !== "string" || typeof description !== "string")
        throw new Error(`Missing page metadata: ${definition.id}`);
      return {
        page: definition.id,
        id: record?.id ?? "",
        title:
          definition.id === "dashboard"
            ? title
            : `${title} | ${content.meta.title}`,
        description,
      };
    });
  });
}

export { DATA };
