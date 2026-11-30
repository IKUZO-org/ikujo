// 해설 "유령이 본 장면" 그림 (#204, docs/art/ghost-traits.md). 해설 데이터에는 특징 글만 있어 글로 찾는다.
// 시나리오 파일 전체(범인, 비밀)를 브라우저에 싣지 않으려고 글과 그림만 여기 둔다. 글이 바뀌면 tests/trait-image.test.ts 가 잡는다
export const TRAIT_IMAGES: Record<string, string> = {
  "시트러스 향수 냄새": "/images/trait-citrus.webp",
  "검은 볼캡 실루엣": "/images/trait-black-cap.webp",
  "오른쪽 다리를 살짝 저는 걸음": "/images/trait-limp.webp",
  "무전기 지직거리는 소리": "/images/trait-radio.webp",
};

/** 특징 글 → 그림 경로. 모르는 글은 null (그림 없이 글로만) */
export function traitImage(text: string): string | null {
  return TRAIT_IMAGES[text.trim()] ?? null;
}
