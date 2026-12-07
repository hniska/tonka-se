import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const publicFile = (path) => new URL("../public" + path, import.meta.url);

// Width and height of a WebP file (lossy "VP8 ", lossless "VP8L" or extended "VP8X").
function webpSize(buf) {
  assert.equal(buf.toString("ascii", 0, 4), "RIFF");
  assert.equal(buf.toString("ascii", 8, 12), "WEBP");
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
  }
  if (chunk === "VP8X") return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  throw new Error("unknown WebP chunk " + chunk);
}

// Width and height of a JPEG file, from its first SOF marker.
function jpegSize(buf) {
  assert.equal(buf.readUInt16BE(0), 0xffd8, "not a JPEG");
  let i = 2;
  while (i < buf.length) {
    const marker = buf.readUInt16BE(i);
    const length = buf.readUInt16BE(i + 2);
    if (marker >= 0xffc0 && marker <= 0xffc3) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + length;
  }
  throw new Error("no SOF marker");
}

const images = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

test("the featured projects and the game have a screenshot", () => {
  for (const name of ["bostad", "skogskartan", "skoter", "eclipse-gambit"]) {
    assert.ok(images.some((tag) => attr(tag, "src") === `/img/${name}.webp`), `no <img> for ${name}`);
  }
});

test("each image on the homepage exists, is small, and has the correct width, height and alt", () => {
  assert.ok(images.length > 0);
  for (const tag of images) {
    const src = attr(tag, "src");
    assert.ok(src?.startsWith("/img/") && src.endsWith(".webp"), `${tag}: src must be /img/*.webp`);
    assert.ok(existsSync(publicFile(src)), `${src} does not exist`);
    // The page must stay fast: no screenshot over 100 KB.
    assert.ok(statSync(publicFile(src)).size < 100_000, `${src} is larger than 100 KB`);
    // width and height on the tag stop the page from moving while the image loads.
    const size = webpSize(readFileSync(publicFile(src)));
    assert.equal(Number(attr(tag, "width")), size.width, `${src}: width attribute`);
    assert.equal(Number(attr(tag, "height")), size.height, `${src}: height attribute`);
    // The card text tells what the project is, so the screenshot is decoration (alt="").
    assert.equal(attr(tag, "alt"), "", `${src}: alt must be present and empty`);
  }
});

test("the link preview tags point to a 1200 x 630 JPEG on tonka.se", () => {
  const meta = (key) => (html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)">`)) || [])[1];
  assert.equal(meta("og:type"), "website");
  assert.equal(meta("og:url"), "https://tonka.se/");
  assert.match(meta("og:title") || "", /tonka\.se/);
  assert.match(meta("og:title") || "", /Håkan Niska/);
  assert.ok(meta("og:description"), "og:description missing");
  assert.equal(meta("twitter:card"), "summary_large_image");
  const image = meta("og:image");
  assert.equal(image, "https://tonka.se/og.jpg");
  assert.equal(meta("og:image:width"), "1200");
  assert.equal(meta("og:image:height"), "630");
  assert.ok(meta("og:image:alt"), "og:image:alt missing");
  const buf = readFileSync(publicFile("/og.jpg"));
  assert.deepEqual(jpegSize(buf), { width: 1200, height: 630 });
  assert.ok(buf.length < 300_000, "og.jpg is larger than 300 KB");
});

test("each screenshot clip is 16:10, like the card image, and inside the browser window", async () => {
  const { SHOTS, VIEW, CARD } = await import("../scripts/make_images.mjs");
  for (const { name, clip } of SHOTS) {
    if (!clip) continue;
    // A different shape would be stretched when cwebp makes it 800 x 500.
    assert.equal(clip.width * CARD.height, clip.height * CARD.width, `${name}: clip is not 16:10`);
    assert.ok(clip.x >= 0 && clip.y >= 0, `${name}: clip starts outside the window`);
    assert.ok(clip.x + clip.width <= VIEW.width && clip.y + clip.height <= VIEW.height, `${name}: clip ends outside the window`);
  }
});

test("each code project row has a 4:3 thumbnail from its GitHub README", async () => {
  const { CODE_SHOTS, THUMB } = await import("../scripts/code_images.mjs");
  assert.equal(THUMB.width * 3, THUMB.height * 4, "THUMB is not 4:3");
  for (const { name, repo, crop } of CODE_SHOTS) {
    // A different shape would be stretched when cwebp makes it THUMB size.
    assert.equal(crop.width * THUMB.height, crop.height * THUMB.width, `${name}: crop is not 4:3`);
    const tag = images.find((t) => attr(t, "src") === `/img/code/${name}.webp`);
    assert.ok(tag, `no <img> for /img/code/${name}.webp`);
    assert.match(attr(tag, "class") || "", /\bthumb\b/, `${name}: img needs class="thumb"`);
    assert.ok(html.includes(`href="https://github.com/hniska/${repo}"`), `${name}: no link to ${repo}`);
  }
  assert.equal(CODE_SHOTS.length, 6);
});

test("the Dayblink thumbnail shows the month calendar, not the task list", async () => {
  const { CODE_SHOTS } = await import("../scripts/code_images.mjs");
  const { crop } = CODE_SHOTS.find((s) => s.name === "dayblink");
  // In docs/images/agenda.png the calendar is at y 75 to 515 and the tasks start at y 1060.
  assert.ok(crop.y <= 100, "crop starts below the top of the calendar");
  assert.ok(crop.y + crop.height <= 760, "crop goes down into the day list and tasks");
});
