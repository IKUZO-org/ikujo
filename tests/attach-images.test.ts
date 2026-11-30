import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// #194: 만들어 둔 그림이 화면에 연결됐는지 (단서 카드, 투표 칸, 정확히 추리한 사람)
describe("그림 붙이기 (#194)", () => {
  const room = join("src", "app", "(game)", "room", "[code]");
  const read = (f: string) => readFileSync(join(room, f), "utf8");

  it("단서 카드가 단서 ID로 그림을 찾는다", () => {
    const src = read("round.tsx");
    expect(src).toContain("clueImage(id)");
    expect(src).toContain("<ClueCard key={c.id} id={c.id}");
  });

  it("투표 칸이 빈 자리 대신 인물 썸네일을 쓴다", () => {
    const src = read("vote.tsx");
    expect(src).toContain('characterImage(character.get(id)?.id ?? "", "thumb")');
    expect(src).not.toContain("인물 그래픽 자리");
  });

  it("정확히 추리한 사람 카드에 인물 썸네일이 있다", () => {
    expect(read("reveal.tsx")).toContain('characterImage(characterIdOf(w, chars), "thumb")');
  });
});
