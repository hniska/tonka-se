import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");

test("the homepage does not contain the email address as plain text", () => {
  assert.doesNotMatch(html, /hakan@niska/);
  assert.doesNotMatch(html, /mailto:hakan/);
});

test("the footer has an obfuscated contact address that decodes to hakan@niska.com", () => {
  const footer = html.match(/<footer>([\s\S]*?)<\/footer>/);
  assert.ok(footer, "footer not found");
  const span = footer[1].match(/data-u="([^"]+)" data-d="([^"]+)"/);
  assert.ok(span, "contact span with data-u and data-d not found in footer");
  const reverse = (s) => s.split("").reverse().join("");
  assert.equal(reverse(span[1]) + "@" + reverse(span[2]), "hakan@niska.com");
});

test("the page script builds a mailto link from the contact span", () => {
  assert.match(html, /\[data-u\]/);
  assert.match(html, /"mailto:"/);
});

test("the footer link uses the page accent color, not the default browser blue", () => {
  const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
  assert.match(style, /footer a\s*\{[^}]*color:\s*var\(--accent\)/);
});
