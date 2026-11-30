import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import scenario from "../scenarios/live-death.json";
import { traitImage } from "../src/lib/trait-image";

describe("traitImage (#204)", () => {
  it("시나리오의 모든 특징 글에 그림 파일이 있다", () => {
    for (const t of scenario.traits) {
      const src = traitImage(t.text);
      expect(src, t.id).not.toBeNull();
      expect(existsSync(join("public", src!)), src!).toBe(true);
    }
  });

  it("모르는 글은 null", () => {
    expect(traitImage("없는 특징")).toBeNull();
  });
});
