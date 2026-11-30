import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #159: 라운드 배경(R1 늘, R2, R3 는 영상 대신)과 배정 대기 그림 파일이 있고, 화면 코드가 그 경로를 쓴다
describe("라운드 배경, 배정 대기 그림 (#159)", () => {
  const room = join("src", "app", "(game)", "room", "[code]");
  const cases = [
    { file: "bg-r1.webp", code: join(room, "round.tsx") },
    { file: "bg-r2.webp", code: join(room, "round.tsx") },
    { file: "bg-r3.webp", code: join(room, "round.tsx") },
    { file: "assigning.webp", code: join(room, "room-view.tsx") },
  ];

  it.each(cases)("$file 이 있고 화면 코드가 쓴다", ({ file, code }) => {
    expect(existsSync(join("public", "images", file))).toBe(true);
    expect(readFileSync(code, "utf8")).toContain(`/images/${file}`);
  });

  it("영상을 틀지 않을 때 GameVideo 가 대신 보여 줄 것(fallback)을 돌려준다", () => {
    const src = readFileSync(join("src", "components", "GameVideo.tsx"), "utf8");
    expect(src).toContain('if (status === "skipped" || status === "failed") return fallback;');
  });
});
