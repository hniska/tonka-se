// Open public/index.html in headless Chrome at phone widths.
// Fail if the page is wider than the screen (horizontal scroll).
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { withChrome } from "./chrome.mjs";

const PAGES = ["../public/index.html", "../public/absinthe/index.html", "../public/absinthe/sv/index.html", "../public/eclipse-gambit/index.html"].map((p) => new URL(p, import.meta.url).href);
const WIDTHS = [320, 360, 390];

let failed = 0;
await withChrome(async (send) => {
  for (const PAGE of PAGES) for (const width of WIDTHS) {
    const name = PAGE.split("/public/")[1];
    await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: true });
    await send("Page.navigate", { url: PAGE });
    await new Promise((r) => setTimeout(r, 500));
    const { result } = await send("Runtime.evaluate", {
      expression: "JSON.stringify({ scroll: document.documentElement.scrollWidth })",
      returnByValue: true,
    });
    const { scroll } = JSON.parse(result.result.value);
    // On a phone the browser makes the layout viewport wider to fit the content, so compare with the screen width.
    const view = width;
    const good = scroll <= view;
    if (!good) failed++;
    if (process.env.SCREENSHOT_DIR) {
      // Optional: save what the phone screen shows, to look at the page.
      const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
      await writeFile(join(process.env.SCREENSHOT_DIR, `phone-${name.replace(/\W+/g, "-")}-${width}.png`), Buffer.from(shot.result.data, "base64"));
    }
    console.log(`${good ? "ok  " : "FAIL"} ${name} width ${width}: page ${scroll}px, screen ${view}px`);
  }
}, ["--disable-gpu"]);
process.exit(failed ? 1 : 0);
