// Style rules for the homepage. See "Add a project" in README.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];

test("the page has no emoji (text symbols such as ⌥ ⌘ → are permitted)", () => {
  const found = body.match(/[\p{Emoji_Presentation}️]/gu);
  assert.equal(found, null, `emoji found: ${found?.join(" ")}`);
});

test("the footer does not tell where the site is hosted", () => {
  const footer = html.match(/<footer>([\s\S]*?)<\/footer>/)[1];
  assert.doesNotMatch(footer, /Cloudflare/i);
});

test("nothing moves on hover", () => {
  assert.doesNotMatch(style, /transform\s*:|translate/i);
});

test("section headings are normal headings, not small uppercase labels", () => {
  const h2 = style.match(/(^|[\s}])h2\s*\{([^}]*)\}/);
  assert.ok(h2, "no h2 rule");
  assert.doesNotMatch(h2[2], /text-transform/);
  assert.doesNotMatch(h2[2], /letter-spacing/);
});

test("there are no language pills and no EN marker", () => {
  assert.doesNotMatch(body, /class="[^"]*\btag\b/);
  assert.doesNotMatch(body, />\s*EN\s*</);
});

// The text from the opening tag of an element to the matching closing tag (no nesting of the same tag name in a card).
function blocks(tagRe, closeTag) {
  return [...body.matchAll(tagRe)].map((m) => body.slice(m.index, body.indexOf(closeTag, m.index) + closeTag.length));
}

test("only a live app or the game is a card, and each card has a screenshot", () => {
  const cards = [...body.matchAll(/<(a|div)\b[^>]*class="[^"]*\bcard\b[^"]*"[^>]*>/g)].map((m) =>
    body.slice(m.index, body.indexOf(`</${m[1]}>`, m.index)),
  );
  assert.equal(cards.length, 4, "expected 4 cards: bostad, skogskartan, skoter, eclipse-gambit");
  for (const card of cards) assert.match(card, /<img class="shot"/, `card without a screenshot: ${card.slice(0, 80)}`);
  for (const name of ["bostad", "skogskartan", "skoter", "eclipse-gambit"]) {
    assert.ok(cards.some((c) => c.includes(`/img/${name}.webp`)), `no card for ${name}`);
  }
});

test("the book, the code projects and the MCP servers are rows in a plain list", () => {
  const lists = blocks(/<ul class="list">/g, "</ul>");
  const items = lists.flatMap((l) => [...l.matchAll(/<li\b[\s\S]*?<\/li>/g)].map((m) => m[0]));
  const expect = [
    "/absinthe/",
    "https://github.com/hniska/audio-geolocation-public",
    "https://github.com/hniska/smhi-esp32-display",
    "https://github.com/hniska/hoptrace",
    "https://github.com/hniska/record-meeting-public",
    "https://github.com/hniska/dayblink",
    "https://github.com/hniska/sms-backup",
    "https://trafikverket-mcp-worker.hakan-3a6.workers.dev/mcp",
    "https://smhi-mcp.hakan-3a6.workers.dev/mcp",
  ];
  assert.equal(items.length, expect.length);
  for (const target of expect) assert.ok(items.some((li) => li.includes(target)), `no list row for ${target}`);
});

test("all old links are still on the page", () => {
  for (const href of [
    "https://bostad.tonka.se",
    "https://skogskartan.tonka.se",
    "https://skoter.tonka.se",
    "/eclipse-gambit/",
    "https://github.com/hniska/eclipse-gambit",
    "/absinthe/",
    "/absinthe/sv/",
    "https://github.com/hniska/audio-geolocation-public",
    "https://github.com/hniska/smhi-esp32-display",
    "https://github.com/hniska/hoptrace",
    "https://github.com/hniska/record-meeting-public",
    "https://github.com/hniska/dayblink",
    "https://github.com/hniska/sms-backup",
  ]) {
    assert.ok(body.includes(`href="${href}"`), `link missing: ${href}`);
  }
});

test("the Eclipse Gambit text still tells that Claude made the game", () => {
  assert.match(body, /I let Claude Opus 5\.5 make all of it/);
});

test("each MCP address is in a <code> directly before its Copy button", () => {
  // The Copy script reads button.previousElementSibling, and check_links.mjs reads <code>https://…/mcp</code>.
  const pairs = body.match(/<code>https:\/\/[^<]+\/mcp<\/code>\s*<button type="button" data-copy>/g) || [];
  assert.equal(pairs.length, 2);
});

test("links in the list rows use the accent color", () => {
  assert.match(style, /\.list a\s*\{[^}]*color:\s*var\(--accent\)/);
  assert.match(style, /\.list a:focus-visible/);
});

test("the Swedish marker does not break between 'in' and 'Swedish'", () => {
  assert.match(style, /\.lang\s*\{[^}]*white-space:\s*nowrap/);
});

test("a thumbnail in a list row is a link that keyboard and screen reader users skip (the name is the link)", () => {
  const thumbs = [...body.matchAll(/<a\b[^>]*>\s*<img class="thumb"/g)].map((m) => m[0]);
  assert.equal(thumbs.length, 6);
  for (const t of thumbs) {
    assert.match(t, /tabindex="-1"/);
    assert.match(t, /aria-hidden="true"/);
  }
});
