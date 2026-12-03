// Make the images on the homepage:
// - public/img/<name>.webp: a screenshot of each featured project, for its card
// - public/og.jpg: the preview image that chat apps and social sites show for a link to tonka.se
// Run it again when a project looks different: npm run make-images
// It needs Google Chrome (see chrome.mjs) and cwebp (brew install webp).
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { withChrome } from "./chrome.mjs";

const PUBLIC = new URL("../public/", import.meta.url);
export const VIEW = { width: 1280, height: 1000 };
// Card images are 16:10. 800 px wide is sharp in a full-width card on a phone.
export const CARD = { width: 800, height: 500 };
// Chrome renders at 2x, so a small clip is still sharp when cwebp makes it 800 x 500.
const SCALE = 2;

// wait: milliseconds after the page has loaded, so that map tiles and data can arrive.
// ready: optional JavaScript condition; the script waits (max 60 s) until it is true, then waits "wait" ms.
// clip: optional part of the page (CSS px in a 1280 x 1000 window) that the card shows, 16:10.
//   On a desktop the card is only about 230 px wide, so a full page is too small to read. A clip shows one detail.
//   Without clip, the card shows the top 1280 x 800 of the page.
export const SHOTS = [
  // The address is the first example on the page itself.
  { name: "bostad", url: "https://bostad.tonka.se/#adress=" + encodeURIComponent("Nygatan 50, Skellefteå"), ready: "!document.querySelector('#pbar') && !!document.querySelector('#report h2')", wait: 3000,
    clip: { x: 8, y: 372, width: 640, height: 400 } },
  { name: "skogskartan", url: "https://skogskartan.tonka.se/", wait: 6000, clip: { x: 536, y: 152, width: 640, height: 400 } },
  { name: "skoter", url: "https://skoter.tonka.se/", wait: 4000, clip: { x: 312, y: 440, width: 640, height: 400 } },
  // autostart=demo: the AI plays both sides, so the 3D board shows and the menu does not.
  { name: "eclipse-gambit", url: "https://tonka.se/eclipse-gambit/?autostart=demo", wait: 5000 },
];

// Run only as a script, so that the tests can import SHOTS.
if (import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

async function main(only) {
const tmp = await mkdtemp(join(tmpdir(), "tonka-images-"));
try {
  // SwiftShader gives WebGL without a GPU, for the Eclipse Gambit screenshot.
  await withChrome(async (send) => {
    for (const shot of SHOTS.filter((s) => !only.length || only.includes(s.name))) {
      const png = join(tmp, `${shot.name}.png`);
      await capture(send, shot.url, VIEW, shot.wait, png, "png", shot.ready, shot.clip || { x: 0, y: 0, width: 1280, height: 800 });
      const out = new URL(`img/${shot.name}.webp`, PUBLIC).pathname;
      execFileSync("cwebp", ["-quiet", "-q", "78", "-resize", String(CARD.width), String(CARD.height), png, "-o", out]);
      console.log(`wrote public/img/${shot.name}.webp`);
    }

    // The share image is an HTML page (og.html) with the screenshots in it.
    // Arguments select images: "npm run make-images -- skoter og" makes only those two.
    if (only.length && !only.includes("og")) return;
    const og = new URL("og.html", import.meta.url).pathname;
    const jpg = join(tmp, "og.jpg");
    await capture(send, `file://${og}`, { width: 1200, height: 630 }, 500, jpg, "jpeg", null, null, 1);
    await writeFile(new URL("og.jpg", PUBLIC), await readFile(jpg));
    console.log("wrote public/og.jpg");
  }, ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]);
} finally {
  await rm(tmp, { recursive: true, force: true });
}
}

async function capture(send, url, size, wait, file, format = "png", ready = null, clip = null, scale = SCALE) {
  await send("Emulation.setDeviceMetricsOverride", { ...size, deviceScaleFactor: scale, mobile: false });
  await send("Page.navigate", { url });
  for (let i = 0; i < 300; i++) {
    const { result } = await send("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
    if (result?.result?.value === "complete") break;
    await new Promise((r) => setTimeout(r, 100));
  }
  if (ready) {
    let ok = false;
    for (let i = 0; i < 600 && !ok; i++) {
      const { result } = await send("Runtime.evaluate", { expression: ready, returnByValue: true });
      ok = result?.result?.value === true;
      if (!ok) await new Promise((r) => setTimeout(r, 100));
    }
    if (!ok) throw new Error(`${url}: the page was not ready after 60 s (${ready})`);
  }
  await new Promise((r) => setTimeout(r, wait));
  const params = format === "jpeg" ? { format, quality: 85 } : { format };
  if (clip) params.clip = { ...clip, scale: 1 };
  const shot = await send("Page.captureScreenshot", params);
  await writeFile(file, Buffer.from(shot.result.data, "base64"));
}
