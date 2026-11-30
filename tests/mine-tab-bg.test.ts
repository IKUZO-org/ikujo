import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #195: "내 단서" 탭에도 라운드 배경 그림을 깐다 (영상은 공용 탭에서만)
describe("내 단서 탭 배경 (#195)", () => {
  it("내 단서 탭의 그래픽이 비어 있지 않고 배경 그림을 쓴다", () => {
    const src = readFileSync(join("src", "app", "(game)", "room", "[code]", "round.tsx"), "utf8");
    expect(src).toContain('const graphic = tab === "mine" ? bgImage : publicGraphic;');
  });
});
