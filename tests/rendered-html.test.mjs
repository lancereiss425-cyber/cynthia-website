import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function fetchPath(path) {
  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders development preview metadata", async () => {
  const response = await fetchPath("/");

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
});

test("renders every public experience with one H1 and no starter copy", async () => {
  const routes = [
    "/",
    "/story",
    "/music",
    "/ministry",
    "/watch",
    "/connect",
    "/stewardship",
    "/privacy",
  ];

  for (const route of routes) {
    const response = await fetchPath(route);
    assert.equal(response.status, 200, `${route} should return 200`);
    const html = await response.text();
    assert.equal((html.match(/<h1(?:\s|>)/gi) ?? []).length, 1, `${route} should render one H1`);
    assert.doesNotMatch(html, /Starter Project|Ship something real/i);
    assert.doesNotMatch(
      html,
      /private concept|unofficial preview|awaiting Cynthia|concept pending review/i,
      `${route} should not carry handoff-only status language`,
    );
    assert.match(html, /Cynthia Rotenberger/i);
  }
});

test("keeps the website out of search indexes during handoff", async () => {
  const response = await fetchPath("/robots.txt");
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /User-Agent:\s*\*/i);
  assert.match(body, /Disallow:\s*\//i);
});

test("ships a sticky, mobile-first navigation and bounded heroes", async () => {
  const response = await fetchPath("/");
  const html = await response.text();
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(html, /aria-controls=["']mobile-primary-navigation["']/i);
  assert.match(html, /aria-expanded=["']false["']/i);
  assert.doesNotMatch(html, /gift-note/i);
  assert.match(css, /\.site-header\s*\{[^}]*position:\s*sticky/si);
  assert.match(css, /@media\s*\(max-width:\s*760px\)[\s\S]*\.home-hero\s*\{[^}]*100svh\s*-\s*68px/si);
  assert.match(css, /@media\s*\(max-width:\s*760px\)[\s\S]*\.page-hero\s*\{[^}]*min-height:\s*auto/si);
  assert.match(css, /\.mobile-nav__panel a\s*\{[^}]*min-height:\s*50px/si);
});
