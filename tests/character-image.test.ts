import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import scenario from "../scenarios/live-death.json";
import { characterImage } from "../src/lib/character-image";

describe("characterImage (#156)", () => {
  it("시나리오의 모든 인물에 큰 그림과 썸네일 파일이 있다", () => {
    for (const c of scenario.characters) {
      for (const size of ["full", "thumb"] as const) {
        const src = characterImage(c.id, size);
        expect(src, `${c.id} ${size}`).not.toBeNull();
        expect(existsSync(join("public", src!)), src!).toBe(true);
      }
    }
  });

  it("모르는 ID는 null (그림 없이 화면이 돌아간다)", () => {
    expect(characterImage("nobody")).toBeNull();
  });
});
