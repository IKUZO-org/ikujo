import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #228: 라운드 전 안내 화면 그림 3장이 있고, 안내 화면이 라운드 번호로 그림을 고른다
describe("라운드 전 안내 화면 그림 (#228)", () => {
  it.each([1, 2, 3])("intro-r%i.webp 가 있다", (n) => {
    expect(existsSync(join("public", "images", `intro-r${n}.webp`))).toBe(true);
  });

  it("안내 화면이 라운드 번호로 그림을 쓴다", () => {
    const src = readFileSync(
      join("src", "app", "(game)", "room", "[code]", "round-intro.tsx"),
      "utf8",
    );
    expect(src).toContain("/images/intro-r${intro.n}.webp");
  });
});
