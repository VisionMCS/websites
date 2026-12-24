import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

/**
 * Guards the documentation ↔ code contract for the backend plug-in seam and the
 * in-session deal detail decision. 守护“后端接入文档 ↔ 代码”的一致性以及
 * “交易详情不落静态路由”的设计决策。
 */

const provider = await readFile(
  new URL("../src/components/crm/CrmProvider.tsx", import.meta.url),
  "utf8",
);
const guide = await readFile(
  new URL("../src/content/DATA-SOURCE.md", import.meta.url),
  "utf8",
);
const registry = JSON.parse(
  await readFile(new URL("../src/pages/registry.json", import.meta.url), "utf8"),
);

// Action names declared in the reducer union. reducer 联合类型中的 action 名。
const actions = [...provider.matchAll(/\|\s*\{\s*type:\s*"([^"]+)"/g)].map(
  (match) => match[1],
);

test("every CrmProvider action is documented in DATA-SOURCE.md", () => {
  assert.ok(actions.length >= 6, "expected the write seam to expose actions");
  for (const action of actions) {
    // `toast`/`dismiss-toast`/`set-theme` are UI-only; entity writes must be listed.
    if (["toast", "dismiss-toast", "set-theme"].includes(action)) continue;
    assert.ok(
      guide.includes(`\`${action}\``),
      `DATA-SOURCE.md must map the "${action}" action to a request`,
    );
  }
});

test("DATA-SOURCE.md states the honesty constraints for integrations", () => {
  for (const topic of [
    "No credentials",
    "loading",
    "empty",
    "error",
    "business.json",
    "Do not claim success",
  ]) {
    assert.ok(
      guide.toLowerCase().includes(topic.toLowerCase()),
      `DATA-SOURCE.md must cover "${topic}"`,
    );
  }
});

test("deal detail is an in-session dialog, not a pre-rendered route", () => {
  const detailRoutes = registry.filter((entry) => entry.path.includes("{id}"));
  assert.deepEqual(
    detailRoutes.map((entry) => entry.path),
    ["contacts/{id}/"],
    "only contacts may own a pre-rendered detail route (static file budget)",
  );
  assert.ok(
    registry.some((entry) => entry.id === "deals" && entry.path === "deals/"),
    "deals keeps its list route",
  );
  const dealsEntry = registry.find((entry) => entry.id === "deals");
  assert.equal(
    dealsEntry.collection,
    undefined,
    "deals must not expand per-record pages",
  );
});

test("pipeline renders stage-grouped tables from crm components", async () => {
  const page = await readFile(
    new URL("../src/pages/Pipeline.tsx", import.meta.url),
    "utf8",
  );
  assert.match(page, /PipelineStages/, "pipeline page must use the stage tables");
  assert.doesNotMatch(page, /PipelineBoard/, "the card board has been removed");
});
