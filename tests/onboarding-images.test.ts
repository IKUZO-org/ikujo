import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #196: 온보딩 4장에 그래픽이 있고, 쓰는 그림 파일이 모두 있다 (새로 뽑지 않고 게임 그림을 다시 씀)
describe("온보딩 그림 (#196)", () => {
  const src = readFileSync(join("src", "components", "settings.tsx"), "utf8");

  it("빈 그래픽 자리 대신 장마다 그래픽을 넣는다", () => {
    expect(src).toContain("{page.graphic}");
    expect(src).not.toContain('<div className="flex-1" />');
  });

  it.each(["assigning.webp", "char-writer.webp", "clue-r-phone.webp"])("%s 파일이 있다", (f) => {
    expect(existsSync(join("public", "images", f))).toBe(true);
  });
});
