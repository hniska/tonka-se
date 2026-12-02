// Open public/index.html in headless Chrome at phone widths.
// Fail if the page is wider than the screen (horizontal scroll).
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PAGES = ["../public/index.html", "../public/absinthe/index.html", "../public/absinthe/sv/index.html", "../public/eclipse-gambit/index.html"].map((p) => new URL(p, import.meta.url).href);
const WIDTHS = [320, 360, 390];

const profile = await mkdtemp(join(tmpdir(), "tonka-layout-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank",
], { stdio: "ignore" });

async function devtoolsPort() {
  for (let i = 0; i < 100; i++) {
    try {
      return (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0];
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("Chrome did not start");
}

let failed = 0;
try {
  const port = await devtoolsPort();
  const [target] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((t) => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg);
  });
  const send = (method, params = {}) => new Promise((resolve) => {
    pending.set(++id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });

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
  ws.close();
} finally {
  chrome.kill();
  await new Promise((r) => setTimeout(r, 300));
  await rm(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
