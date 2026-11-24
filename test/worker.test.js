import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

function fakeEnv() {
  const calls = [];
  return {
    calls,
    ASSETS: {
      async fetch(request) {
        calls.push(request.url);
        return new Response("asset", { status: 200 });
      },
    },
  };
}

test("www.tonka.se redirects to tonka.se and keeps path and query", async () => {
  const env = fakeEnv();
  const res = await worker.fetch(new Request("https://www.tonka.se/foo/bar?x=1&y=2"), env);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://tonka.se/foo/bar?x=1&y=2");
  assert.equal(env.calls.length, 0);
});

test("www.tonka.se root redirects to https://tonka.se/", async () => {
  const res = await worker.fetch(new Request("http://www.tonka.se/"), fakeEnv());
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://tonka.se/");
});

test("tonka.se is served from the static assets", async () => {
  const env = fakeEnv();
  const res = await worker.fetch(new Request("https://tonka.se/"), env);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "asset");
  assert.deepEqual(env.calls, ["https://tonka.se/"]);
});
