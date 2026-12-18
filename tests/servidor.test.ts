import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and post", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + srv.address().port;
  try {
    const h = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(h, { ok: true, agente: "ara2017", porta: 20170 });
    const d = await (await fetch(base + "/api/demo")).json();
    assert.equal(d.agent, "ara2017");
    const p = await fetch(base + "/api/board", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ name: "x", "distance_m": 1, "elevator_wait_min": 1, "urgency_pct": 1, "sterile_priority_pct": 1 }] }) });
    assert.equal(p.status, 200);
    const home = await (await fetch(base + "/")).text();
    assert.ok(home.includes("ARA 2017"));
  } finally { srv.close(); }
});
