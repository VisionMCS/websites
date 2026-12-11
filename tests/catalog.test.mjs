import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const catalog = JSON.parse(
  await readFile(new URL("../src/data/catalog.json", import.meta.url), "utf8"),
);

const cellRect = (i) => {
  const { cols, rows, inset } = catalog.asset;
  const c = i % 3, r = Math.floor(i / 3);
  return {
    x: cols[c][0] + inset,
    y: rows[r][0] + inset,
    w: cols[c][1] - cols[c][0] - 2 * inset,
    h: rows[r][1] - rows[r][0] - 2 * inset,
  };
};

test("catalog has nine well-formed prints with unique titles and artists", () => {
  assert.equal(catalog.prints.length, 9);
  const titles = new Set(), artists = new Set();
  for (const p of catalog.prints) {
    assert.equal(typeof p.t, "string"); assert.ok(p.t.length);
    assert.equal(typeof p.a, "string"); assert.ok(p.a.length);
    assert.equal(typeof p.d, "string"); assert.ok(p.d.length);
    assert.ok(Number.isInteger(p.y) && p.y > 1900 && p.y <= 2100, `year ${p.y}`);
    assert.ok(p.p > 0, `price ${p.p}`);
    titles.add(p.t); artists.add(p.a);
  }
  assert.equal(titles.size, 9); assert.equal(artists.size, 9);
});

test("sheet crops stay in bounds and each cell is distinct", () => {
  const { w, h } = catalog.asset.sheet;
  const seen = new Set();
  for (let i = 0; i < 9; i++) {
    const r = cellRect(i);
    assert.ok(r.w > 0 && r.h > 0, `cell ${i} positive`);
    assert.ok(r.x >= 0 && r.y >= 0, `cell ${i} non-negative origin`);
    assert.ok(r.x + r.w <= w, `cell ${i} within width`);
    assert.ok(r.y + r.h <= h, `cell ${i} within height`);
    seen.add(`${r.x},${r.y}`);
  }
  assert.equal(seen.size, 9, "3x3 grid cells are distinct");
});

test("artwork is a self-hosted relative asset, never an external hot-link", () => {
  const url = catalog.asset.url;
  assert.ok(!/^https?:\/\//i.test(url), `asset must not be a remote URL: ${url}`);
  assert.ok(url.startsWith("./"), `asset must be a relative self-hosted path: ${url}`);
  assert.ok(/\.(png|jpe?g|webp)$/i.test(url), `asset must be an image file: ${url}`);
});

test("options and accordions are complete", () => {
  for (const k of ["Paper", "Size", "Signature", "Frame"]) {
    assert.ok(Array.isArray(catalog.opts[k]) && catalog.opts[k].length > 0, k);
  }
  assert.equal(catalog.opts.Size.length, 4);
  assert.equal(catalog.acc.length, 3);
  for (const a of catalog.acc) { assert.ok(a.h); assert.ok(a.body); }
});
