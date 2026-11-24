// Build the absinthe pages from scripts/absinthe/data.mjs:
//   public/absinthe/index.html     English
//   public/absinthe/sv/index.html  Swedish
// Each page is complete in one language and links to the other at the top.
// Run: npm run build-absinthe. The test fails if the committed pages are not up to date.
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { recipes, glossary, corrections, QS } from "./absinthe/data.mjs";

const GALLICA_1891 = "https://gallica.bnf.fr/ark:/12148/bd6t54134351";
const GALLICA_1926 = "https://gallica.bnf.fr/ark:/12148/bpt6k3411209j";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Swedish writes decimals with a comma.
const sv = (s) => String(s).replace(/(\d)\.(\d)/g, "$1,$2");
const amount = (a, lang) => (a === QS ? (lang === "sv" ? "så mycket som behövs" : "as much as needed") : lang === "sv" ? sv(a) : a);
// The language of the page that render() is building.
let L = "en";

// Pick the text for the current page language; wrap it in a tag if one is given.
const both = (svText, enText, tag = "", attrs = "") => {
  const text = L === "sv" ? svText : enText;
  return tag ? `<${tag}${attrs}>${text}</${tag}>` : text;
};

function pageList(pages) {
  const n = pages.length > 1 ? `${pages[0]}–${pages[pages.length - 1]}` : `${pages[0]}`;
  return both(`Bok s. ${n}`, `Book p. ${n}`);
}

function ingredientTable(rows) {
  const head = `<thead><tr><th>${both("Ingrediens", "Ingredient")}</th><th>${both("I boken", "In the book")}</th><th class="num">${both("Mängd", "Amount")}</th></tr></thead>`;
  const body = rows
    .map(([s, e, fr, a]) => `<tr><td>${both(esc(s), esc(e))}</td><td class="fr"><i lang="fr">${esc(fr)}</i></td><td class="num${a === QS ? " qs" : ""}">${both(esc(amount(a, "sv")), esc(amount(a, "en")))}</td></tr>`)
    .join("\n");
  return `<div class="table"><table>${head}<tbody>\n${body}\n</tbody></table></div>`;
}

function plainTable(cols, rows) {
  const head = `<thead><tr>${cols.sv.map((c, i) => `<th${i ? ' class="num"' : ""}>${both(esc(c), esc(cols.en[i]))}</th>`).join("")}</tr></thead>`;
  const body = rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class="num"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("\n");
  return `<div class="table"><table>${head}<tbody>\n${body}\n</tbody></table></div>`;
}

function steps(s) {
  if (!s) return "";
  const list = (items) => (items.length > 1 ? `<ol>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>` : `<p>${esc(items[0])}</p>`);
  return both(list(s.sv), list(s.en), "div");
}

function recipeSection(r) {
  const parts = r.parts
    .map((p) => {
      let html = `<h4>${both(esc(p.heading.sv), esc(p.heading.en))}</h4>`;
      if (p.text) html += both(esc(p.text.sv), esc(p.text.en), "p");
      if (p.rows) html += ingredientTable(p.rows);
      if (p.table) html += plainTable(p.cols, p.table);
      html += steps(p.steps);
      if (p.after) html += both(esc(p.after.sv), esc(p.after.en), "p");
      return html;
    })
    .join("\n");
  const notes = r.notes
    ? `<div class="note">${both(r.notes.sv.map((n) => `<p>${esc(n)}</p>`).join(""), r.notes.en.map((n) => `<p>${esc(n)}</p>`).join(""), "div")}</div>`
    : "";
  const scans = r.pages
    .map((p) => `<figure><img src="/absinthe/scans/s${p}.jpg" alt="Fritsch 1891, ${both("sidan", "page")} ${p}" loading="lazy" width="1067" height="1700"><figcaption>${both(`Sidan ${p}`, `Page ${p}`)}</figcaption></figure>`)
    .join("");
  return `<section class="recipe" id="${r.id}">
<h3>${both(esc(r.title.sv), esc(r.title.en))}</h3>
<p class="meta"><i lang="fr">${esc(r.fr)}</i> · ${pageList(r.pages)}</p>
${both(esc(r.dose.sv), esc(r.dose.en), "p")}
${parts}
${notes}
<details><summary>${both("Visa den skannade sidan", "Show the scanned page")}</summary><div class="scans">${scans}</div></details>
</section>`;
}

