// HTTP lesson 05 • Local practice server. No packages or account needed.
// Run: node server.mjs     Test: node server.mjs --check     Stop: Ctrl+C
// Restart to empty the library and make 42 the next ID again.
import { createServer } from "node:http";
import assert from "node:assert/strict";

const books = new Map();
let nextId = 42;
const clientOrigin = "http://localhost:5173";
const methods = "GET, POST, OPTIONS";

function send(res, status, data, extra = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    ...extra,
  });
  res.end(body);
}

const app = createServer(async (req, res) => {
  // CORS is a browser sharing rule. This demonstration has no login.
  res.setHeader("Vary", "Origin");
  const origin = req.headers.origin;
  if (origin === clientOrigin) {
    res.setHeader("Access-Control-Allow-Origin", clientOrigin);
    res.setHeader("Access-Control-Expose-Headers", "Location, ETag");
  }
  const path = req.url.split("?")[0];
  const item = /^\/books\/([1-9]\d*)$/.exec(path);
  const collection = path === "/books";
  if (!collection && !item) return send(res, 404, { error: "Unknown route" });

  // Preflight describes the methods and headers our browser demo may send.
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": methods,
      "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
      "Access-Control-Max-Age": "60",
      "Allow": collection ? "POST, OPTIONS" : "GET, OPTIONS",
    });
    return res.end();
  }

  if (collection && req.method === "POST") {
    const type = req.headers["content-type"]?.split(";")[0].trim().toLowerCase();
    if (type !== "application/json") return send(res, 415, { error: "Expected JSON" });
    const chunks = [];
    let size = 0;
    let input;
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 16384) return send(res, 413, { error: "Limit is 16 KiB" });
        chunks.push(chunk);
      }
      input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return send(res, 400, { error: "Invalid JSON" });
    }
    if (typeof input?.title !== "string" || !input.title.trim()) {
      return send(res, 400, { error: "A title is required" });
    }
    const book = { id: nextId++, title: input.title.trim() };
    books.set(book.id, book);
    return send(res, 201, book, { Location: "/books/" + book.id });
  }

  if (item && req.method === "GET") {
    const book = books.get(Number(item[1]));
    if (!book) return send(res, 404, { error: "Missing book" });
    const tag = '"book-' + book.id + '-v1"';
    const caching = { ETag: tag, "Cache-Control": "private, max-age=60" };
    // For the fixed tags in this example, a weak or strong match is enough.
    const tags = (req.headers["if-none-match"] || "").split(",").map(t => t.trim());
    if (tags.includes("*") || tags.includes(tag) || tags.includes("W/" + tag)) {
      res.writeHead(304, caching);
      return res.end();
    }
    return send(res, 200, book, caching);
  }

  return send(res, 405, { error: "Method not allowed" },
    { Allow: collection ? "POST, OPTIONS" : "GET, OPTIONS" });
});

const checking = process.argv.includes("--check");
app.listen(checking ? 0 : 3000, "127.0.0.1", async () => {
  if (!checking) {
    console.log("Books API listening at http://localhost:3000. Press Ctrl+C to stop.");
    return;
  }
  const root = "http://127.0.0.1:" + app.address().port;
  const read = headers => fetch(root + "/books/42", { headers });
  const create = (body, type = "application/json") => fetch(root + "/books", {
    method: "POST", headers: { Origin: clientOrigin, "Content-Type": type }, body,
  });
  try {
    assert.equal((await read()).status, 404);
    const options = await fetch(root + "/books", {
      method: "OPTIONS", headers: { Origin: clientOrigin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type" },
    });
    assert.equal(options.status, 204);
    assert.equal(options.headers.get("access-control-allow-origin"), clientOrigin);
    assert.equal(options.headers.get("access-control-allow-methods"), methods);
    assert.equal((await create("x", "text/plain")).status, 415);
    assert.equal((await create("{")).status, 400);
    assert.equal((await create("{}")).status, 400);
    assert.equal((await create("x".repeat(17000))).status, 413);
    const first = await create('{"title":"Dune"}');
    assert.equal(first.status, 201);
    assert.equal(first.headers.get("location"), "/books/42");
    assert.equal(first.headers.get("access-control-allow-origin"), clientOrigin);
    assert.deepEqual(await first.json(), { id: 42, title: "Dune" });
    const hit = await read();
    assert.equal(hit.status, 200);
    assert.equal(hit.headers.get("content-length"), "24");
    assert.equal(hit.headers.get("cache-control"), "private, max-age=60");
    const tag = hit.headers.get("etag");
    assert.equal(tag, '"book-42-v1"');
    const same = await read({ "If-None-Match": tag });
    assert.equal(same.status, 304);
    assert.equal(await same.text(), "");
    assert.equal((await read({ "If-None-Match": '"older"' })).status, 200);
    assert.equal((await read({ Origin: "http://localhost:4000" })).headers.get("access-control-allow-origin"), null);
    assert.equal((await create('{"title":"Dune"}')).headers.get("location"), "/books/43");
    assert.equal((await fetch(root + "/books/42", { method: "PUT" })).status, 405);
    console.log("Passed. 404, preflight, input checks, POST, GET, ETag, 304, CORS, retry, 405.");
  } finally {
    app.close();
  }
});

