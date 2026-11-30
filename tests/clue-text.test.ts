import { describe, expect, it } from "vitest";
import { groupLines, splitClue } from "@/lib/clue-text";

describe("splitClue (#182)", () => {
  it("첫 줄 [제목] 과 본문, 시간 줄을 나눈다", () => {
    expect(
      splitClue(
        "[발견]\n22:10 비상 전원이 들어옴\n22:02~22:09 플래시 사진\n아무도 증명하지 못했다",
      ),
    ).toEqual({
      title: "발견",
      lines: [
        { time: "22:10", text: "비상 전원이 들어옴" },
        { time: "22:02~22:09", text: "플래시 사진" },
        { time: null, text: "아무도 증명하지 못했다" },
      ],
    });
  });

  it("제목 줄 뒤에 붙은 글은 본문 첫 줄 (쉼표 뒤 시간 포함)", () => {
    expect(splitClue("[제나 폰] 22:01~22:09, 송출은 안 됨\n장소: 덤불").lines).toEqual([
      { time: "22:01~22:09", text: "송출은 안 됨" },
      { time: null, text: "장소: 덤불" },
    ]);
  });

  it("제목이 없으면 title 은 null, 줄 가운데 시간은 시간 줄이 아니다", () => {
    expect(splitClue("PD 폰 최근 통화 22:00")).toEqual({
      title: null,
      lines: [{ time: null, text: "PD 폰 최근 통화 22:00" }],
    });
  });
});

describe("groupLines (#182)", () => {
  it("본문, 시간, 본문이 섞이면 세 묶음", () => {
    const a = { time: null, text: "a" };
    const t1 = { time: "21:00", text: "b" };
    const t2 = { time: "21:40", text: "c" };
    const d = { time: null, text: "d" };
    expect(groupLines([a, t1, t2, d])).toEqual([[a], [t1, t2], [d]]);
  });
});
