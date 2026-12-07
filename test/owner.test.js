import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");

test("the homepage says that Håkan Niska owns it", () => {
  assert.match(html, /<meta name="author" content="Håkan Niska">/);
  const header = html.match(/<header>([\s\S]*?)<\/header>/)[1];
  assert.match(header, /Håkan Niska/, "name not in the header intro");
});

test("the footer has only the contact address, no 'Made by' sentence", () => {
  const footer = html.match(/<footer>([\s\S]*?)<\/footer>/)[1];
  assert.doesNotMatch(footer, /Made by/);
  assert.match(footer, /^Contact: <span class="contact"/);
});
