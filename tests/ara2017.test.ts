import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { analyze, demo } from "../src/core.ts";
import { grafico } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";

test("demo shape", () => {
  const d = demo();
  assert.equal(d.agent, "ara2017"); assert.equal(d.summary.count, 5);
  for (const r of d.items) assert.ok(r.score >= 0 && r.score <= 100);
});
test("validation", () => {
  assert.throws(() => analyze([]));
  assert.throws(() => analyze([{"name": "x", "distance_m": -1, "elevator_wait_min": -1, "urgency_pct": -1, "sterile_priority_pct": -1}]));
  assert.throws(() => analyze([{ name: "x" }]));
});
test("grafico deterministic and matches asset", () => {
  assert.equal(grafico(), grafico());
  assert.equal(readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8"), grafico());
});
test("i18n same keys", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});const DEMO/s);
  assert.ok(m); const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.pt).sort());
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.es).sort());
  assert.ok(PAGE.includes("localStorage") && PAGE.includes('data-lang="pt"'));
});
test("readmes and assets", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("demo.gif"));
  }
  for (const f of ["logo.svg", "print.png", "demo.gif", "grafico.svg"])
    assert.ok(statSync(new URL("../assets/" + f, import.meta.url)).size > 100);
});
