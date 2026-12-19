import assert from "node:assert/strict";
import test from "node:test";
import { handleAdwiceRequest } from "../server/adwice-request.ts";
import { startServer } from "./next-server.mjs";

test("acknowledges empty successful INR registration responses", async (t) => {
  const url = "https://in.example.com/api/adbud/register";
  const upstream = t.mock.method(globalThis, "fetch");
  const submit = () => handleAdwiceRequest(
    new Request("http://localhost/api/adwice/request", {
      method: "POST",
      body: JSON.stringify({
        name: "Ada",
        email: "ada@example.com",
        url: "https://example.com",
        plan: "plan_01",
        currency: "INR",
      }),
    }),
    { ADWICE_INR_API_URL: url },
  );

  for (const status of [201, 204]) {
    upstream.mock.mockImplementation(async () => new Response(null, { status }));
    const response = await submit();
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, "success");
  }

  upstream.mock.mockImplementation(async () =>
    Response.json({ status: "error", message: "Temporary error" }, { status: 500 }),
  );
  const failed = await submit();
  assert.equal(failed.status, 502);
  const failure = await failed.json();
  assert.equal(failure.status, "error");
  assert.match(failure.message, /couldn't confirm your registration/);
  assert.deepEqual(upstream.mock.calls.map(({ arguments: [target] }) => target), [url, url, url]);
});

async function post(server, body) {
  return fetch(`${server.baseUrl}/api/adwice/request`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("validates lead fields before contacting the API", async (t) => {
  const server = await startServer();
  t.after(server.close);
  const response = await post(server, {
    name: "",
    email: "bad",
    url: "nope",
    plan: "plan_01",
    currency: "INR",
  });
  assert.equal(response.status, 422);
  assert.deepEqual(Object.keys((await response.json()).data).sort(), [
    "email",
    "name",
    "url",
  ]);
});

test("rejects unsupported currencies", async (t) => {
  const server = await startServer();
  t.after(server.close);
  const response = await post(server, {
    name: "Ada",
    email: "ada@example.com",
    url: "https://example.com",
    plan: "plan_01",
    currency: "GBP",
  });
  assert.equal(response.status, 422);
  assert.deepEqual((await response.json()).data.currency, [
    "Select a valid currency.",
  ]);
});
