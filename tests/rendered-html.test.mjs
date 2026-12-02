import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("exports the Entropy Elephants landing page", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  assert.match(html, /<title>Entropy Elephants — Software Factory<\/title>/i);
  assert.match(html, /Ship ideas/);
  assert.match(html, /A GitHub issue enters/);
  assert.match(html, /Four stations/);
  assert.match(html, /Built-in brakes/i);
  assert.match(html, /og\.png/);
  assert.match(html, /github\.com\/connor-mcshane\/entropy-elephants-factory\/issues\/new\/choose/);
  assert.match(html, /<a href="https:\/\/github\.com\/connor-mcshane\/entropy-elephants-factory\/blob\/main\/docs\/FACTORY\.md">Read the factory operating guide →<\/a>/);
  assert.match(html, /CODEX/);
  assert.doesNotMatch(html, /CLAUDE.*READY/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("has project metadata and no disposable starter preview", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Entropy Elephants/);
  assert.match(layout, /Issue in\. Tested change out\./);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await access(new URL("../public/og.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
