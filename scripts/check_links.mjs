// Check that each https:// address in public/index.html answers.
// Links (href) must give 2xx or 3xx. MCP endpoints (<code>) get an MCP "initialize" request.
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
// Links to pages on this site ("/absinthe/") are checked on https://tonka.se.
const links = [...new Set([...html.matchAll(/href="(https:\/\/[^"]+|\/[^"]+)"/g)].map((m) => new URL(m[1], "https://tonka.se").href))]
  .filter((u) => !u.endsWith("/favicon.svg"));
const mcp = [...new Set([...html.matchAll(/<code>(https:\/\/[^<]+\/mcp)<\/code>/g)].map((m) => m[1]))];

const initialize = JSON.stringify({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "tonka-se-check", version: "1" } },
});

let failed = 0;
async function check(label, url, init, ok) {
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000), ...init });
    const body = await res.text();
    const good = ok(res, body);
    if (!good) failed++;
    console.log(`${good ? "ok  " : "FAIL"} ${res.status} ${label} ${url}`);
  } catch (err) {
    failed++;
    console.log(`FAIL ---  ${label} ${url} (${err.message})`);
  }
}

for (const url of links) {
  await check("link", url, {}, (res) => res.status >= 200 && res.status < 400);
}
for (const url of mcp) {
  await check("mcp ", url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: initialize,
  }, (res, body) => res.ok && body.includes('"protocolVersion"'));
}

if (links.length + mcp.length === 0) {
  console.log("FAIL no addresses found in public/index.html");
  failed++;
}
process.exit(failed ? 1 : 0);
