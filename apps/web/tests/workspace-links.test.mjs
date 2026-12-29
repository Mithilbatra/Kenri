import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const workspaceLink = 'href="/workspace/"';

function element(html, tag) {
  const start = html.indexOf(`<${tag}`);
  const end = html.indexOf(`</${tag}>`, start);
  assert.ok(start !== -1 && end !== -1, `exported page should contain <${tag}>`);
  return html.slice(start, end);
}

test("home page links to the workspace only when the header does (#403)", (t) => {
  const page = "apps/web/out/index.html";
  if (!fs.existsSync(page)) {
    t.skip(`${page} not present; run next build first`);
    return;
  }
  const html = fs.readFileSync(page, "utf8");
  const main = element(html, "main");
  // The header is already gated on the workspace key, so it shows how this export was built.
  const configured = element(html, "header").includes(workspaceLink);

  assert.equal(main.includes(workspaceLink), configured);
  assert.equal(main.includes('href="#checks"'), !configured);
});

test("empty catalog falls back to the home page checks without a workspace (#403)", () => {
  // The empty state renders after the client-side search, so it is not in the exported HTML.
  const catalog = fs.readFileSync("apps/web/src/app/catalog.tsx", "utf8");
  assert.doesNotMatch(catalog, /href="\/workspace\/"/);
  // The catalog is on /programs/, which has no #checks section of its own.
  assert.match(catalog, /href=\{workspaceKey \? "\/workspace\/" : "\/#checks"\}/);
});
