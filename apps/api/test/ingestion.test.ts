import assert from "node:assert/strict";
import test from "node:test";
import { ingestionSources, validateSource } from "../src/ingestion.js";

test("initial sources are explicitly marked as planned", () => {
  assert.equal(ingestionSources.every((source) => source.status === "planejado"), true);
});

test("source validation rejects incomplete source definitions", () => {
  assert.deepEqual(validateSource({ id: "", name: "", status: "planejado" }), [
    "id é obrigatório",
    "name é obrigatório"
  ]);
});
