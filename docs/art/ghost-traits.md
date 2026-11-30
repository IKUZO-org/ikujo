# 해설 "유령이 본 장면" 그림 4장

> 담당: 상경. 이슈 #204. 상태 **제안**
> 근거: [prd.md](../prd.md) §28.6, FR-071, BR-006 / [spec.md](../spec.md) S-12 카드 5 / [ART.md](../../ART.md) §5, §6, §11 / [news-ghost.md](news-ghost.md) (`ghost-r2` 와 같은 톤)

## 1. 무엇을
해설 카드 5 "유령이 본 장면"에 그 판의 범인 특징 그림 하나를 띄운다. 특징은 판마다 4가지 중 하나 (`live-death.json` traits).

| 그림 ID | 특징 | 장면 |
| --- | --- | --- |
| `trait-citrus` | 시트러스 향수 냄새 | 정전 복도에 향이 흐릿한 빛의 띠로 감돌며 지나간 자리. 향수병은 그리지 않음 |
| `trait-black-cap` | 검은 볼캡 실루엣 | 복도 끝을 지나가는 흐린 뒷모습 실루엣, 머리에 검은 볼캡의 챙 윤곽만 또렷 |
| `trait-limp` | 오른쪽 다리를 살짝 저는 걸음 | 비상등 아래 바닥에 비친 걷는 다리 그림자, 오른쪽 다리가 끌림 |
| `trait-radio` | 무전기 지직거리는 소리 | 어둠 속 허리 높이에서 깜빡이는 무전기 작은 불빛과 지직거리는 소리를 나타내는 흐린 줄무늬 |

## 2. 지킬 것
- **범인 공개 뒤에만 나온다** (해설). 그래도 특징이 여러 사람에게 걸쳐 있으니(BR-006), 그림에 누구인지 알 수 있는 것(얼굴, 옷, 체형, 다른 소품)을 넣지 않는다. 그 특징 하나만
- 유령 모드 그림(`ghost-r2`)과 같은 톤: 초점이 풀린 흐릿한 기억, 청록 위주, 레드는 비상등 하나. 6색
- 사람은 흐린 실루엣이나 그림자까지만. 피, 쓰러진 사람, 무기 없음
- 글자 없음. 1024×1536, 안전 상자 가로 10~90%, 세로 25~75%

## 3. 프롬프트
`ghost-r2` 그림을 같이 올리고 맨 앞에 붙인다:
```text
Use the attached image only as a style reference: match its palette, blur, grain, light and dreamy mood exactly, but draw the scene described below.
```

### 공통 (장면 뒤에 붙임)
```text
Style: mid-century graphic noir illustration, 1950s-60s modernist poster design with film-noir mood, seen as if through fading, unfocused eyes: the whole scene softly blurred and dreamlike, like a half-remembered moment during a power outage. Palette of only six colors: ink black #121212 and ivory #F2EBDC as bases, petrol teal #285E60 as the dominant mood color, a tiny touch of burgundy #65282D in the deepest shadows, a tiny touch of amber #B99053 where light catches an edge, vermilion #BF3026 only for one small emergency light, about 1% of the image. Subtle screen-print grain; deep black areas stay clean. Quiet, eerie, melancholic.
Frame: vertical portrait image, 1024x1536 pixels (2:3). The main subject sits inside a centered box from 10% to 90% of the width and from 25% to 75% of the height, never touching its edges. Calm, dark space at the top and bottom. Outer edges fade to pure #0B0B0B.
Avoid: text, letters, numbers, captions, logos, watermark, signature, real brands, photorealism, 3D render, glossy CGI, anime, cartoon outlines, faces, recognizable people, clothing details, body shape details, any accessory other than the one stated, gore, blood, bodies on the floor, weapons, extra colors outside the palette, vermilion anywhere except the one emergency light, busy background, clutter.
```

### 장면
| ID | [장면] |
| --- | --- |
| `trait-citrus` | A dark hallway during a power outage. No person is visible: only a soft, glowing ribbon of scent drifting through the air along the hallway, drawn as a few thin, curling bands of pale amber and ivory light, like the trace someone left as they passed. One small vermilion emergency light at the far end. No bottles, no flowers, no fruit, no objects. |
| `trait-black-cap` | A dark hallway during a power outage. Far down the hallway, a single blurred human figure seen from behind, walking away, almost dissolved into the darkness; the only sharp, clear shape is the outline of a black baseball cap with its brim on the figure's head, caught by the faint light. No face, no clothing details, no other accessories. One small vermilion emergency light above. |
| `trait-limp` | The floor of a dark hallway during a power outage, lit low by one small vermilion emergency light. On the floor and the lower wall, the long blurred shadow of a pair of legs walking away; the right leg's shadow drags slightly behind, stiff, as if limping. Only the shadows of the legs, no full body, no shoes in detail. |
| `trait-radio` | Darkness of a hallway during a power outage. At waist height, the soft blurred silhouette of a handheld two-way radio clipped to a belt, its small indicator light blinking, with a few faint horizontal streaks of static noise glowing around it in pale ivory, like a crackling sound made visible. Only the radio and the static, no person shape beyond a vague dark mass. One small vermilion emergency light far behind. |

## 4. 생성 기록
| 날짜 | 그림 | 도구 | 결과 |
| --- | --- | --- | --- |
| 2026-11-30 | 4장 모두 | ChatGPT 이미지 생성, `ghost-r2` 를 화풍 참고로 | 채택. 원본 [ghost-traits/](ghost-traits/). 안전 상자 안이라 줄이지 않음, 가장자리만 처리. 다리 그림은 저는 걸음이 그림만으로 약하게 읽혀 카드 글이 보충. 무전기는 레드가 비상등과 무전기 불빛 두 곳(둘 다 작음) |

화면: 해설 카드 5 의 그래픽 영역에 전체 보이기(`GameImage`). 해설 데이터의 특징 글로 그림을 찾는다 (`src/lib/trait-image.ts`)
