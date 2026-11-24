import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { pages } from "../scripts/build_absinthe.mjs";
import { recipes } from "../scripts/absinthe/data.mjs";

const read = (p) => readFile(new URL(`../public/${p}`, import.meta.url), "utf8");
const en = await read("absinthe/index.html");
const sv = await read("absinthe/sv/index.html");
const home = await read("index.html");

test("the absinthe pages are up to date (run npm run build-absinthe)", () => {
  assert.equal(en, pages.en);
  assert.equal(sv, pages.sv);
});

test("there is a full Swedish page and a full English page, each in one language", () => {
  assert.match(sv, /<html lang="sv">/);
  assert.match(en, /<html lang="en">/);
  for (const r of recipes) {
    assert.ok(sv.includes(`<h3>${r.title.sv}</h3>`), `sv: ${r.id}`);
    assert.ok(en.includes(`<h3>${r.title.en}</h3>`), `en: ${r.id}`);
    assert.ok(!sv.includes(`<h3>${r.title.en}</h3>`), `sv page has English title ${r.id}`);
  }
  // No language is hidden with CSS or JavaScript: each page shows all its text.
  for (const page of [sv, en]) assert.ok(!page.includes("data-lang"), "no hidden language switch");
});

test("each page links to the other language near the top, and the home page links both", () => {
  assert.ok(en.indexOf('href="/absinthe/sv/"') < en.indexOf("<h1"), "English page links to Swedish before the title");
  assert.ok(sv.indexOf('href="/absinthe/"') < sv.indexOf("<h1"), "Swedish page links to English before the title");
  assert.ok(home.includes('href="/absinthe/"'));
  assert.ok(home.includes('href="/absinthe/sv/"'));
});

// Values read from the Gallica scan. Other versions of the text have these wrong.
function row(recipeId, frName, n = 0) {
  const r = recipes.find((x) => x.id === recipeId);
  const found = r.parts.flatMap((p) => p.rows || []).filter((x) => x[2] === frName);
  if (!found[n]) throw new Error(`${recipeId}: no row ${frName}`);
  return found[n][3];
}

test("verified quantities from the scan", () => {
  assert.equal(row("pontarlier", "alcool à 85 degrés"), "95 l"); // OCR: "05 litres"
  assert.equal(row("blanche", "alcool à 85 degrés"), "96 l"); // 2004 transcription: 95
  assert.equal(row("essences", "essence d'anis"), "10 g"); // missing in OCR
  assert.equal(row("extra-fine", "carvi"), "500 g"); // OCR mixes up carvi and angélique
  assert.equal(row("extra-fine", "racines d'angélique"), "250 g");
  assert.equal(row("montpellier", "coriandre"), "500 g");
  assert.equal(row("montpellier", "semences d'angélique"), "400 g");
  assert.equal(row("fine", "hysope"), "600 g");
  assert.equal(row("fine", "mélisse"), "800 g");
  assert.equal(row("essences", "essence d'hysope", 1), "5 g"); // fine; 2004 transcription: 3 g
});

test("every recipe shows its scans, and the scan files exist", async () => {
  assert.equal(recipes.length, 12);
  for (const r of recipes) {
    for (const p of r.pages) {
      assert.ok(en.includes(`/absinthe/scans/s${p}.jpg`), `en ${r.id} scan ${p}`);
      assert.ok(sv.includes(`/absinthe/scans/s${p}.jpg`), `sv ${r.id} scan ${p}`);
      await access(new URL(`../public/absinthe/scans/s${p}.jpg`, import.meta.url));
    }
  }
});

test("Swedish amounts use a decimal comma, English a point", () => {
  assert.ok(sv.includes(">2,5 kg<") && !sv.includes(">2.5 kg<"));
  assert.ok(en.includes(">2.5 kg<") && !en.includes(">2,5 kg<"));
});

test("both pages credit Gallica and link the full book", () => {
  for (const page of [sv, en]) {
    assert.ok(page.includes("Source gallica.bnf.fr / BnF"));
    assert.ok(page.includes("https://gallica.bnf.fr/ark:/12148/bd6t54134351"));
  }
});
