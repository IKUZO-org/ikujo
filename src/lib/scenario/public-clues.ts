import type { Scenario } from "./schema";

/**
 * 이번 라운드에 여는 공용 단서.
 * - R3 원본 영상은 범인이 누구든 네 개 다 연다 (D-034). 과거는 판마다 같고, 하나만 열면 그게 곧 범인이다
 * - needs 가 있으면 그 인물이 모두 이 판에 있을 때만 (없는 인물 이야기를 꺼내지 않게)
 */
export function publicCluesFor(
  s: Scenario,
  round: number,
  present: Set<string>,
): Scenario["clues"] {
  return s.clues
    .filter((c) => c.round === round && c.visibility === "public")
    .filter((c) => (c.needs ?? []).every((x) => present.has(x)));
}
