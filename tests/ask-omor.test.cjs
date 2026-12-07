const { test } = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/ask.js");
const fs = require("node:fs");

async function request({ method = "POST", headers = {}, body = { question: "My role on BusBD?", candidates: ["busbd-intelligence"] } } = {}) {
    const result = { headers: {} };
    const res = {
        setHeader(k, v) { result.headers[k] = v; },
        status(n) { result.status = n; return this; },
        end() {},
        json(data) { result.body = data; }
    };
    await handler({ method, body, headers: { "content-type": "application/json", ...headers } }, res);
    return result;
}

test("API validates request, exposes no key, and gracefully falls back", async () => {
    delete process.env.ASK_OMOR_GROQ_KEY;
    assert.equal((await request({ method: "GET" })).status, 405);
    assert.equal((await request({ headers: { "content-type": "text/plain" } })).status, 415);
    assert.equal((await request({ headers: { "content-length": "3001" } })).status, 413);
    assert.equal((await request({ headers: { "sec-fetch-site": "cross-site" } })).status, 403);
    assert.equal((await request({ body: { question: "test", candidates: ["constructor"] } })).status, 400);
    assert.equal((await request({ body: { question: "a".repeat(241), candidates: ["busbd-intelligence"] } })).status, 400);
    assert.equal((await request()).status, 204);
});

test("AI routing emits only an allowed record and mode, including under provider errors", async t => {
    const original = fetch;
    process.env.ASK_OMOR_GROQ_KEY = "mock-only";
    t.after(() => { global.fetch = original; delete process.env.ASK_OMOR_GROQ_KEY; });
    const output = text => new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(text) } }] }));
    global.fetch = async (url, init) => {
        assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
        assert.equal(init.headers.Authorization, "Bearer mock-only");
        assert.equal(JSON.parse(init.body).max_completion_tokens, 70);
        return output({ id: "busbd-intelligence", mode: "role", text: "not accepted as evidence", url: "https://example.org" });
    };
    const result = await request();
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { id: "busbd-intelligence", mode: "role" });
    global.fetch = async () => output({ id: "jersey-see", mode: "role" });
    assert.equal((await request()).status, 204);
    global.fetch = async () => output({ id: "busbd-intelligence", mode: "raw" });
    assert.equal((await request()).status, 204);
    global.fetch = async () => new Response("", { status: 429 });
    assert.equal((await request()).status, 204);
});

test("existing legacy Vercel route maps the API before the homepage fallback", () => {
    const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
    assert.deepEqual(config.routes[0], { src: "/api/ask/?", dest: "/api/ask.js" });
    assert.ok(config.builds.some(entry => entry.src === "api/ask.js" && entry.use === "@vercel/node"));
});
