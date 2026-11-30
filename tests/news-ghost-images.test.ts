import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #158: 긴급 속보, 유령 모드 화면이 쓰는 그림 파일이 있고, 코드가 그 경로를 쓴다
describe("속보, 유령 그림 (#158)", () => {
  const room = join("src", "app", "(game)", "room", "[code]");
  const cases = [
    { file: "news-r2.webp", code: join(room, "ghost-covers.tsx") },
    { file: "ghost-r2.webp", code: join(room, "ghost.tsx") },
  ];

  it.each(cases)("$file 이 있고 화면 코드가 쓴다", ({ file, code }) => {
    expect(existsSync(join("public", "images", file))).toBe(true);
    expect(readFileSync(code, "utf8")).toContain(`/images/${file}`);
  });
});