const toc = () => recipes.map((r) => `<li><a href="#${r.id}">${both(esc(r.title.sv), esc(r.title.en))}</a></li>`).join("");

const glossaryTable = () => `<div class="table"><table><thead><tr><th>${both("I boken", "In the book")}</th><th>${both("Betyder", "Means")}</th></tr></thead><tbody>
${glossary.map(([fr, s, e]) => `<tr><td><i lang="fr">${esc(fr)}</i></td><td>${both(esc(s), esc(e))}</td></tr>`).join("\n")}
</tbody></table></div>`;

const correctionsTable = () => `<div class="table"><table><thead><tr><th>${both("Recept", "Recipe")}</th><th>${both("Fel", "Wrong")}</th><th>${both("Rätt", "Right")}</th><th>${both("Var", "Where")}</th></tr></thead><tbody>
${corrections.map((c) => `<tr>${c.map((v) => `<td>${typeof v === "string" ? esc(v) : both(esc(v.sv), esc(v.en))}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;

const story = {
  sv: `
<p>År 1891 gav förlaget G. Masson i Paris ut <i lang="fr">Nouveau traité de la fabrication des liqueurs d'après les procédés les plus récents</i>, "Ny handbok i likörtillverkning enligt de senaste metoderna". Författaren, J. Fritsch, var redaktionssekreterare på branschtidningen <i lang="fr">Journal de la Distillerie française</i>. Boken har 554 sidor och 51 bilder, och den är skriven för yrkesdestillatörer: pannor, likörer, sirap, likörviner, frukt i sprit och mycket annat. En tredje upplaga kom 1926.</p>
<p>Boken kom ut när absinten var som mest populär i Frankrike. Drycken började i Val-de-Travers i Schweiz i slutet av 1700-talet. Från 1805 gjorde Pernod absint i Pontarlier, strax över gränsen i Frankrike, och staden blev absintens huvudstad. På 1880- och 1890-talen var absint Frankrikes stora aperitif, "den gröna timmen". Sedan kom nykterhetsrörelsen: Schweiz förbjöd absint 1910 och Frankrike 1915.</p>
<p>Kapitel XV visar alltså hur absint tillverkades i stor skala före förbuden. Här finns recepten från Pontarlier, Montpellier och Fougerolles, färgningen med romersk malört och isop, men också genvägarna för billig absint: eteriska oljor, färdigt extrakt och guajakharts som gör drycken grumlig.</p>
<p><strong>Om den här sidan.</strong> Detta är kapitlets sidor 385–401, översatta till svenska och engelska. Varje mängd är kontrollerad mot skanningen av originalboken på Gallica, Frankrikes nationalbibliotek. En fransk transkription av kapitlet har spridits på nätet sedan 2004, och Gallicas egen OCR-text har fler fel. Rättelserna står längst ner, och varje recept visar den skannade sidan.</p>`,
  en: `
<p>In 1891 the Paris publisher G. Masson printed <i lang="fr">Nouveau traité de la fabrication des liqueurs d'après les procédés les plus récents</i>, "New treatise on making liqueurs by the most recent methods". The author, J. Fritsch, was editorial secretary of the trade paper <i lang="fr">Journal de la Distillerie française</i>. The book has 554 pages and 51 figures, and it is written for professional distillers: stills, liqueurs, syrups, liqueur wines, fruit in spirits and much more. A third edition came out in 1926.</p>
<p>The book appeared when absinthe was at the height of its popularity in France. The drink began in the Val-de-Travers in Switzerland at the end of the 18th century. From 1805 Pernod made absinthe in Pontarlier, just over the border in France, and the town became the capital of absinthe. In the 1880s and 1890s absinthe was France's great aperitif, "the green hour". Then came the temperance movement: Switzerland banned absinthe in 1910 and France in 1915.</p>
<p>So chapter XV shows how absinthe was made commercially before the bans. It has the recipes from Pontarlier, Montpellier and Fougerolles and the colouring with Roman wormwood and hyssop, but also the shortcuts for cheap absinthe: essential oils, a ready-made extract, and guaiac resin to make the drink turn cloudy.</p>
<p><strong>About this page.</strong> These are pages 385–401 of the chapter, translated into Swedish and English. Every quantity was checked against the scan of the original book at Gallica, the French national library. A French transcription of the chapter has been on the web since 2004, and Gallica's own OCR text has more errors. The corrections are at the bottom, and each recipe shows the scanned page.</p>`,
};

const findBook = {
  sv: `
<ul>
<li><a href="${GALLICA_1891}">Upplagan från 1891 på Gallica</a>. Läs den i webbläsaren, eller klicka på <em>Télécharger / Download</em>, välj PDF och "hela dokumentet". Filen är cirka 280 MB. Gallica visar ibland en robotkontroll först.</li>
<li><a href="${GALLICA_1926}">Tredje upplagan från 1926 på Gallica</a>. Recepten där är inte kontrollerade mot den här sidan.</li>
<li>Gallica har också OCR-texten (<em>Mode texte</em>), som går att söka i. Lita inte på siffrorna i den: kontrollera mot sidbilden.</li>
</ul>
<p>Boken är fri från upphovsrätt. Gallica tillåter fri icke-kommersiell återanvändning om källan anges: "Source gallica.bnf.fr / BnF".</p>`,
  en: `
<ul>
<li><a href="${GALLICA_1891}">The 1891 edition at Gallica</a>. Read it in the browser, or click <em>Télécharger / Download</em>, choose PDF and "the entire document". The file is about 280 MB. Gallica sometimes shows a robot check first.</li>
<li><a href="${GALLICA_1926}">The third edition of 1926 at Gallica</a>. Its recipes were not checked for this page.</li>
<li>Gallica also has the OCR text (<em>Mode texte</em>), which you can search. Do not trust its numbers: check them against the page image.</li>
</ul>
<p>The book is in the public domain. Gallica allows free non-commercial reuse with the credit "Source gallica.bnf.fr / BnF".</p>`,
};

const method = {
  sv: `
<ol>
<li><strong>Råvaror.</strong> Använd väl torkade örter utan mögel. Hos malört och isop sitter den finaste aromen i bladen och blomtopparna, så repa av bladen och använd ingen stjälk. Fritsch tycker att den enklaste sammansättningen ger den bästa absinten.</li>
<li><strong>Maceration.</strong> Lägg örterna i pannan med alkoholen och hälften av vattnet. Med allt vatten blir alkoholen för svag för att lösa ut aromen. Med ren starksprit drar örterna ihop sig. Låt dra 12–24 timmar, gärna längre.</li>
<li><strong>Destillation.</strong> Destillera långsamt och jämnt. Sluta ta hjärtat när det som rinner ut håller 60 %. Då behöver du inte rektifiera.</li>
<li><strong>För- och efterlopp.</strong> Ta undan dem och använd dem till billigare absint. Det mjölkiga som kommer sist innehåller mycket olja: häll det i nästa omgång.</li>
<li><strong>Färgning.</strong> Låt romersk malört och isop (ofta också citronmeliss och mynta) dra i det klara destillatet, varmt, vid destillatets egen styrka (75–76 %). Efter 12 timmar har vätskan tagit färg. Mer värme ger gulare färg och gräsig smak; mer romersk malört ger mörkare färg; mer isop ger en konjaksbrun ton.</li>
<li><strong>Spädning och lagring.</strong> Späd först efter färgningen, när absinten har svalnat. Lagra på fat: "det är tiden som fullbordar kvaliteten".</li>
</ol>`,
  en: `
<ol>
<li><strong>Raw materials.</strong> Use well-dried herbs without mould. In wormwood and hyssop the finest aroma is in the leaves and flowering tops, so strip the leaves and use no stalks. Fritsch thinks the simplest recipe gives the best absinthe.</li>
<li><strong>Maceration.</strong> Put the herbs in the still with the alcohol and half of the water. With all the water, the alcohol is too weak to take up the aroma. In pure strong spirit, the herbs shrink. Steep for 12–24 hours, longer if you can.</li>
<li><strong>Distillation.</strong> Distil slowly and evenly. Stop collecting the heart when the spirit that runs out is at 60 %. Then you do not need to rectify.</li>
<li><strong>Heads and tails.</strong> Keep them apart and use them for cheaper absinthe. The milky liquid at the end holds much oil: add it to the next batch.</li>
<li><strong>Colouring.</strong> Steep Roman wormwood and hyssop (often also lemon balm and mint) in the clear distillate, warm, at the strength it has from the still (75–76 %). After 12 hours the liquid has its colour. More heat gives a yellower colour and a grassy taste; more Roman wormwood gives a darker colour; more hyssop gives a cognac-brown tint.</li>
<li><strong>Dilution and ageing.</strong> Dilute only after colouring, when the absinthe is cool. Age it in casks: "it is time that completes the quality".</li>
</ol>`,
};

const URLS = { en: "/absinthe/", sv: "/absinthe/sv/" };

function render(lang) {
  L = lang;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${both("Absint 1891", "Absinthe 1891")} · tonka.se</title>
<meta name="description" content="${both(
    "Absintkapitlet ur J. Fritschs handbok i likörtillverkning från 1891, översatt till svenska och kontrollerat mot den skannade originalboken.",
    "The absinthe chapter of J. Fritsch's 1891 distilling handbook, translated into English and checked against the scan of the original book.",
  )}">
