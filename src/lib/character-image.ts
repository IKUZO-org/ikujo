// 인물 그림 경로 (ART.md §9, §11, #156). 파일 이름은 시나리오 인물 ID를 쓴다.
// 큰 그림은 인물 카드(S-08), 썸네일(정사각, 머리와 어깨)은 투표 칸(S-11)용.
// 범인이 누구든 같은 그림이다 (ART.md §6: 범인 전용 그림 없음).
const KNOWN = new Set(["fav", "villain", "athlete", "writer", "influencer", "medic"]);

export function characterImage(id: string, size: "full" | "thumb" = "full"): string | null {
  if (!KNOWN.has(id)) return null;
  return size === "thumb" ? `/images/char-${id}-thumb.webp` : `/images/char-${id}.webp`;
}
