import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import business from "../src/content/business.json" with { type: "json" };

const root = new URL("../", import.meta.url);
const read = async (name) =>
  JSON.parse(await readFile(new URL(`src/content/data/${name}`, root), "utf8"));
const users = await read("users.json");
const contacts = await read("contacts.json");
const leads = await read("leads.json");
const deals = await read("deals.json");
const activities = await read("activities.json");

const userIds = new Set(users.map((u) => u.id));
const contactIds = new Set(contacts.map((c) => c.id));
const dealIds = new Set(deals.map((d) => d.id));
const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);

test("entity id spaces are unique", () => {
  for (const [name, rows] of Object.entries({ contacts, leads, deals, activities })) {
    assert.ok(rows.length >= 20, `${name} should have enough records to demo`);
    const ids = rows.map((row) => row.id);
    assert.equal(new Set(ids).size, ids.length, `duplicate id in ${name}`);
  }
});

test("every entity references an existing owner user", () => {
  for (const row of [...contacts, ...leads, ...deals, ...activities])
    assert.ok(userIds.has(row.owner), `unknown owner ${row.owner} on ${row.id}`);
});

test("contact enums and dates satisfy the type contract", () => {
  for (const contact of contacts) {
    assert.ok(["active", "prospect", "archived"].includes(contact.status));
    assert.ok(business.sources.includes(contact.source));
    assert.ok(isDate(contact.createdAt) && isDate(contact.lastContact));
    assert.ok(Array.isArray(contact.tags));
  }
});

test("lead enums satisfy the type contract", () => {
  for (const lead of leads) {
    assert.ok(business.leadStatuses.includes(lead.status));
    assert.ok(business.sources.includes(lead.source));
    assert.ok(typeof lead.value === "number" && lead.value >= 0);
    assert.ok(typeof lead.score === "number");
    assert.ok(isDate(lead.createdAt));
  }
});

test("deal stages link to valid contacts and probability is bounded", () => {
  for (const deal of deals) {
    assert.ok(business.stages.includes(deal.stage), `bad stage ${deal.stage}`);
    assert.ok(contactIds.has(deal.contactId), `unknown contact ${deal.contactId}`);
    assert.ok(deal.amount >= 0);
    assert.ok(deal.probability >= 0 && deal.probability <= 100);
    assert.ok(isDate(deal.expectedClose));
  }
});

test("activities reference valid contacts and deals", () => {
  for (const activity of activities) {
    assert.ok(business.activityTypes.includes(activity.type));
    assert.ok(contactIds.has(activity.contactId));
    if (activity.dealId) assert.ok(dealIds.has(activity.dealId));
    assert.ok(typeof activity.done === "boolean");
  }
});