<link rel="canonical" href="https://tonka.se${URLS[lang]}">
<link rel="alternate" hreflang="en" href="https://tonka.se${URLS.en}">
<link rel="alternate" hreflang="sv" href="https://tonka.se${URLS.sv}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<!-- Generated by scripts/build_absinthe.mjs from scripts/absinthe/data.mjs. Do not edit by hand. -->
<style>
  :root {
    --bg: #f6f5f0; --surface: #ffffff; --text: #1d2420; --muted: #5b655f;
    --border: #dcdfd8; --accent: #1f4d3a; --accent-soft: #e4eee7; --note: #f3efe0;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #121614; --surface: #1a201d; --text: #e6ebe7; --muted: #9aa59f;
      --border: #2c3530; --accent: #8fd1ae; --accent-soft: #22302a; --note: #26261c;
    }
  }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 16px 48px; }
  a { color: var(--accent); }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 0.9rem; }
  .top a { text-decoration: none; }
  .other-lang { border: 1px solid var(--accent); background: var(--accent-soft); color: var(--accent); border-radius: 999px; padding: 4px 12px; font-weight: 600; white-space: nowrap; }
  h1 { margin: 28px 0 4px; font-size: 2rem; line-height: 1.2; letter-spacing: -0.02em; }
  .lede { margin: 0; color: var(--muted); }
  h2 { margin: 48px 0 12px; font-size: 1.3rem; }
  h3 { margin: 0 0 2px; font-size: 1.25rem; }
  h4 { margin: 20px 0 8px; font-size: 1rem; }
  .meta { margin: 0 0 10px; color: var(--muted); font-size: 0.9rem; }
  .recipe { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; margin: 16px 0; scroll-margin-top: 12px; }
  .toc { columns: 2; column-gap: 24px; padding-left: 20px; }
  .toc li { margin: 0 0 6px; break-inside: avoid; }
  @media (max-width: 480px) { .toc { columns: 1; } }
  .table { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 0.93rem; }
  th, td { text-align: left; vertical-align: top; padding: 6px 8px 6px 0; border-bottom: 1px solid var(--border); overflow-wrap: anywhere; }
  th { font-size: 0.8rem; color: var(--muted); font-weight: 600; }
  .num { text-align: right; white-space: nowrap; padding-right: 0; }
  .num.qs { white-space: normal; min-width: 6.5em; }
  td.fr { color: var(--muted); font-size: 0.85rem; }
  ol { padding-left: 22px; }
  li { margin: 4px 0; }
  .note { background: var(--note); border-radius: 8px; padding: 2px 12px; margin-top: 14px; font-size: 0.93rem; }
  details { margin-top: 14px; }
  summary { cursor: pointer; color: var(--accent); font-size: 0.93rem; }
  .scans { display: grid; gap: 12px; margin-top: 10px; }
  figure { margin: 0; }
  figure img { width: 100%; height: auto; border-radius: 6px; border: 1px solid var(--border); }
  figcaption { font-size: 0.8rem; color: var(--muted); }
  .warning { border-left: 3px solid var(--accent); padding: 2px 12px; color: var(--muted); font-size: 0.93rem; }
  footer { margin-top: 48px; color: var(--muted); font-size: 0.85rem; }
