import type { Scenario } from "./schema";

/**
 * 이번 라운드에 여는 공용 단서.
 * - R3 반전 단서는 범인 후보마다 하나씩 있어서 이번 판 범인을 가리키는 것만 (BR-009)
 * - needs 가 있으면 그 인물이 모두 이 판에 있을 때만 (없는 인물 이야기를 꺼내지 않게)
 */
export function publicCluesFor(
  s: Scenario,
  round: number,
  culprit: string | null,
  present: Set<string>,
): Scenario["clues"] {
  return s.clues
    .filter((c) => c.round === round && c.visibility === "public")
    .filter((c) => round !== 3 || (culprit !== null && (c.pointsTo ?? []).includes(culprit)))
    .filter((c) => (c.needs ?? []).every((x) => present.has(x)));
}
