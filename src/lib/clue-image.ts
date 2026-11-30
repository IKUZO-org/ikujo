// 단서 그림 경로 (#157, docs/art/clues.md §2 연결표). 단서 47장을 그림 25장으로 묶는다.
// 같은 그림을 여러 단서가 같이 쓰므로 그림에는 누구 것인지, 어디서 나왔는지가 없다. 그건 단서 글이 말한다.
// 단서 카드에는 5:4 가운데 자르기로 넣는다. 물건은 안전 상자 안이라 남는다 (ART.md §11).
// 못 불러와도 단서 글만으로 게임이 돌아가야 한다 (NFR-007, PRD §24).
// o-island-map 은 장소 이름과 걸리는 분을 그림에 얹었다 (#190, scripts/art/map-labels.py).
// r-original 에는 카메라 원본 표시(ART.md §12)를 그림에 얹었다 (#204, scripts/art/background.py camera).
// 단서 카드에서 이 둘과 o-mission-video 는 전체 보이기 (round.tsx CLUE_IMAGE_WHOLE)

/** 그림 ID → 그 그림을 쓰는 단서 ID */
export const CLUE_IMAGES = {
  "o-trophy": ["c-r1-01"],
  "o-towel": ["c-r1-04"],
  "o-footprint": ["c-r1-05"],
  "o-hdd-case": ["c-r1-06"],
  "o-pill-bottle": ["c-r1-07"],
  "o-perfume": ["c-r1-17"],
  "o-cup-powder": ["c-r2-07"],
  "o-handkerchief": ["c-r2-18", "c-r2-19"],
  "o-hair-tie": ["c-r2-04", "c-r2-13"],
  "o-bandage-thread": ["c-r2-20"],
  "o-sports-tape": ["c-r2-22"],
  "o-kneepad-velcro": ["c-r2-03", "c-r2-14", "c-r2-23"],
  "o-battery-cover": ["c-r2-16", "c-r2-25"],
  "o-shell-gravel": ["c-r2-15"],
  "o-island-map": ["c-r1-18"],
  // R1 공용 단서 두 장은 따로 그림 (#190). 단체 사진 속 사람은 흐려 인원, 머리 모양이 안 보이게 (BR-006)
  "o-mission-video": ["c-r1-02"],
  "o-group-photo": ["c-r1-14"],
  "r-photo": ["c-r1-16"],
  "r-phone": ["c-r1-03", "c-r1-09", "c-r1-11", "c-r1-13", "c-r1-15", "c-r2-01", "c-r2-02"],
  "r-radio": ["c-r1-08", "c-r2-21"],
  "r-computer": ["c-r1-10", "c-r2-09", "c-r2-24"],
  "r-satellite": ["c-r1-12"],
  "r-watch": ["c-r2-17"],
  "r-cctv": ["c-r2-08", "c-r2-10", "c-r2-11", "c-r2-12"],
  "r-original": ["c-r3-01", "c-r3-02", "c-r3-03", "c-r3-04"],
} as const;

/** 그림 없이 글로만 보여 주는 단서 (말로 나온 것) */
export const CLUES_WITHOUT_IMAGE = ["c-r2-05", "c-r2-06"] as const;

const byClue = new Map<string, string>(
  Object.entries(CLUE_IMAGES).flatMap(([image, clues]) => clues.map((c) => [c, image])),
);

/** 단서 ID → 그림 경로. 그림이 없는 단서나 모르는 ID는 null */
export function clueImage(clueId: string): string | null {
  const image = byClue.get(clueId);
  return image ? `/images/clue-${image}.webp` : null;
}