</style>
</head>
<body>
<main>
  <div class="top">
    <a href="/">← tonka.se</a>
    ${both(
      `<a class="other-lang" href="${URLS.en}" hreflang="en" lang="en">In English →</a>`,
      `<a class="other-lang" href="${URLS.sv}" hreflang="sv" lang="sv">På svenska →</a>`,
    )}
  </div>

  <h1>${both("Absint 1891", "Absinthe 1891")}</h1>
  ${both("Absintkapitlet ur J. Fritsch, <i lang=\"fr\">Nouveau traité de la fabrication des liqueurs</i>, Paris 1891. Översatt och kontrollerat mot originalet.", "The absinthe chapter of J. Fritsch, <i lang=\"fr\">Nouveau traité de la fabrication des liqueurs</i>, Paris 1891. Translated and checked against the original.", "p", ' class="lede"')}

  <h2>${both("Bakgrund", "Background")}</h2>
  ${both(story.sv, story.en, "div")}

  <h2>${both("Hitta hela boken", "Find the full book")}</h2>
  ${both(findBook.sv, findBook.en, "div")}

  <h2>${both("Recept", "Recipes")}</h2>
  <ul class="toc">${toc()}</ul>
  ${both("Historiska recept. I Sverige, som i de flesta länder, behöver du tillstånd för att destillera sprit.", "Historical recipes. In Sweden, as in most countries, you need a licence to distil spirits.", "p", ' class="warning"')}

  <h2>${both("Grundmetoden", "The basic method")}</h2>
  ${both(method.sv, method.en, "div")}

