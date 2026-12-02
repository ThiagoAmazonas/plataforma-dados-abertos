import { describe, expect, it } from "vitest";
import { labels } from "./App";

describe("catalog area labels", () => {
  it("covers the initial domains", () => {
    expect(labels.eleicoes).toBe("Eleições");
    expect(labels.educacao).toBe("Educação");
    expect(labels["meio-ambiente"]).toBe("Meio ambiente");
  });
});
