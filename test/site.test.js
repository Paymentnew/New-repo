import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const publicDir = new URL("../public/", import.meta.url);
const html = readFileSync(new URL("index.html", publicDir), "utf8");

test("every in-page link resolves to a unique target", () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `Missing target: ${target}`);
  }
});

test("main navigation links to every family information section", () => {
  const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
  for (const section of [
    "about",
    "academics",
    "admissions",
    "events",
    "contact",
  ]) {
    assert.ok(
      nav.includes(`href="#${section}"`),
      `Missing navigation link: ${section}`,
    );
  }
});

test("each local stylesheet, image, and icon is present", () => {
  const assets = [...html.matchAll(/\b(?:href|src)="\/([^"/]+)"/g)].map(
    ([, path]) => path,
  );
  assert.deepEqual(
    new Set(assets),
    new Set(["crest.svg", "styles.css", "campus.svg"]),
  );
  for (const asset of assets) {
    assert.ok(
      readFileSync(new URL(asset, publicDir)).length > 0,
      `Empty asset: ${asset}`,
    );
  }
});
