import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

/**
 * Locks the table rhythm contract. Header cells must carry an authored minimum height
 * from tokens.css, every list must build its header through the ui/table primitive, and
 * nothing inside a table may rely on a percentage height: a table cell resolves
 * height:100% unreliably, which is what collapsed these headers to text height.
 * 锁定表格节奏约束:表头最低高度必须来自 tokens.css 令牌;所有列表必须经 ui/table
 * 原语构建表头;表格内禁止依赖百分比高度——表格单元内 height:100% 解析不可靠,
 * 正是本次表头塌缩成文字高度的原因。
 */

const tokens = await readFile(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);
const table = await readFile(
  new URL("../src/components/ui/table.tsx", import.meta.url),
  "utf8",
);
const dataTable = await readFile(
  new URL("../src/components/admin/DataTable.tsx", import.meta.url),
  "utf8",
);

function tokenValue(name) {
  const match = tokens.match(new RegExp(`--${name}:\\s*(\\d+)px\\s*;`));
  assert.ok(match, `--${name} must be authored as a px value in tokens.css`);
  return Number.parseInt(match[1], 10);
}

test("table header and row heights are authored tokens, not utility defaults", () => {
  const header = tokenValue("table-header-height");
  const row = tokenValue("table-row-min-height");
  assert.ok(
    header >= 44,
    `--table-header-height must give the header real presence (>= 44px), got ${header}`,
  );
  assert.ok(row >= 40, `--table-row-min-height must be >= 40px, got ${row}`);
  assert.ok(
    header >= row,
    "the header should not sit shorter than a data row, or the table reads top-heavy",
  );
});

test("the table primitive consumes those tokens", () => {
  assert.match(
    table,
    /TableHead[\s\S]{0,400}h-\[var\(--table-header-height\)\]/,
    "TableHead must size itself from --table-header-height",
  );
  assert.match(
    table,
    /TableCell[\s\S]{0,400}h-\[var\(--table-row-min-height\)\]/,
    "TableCell must size itself from --table-row-min-height",
  );
  // A fixed utility height is the single-source rule this template follows.
  // 直书的工具类高度违反"令牌为唯一来源"。
  assert.doesNotMatch(table, /\bh-\d+\b/, "no hardcoded Tailwind height in ui/table.tsx");
});

test("DataTable builds headers through the primitive", () => {
  assert.doesNotMatch(
    dataTable,
    /<th\b/,
    "a bare <th> skips the primitive and silently loses the authored height",
  );
  assert.ok(
    /<TableHead\b/.test(dataTable),
    "DataTable must render headers with TableHead",
  );
});

test("no header control depends on a collapsing percentage height", () => {
  for (const [name, source] of [
    ["ui/table.tsx", table],
    ["admin/DataTable.tsx", dataTable],
  ]) {
    assert.doesNotMatch(
      source,
      /\bh-full\b/,
      `${name}: a table cell cannot resolve height:100%; use the explicit token height`,
    );
  }
  const sized = dataTable.match(/h-\[var\(--table-header-height\)\]/g) ?? [];
  assert.ok(
    sized.length >= 2,
    "sortable and plain header cells must be given the same authored height",
  );
});

test("every authored table token is actually consumed", () => {
  for (const name of ["table-header-height", "table-row-min-height"]) {
    const consumed = `${table}\n${dataTable}`.includes(`var(--${name})`);
    assert.ok(
      consumed,
      `--${name} is defined but unused: drop it or wire it into the table`,
    );
  }
});
