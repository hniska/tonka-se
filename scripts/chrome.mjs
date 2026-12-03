// Start headless Chrome and control it with the DevTools protocol.
// Used by check_layout.mjs and make_images.mjs.
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Calls fn(send) with a function that sends one DevTools command and returns the reply.
// Chrome stops when fn returns or throws.
export async function withChrome(fn, extraArgs = []) {
  const profile = await mkdtemp(join(tmpdir(), "tonka-chrome-"));
  const chrome = spawn(CHROME, [
    "--headless=new", "--no-first-run", "--hide-scrollbars",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, ...extraArgs, "about:blank",
  ], { stdio: "ignore" });
  try {
    const port = await devtoolsPort(profile);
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
    try {
      return await fn(send);
    } finally {
      ws.close();
    }
  } finally {
    chrome.kill();
    await new Promise((r) => setTimeout(r, 300));
    await rm(profile, { recursive: true, force: true });
  }
}

async function devtoolsPort(profile) {
  for (let i = 0; i < 100; i++) {
    try {
      return (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0];
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("Chrome did not start");
}
