import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

test("PostgreSQL schema includes all initial entities", async () => {
  const sql = await readFile(new URL("../../../infra/postgres/init.sql", import.meta.url), "utf8");
  for (const entity of ["geography", "source", "dataset", "observation"]) {
    assert.match(sql, new RegExp(`CREATE TABLE IF NOT EXISTS ${entity}`, "i"));
  }
});

test("planned datasets cover the three initial areas", async () => {
  const sql = await readFile(new URL("../../../infra/postgres/init.sql", import.meta.url), "utf8");
  assert.match(sql, /eleicoes/);
  assert.match(sql, /educacao/);
  assert.match(sql, /meio-ambiente/);
});