${recipes.map(recipeSection).join("\n\n")}

  <h2 id="ordlista">${both("Ordlista", "Glossary")}</h2>
  ${glossaryTable()}

  <h2 id="rattelser">${both("Rättelser", "Corrections")}</h2>
  ${both("Värden som är fel i andra versioner av texten. Rätt värde är läst från skanningen.", "Values that are wrong in other versions of the text. The right value is read from the scan.", "p")}
  ${correctionsTable()}

  <footer>
    ${both(
      'Källa: J. Fritsch, <i lang="fr">Nouveau traité de la fabrication des liqueurs</i>, Paris: G. Masson, 1891, s. 385–401. Source gallica.bnf.fr / BnF. Översättning: tonka.se, 2026.',
      'Source: J. Fritsch, <i lang="fr">Nouveau traité de la fabrication des liqueurs</i>, Paris: G. Masson, 1891, pp. 385–401. Source gallica.bnf.fr / BnF. Translation: tonka.se, 2026.',
      "p",
    )}
    <p><a href="/">tonka.se</a> · ${both(
      `<a href="${URLS.en}" hreflang="en" lang="en">In English</a>`,
      `<a href="${URLS.sv}" hreflang="sv" lang="sv">På svenska</a>`,
    )}</p>
  </footer>
</main>
</body>
</html>
`;
}

export const pages = { en: render("en"), sv: render("sv") };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await mkdir(new URL("../public/absinthe/sv/", import.meta.url), { recursive: true });
  await writeFile(new URL("../public/absinthe/index.html", import.meta.url), pages.en);
  await writeFile(new URL("../public/absinthe/sv/index.html", import.meta.url), pages.sv);
  console.log("wrote public/absinthe/index.html and public/absinthe/sv/index.html");
}
