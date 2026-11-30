# 긴급 속보, 유령 모드 그림

> 담당: 상경. 이슈 #158 (플레이테스트 3, 9번, 10번). 상태 **제안**
> 근거: [prd.md](../prd.md) FR-050, FR-080, FR-081, AC-050, BR-006, BR-008, D-029 / [spec.md](../spec.md) S-10, S-14 / [ART.md](../../ART.md) §5, §6, §11, §12 / [clues.md](clues.md) (같은 안전 상자와 처리)

## 1. 무엇을
| 그림 ID | 화면 | 누가 보나 | 색 | 장면 |
| --- | --- | --- | --- | --- |
| `news-r2` | 긴급 속보 덮는 화면 (R2 시작) | 희생자 말고 모두 | 3색 (방송 화면) | 밤의 숙소 거실, 빈 소파에 차가운 빛 한 줄기. 사람 없음 |
| `ghost-r2` | 유령 모드 (R2~R3, 눌러서 보기 뒤) | 희생자만 | 6색 (게임 속 세계) | 정전 때의 어두운 복도가 초점이 풀린 듯 흐릿하고, 벽에 스친 그림자가 희미하게 |

- 파일: `public/images/news-r2.webp`, `public/images/ghost-r2.webp`. 뽑을 때 세로 1024×1536
- 처리는 [scripts/art/](../../scripts/art/README.md) `measure.py` (가장자리를 `#0B0B0B` 로 녹이고 안전 상자에 맞춤)

## 2. 지킬 것
- **누구인지 그리지 않는다.** 희생자는 판마다 바뀐다. 이름은 앱 글("○○, 거실에서 갑자기 쓰러져 의식 없음")로 나온다
- **쓰러진 사람을 그리지 않는다** (ART.md §6). 빈자리로만 암시한다
- **컵을 넣지 않는다.** 컵 속 흰 가루는 R2 공용 단서(c-r2-07)라 그 단서 화면에만 (ART.md §6 단서 물건은 그 단서가 나오는 화면에만)
- **그림자는 사람 모양이 드러나지 않게.** 볼캡, 무전기, 다리를 저는 걸음이 보이면 유령에게 주는 범인 특징보다 더 알려 준다 (BR-006). 머리, 모자, 손에 든 것, 걸음 모양이 안 보이는 흐린 얼룩 정도
- **속보는 3색** (ART.md §5 영상과 방송 화면은 3색). 녹화 테두리와 REC 점은 생성하지 않고 ART.md §12 값대로 얹는다. 실제 방송사 화면, 자막 띠, 로고를 따라 하지 않는다 (BR-008)
- 글자, 숫자 없음

## 3. 프롬프트
### `news-r2` (3색)
```text
A dark living room of a small island lodge at night, seen from a low, still camera position like a broadcast camera left running. An empty sofa in the middle of the room, one cushion slightly pushed aside, a single cold beam of light from a window falling across it. No people, no bodies, no cups, no objects on the floor. The emptiness implies that someone was just there.
Style: mid-century graphic noir illustration in only three colors: black #0B0B0B, ivory #F2EBDC and vermilion #BF3026. Flat geometric shapes, hard-edged light and shadow, subtle screen-print grain, like a frame from grainy night broadcast footage reduced to a poster. Vermilion only as one small, quiet accent (a standby light on a device in the dark), about 2% of the image. No other colors.
Frame: vertical portrait image, 1024x1536 pixels (2:3). The sofa and the beam of light sit inside a centered box from 10% to 90% of the width and from 25% to 75% of the height. Leave calm, dark empty space at the top and bottom and near all four edges, which fade to pure #0B0B0B. Do not draw any border, frame, recording dot or broadcast graphics; those are added later.
Avoid: text, letters, numbers, captions, logos, watermark, signature, news ticker, lower third, real TV network graphics, real brands, recording border, REC dot, timecode, photorealism, 3D render, glossy CGI, anime, cartoon outlines, people, silhouettes of people, bodies, faces, hands, gore, blood, weapons, cups, mugs, glasses, colors other than black, ivory and vermilion, busy background, clutter.
```

### `ghost-r2` (6색)
```text
A dark hallway of an island lodge during a power outage, seen as if through fading, unfocused eyes: the whole scene softly blurred and dreamlike. A single small vermilion emergency light glows near the ceiling at the far end. Someone has just passed by, shown only by traces, never by a shape: a door at the far end left slightly ajar, and on the side wall a soft horizontal streak of motion blur, like a smear of darkness dragged sideways along the wall. The streak is wider than it is tall, shapeless and abstract, with no outline of a head, shoulders, body, hair, hat or legs. No people and no human-shaped shadows anywhere.
Style: mid-century graphic noir illustration, 1950s-60s modernist poster design with film-noir chiaroscuro. Flat geometric color shapes with soft, dreamy blur over everything, as if remembered. Palette of only six colors: ink black #121212 and ivory #F2EBDC as bases, petrol teal #285E60 as the dominant mood color for shadows and depth, vermilion #BF3026 only for the one emergency light, about 2% of the image, a tiny touch of burgundy #65282D in the deepest shadows, a tiny touch of amber #B99053 where light catches an edge. About 85% flat color and 15% grainy gradient. Subtle screen-print grain; deep black areas stay clean. Quiet, eerie, melancholic.
Frame: vertical portrait image, 1024x1536 pixels (2:3). The hallway, the light and the shadow sit inside a centered box from 10% to 90% of the width and from 25% to 75% of the height. Leave calm, dark empty space at the top and bottom and near all four edges, which fade to pure #0B0B0B.
Avoid: text, letters, numbers, exit signs, captions, logos, watermark, signature, real brands, photorealism, 3D render, glossy CGI, anime, cartoon outlines, people, human silhouettes, human-shaped shadows, shadows with a head or shoulders, recognizable shadow shapes, heads, hats, caps, radios, walkie-talkies, bags, limping figures, faces, hands, bodies, gore, blood, weapons, cups, extra colors outside the palette, red carpet edges, red floor lines, vermilion anywhere except the one emergency light, busy background, clutter.
```

## 4. 생성 기록
| 날짜 | 그림 | 도구 | 결과 |
| --- | --- | --- | --- |
| 2026-11-30 | `news-r2` 1차 | ChatGPT 이미지 생성 | 채택 후보. 3색, 사람과 컵 없음, 안전 상자 통과 |
| 2026-11-30 | `ghost-r2` 1차 | ChatGPT 이미지 생성 | 다시 뽑기. 벽 그림자가 모자 없는 머리와 어깨 모양으로 읽혀 "검은 볼캡 실루엣" 특징과 어긋날 수 있음 (BR-006). 바닥 양옆에 레드 선도 생김. 프롬프트를 고침: 그림자 대신 흔적(살짝 열린 문, 가로로 끌린 흐림 자국), 사람 모양 그림자와 바닥 레드 선 금지 |
| 2026-11-30 | `ghost-r2` 2차 | ChatGPT 이미지 생성 | 채택. 사람 모양 없음(열린 문, 가로 흐림 자국), 레드는 비상등과 그 빛 번짐뿐(0.4%), 안전 상자 그대로 통과 |

처리: `news-r2` 1차와 `ghost-r2` 2차를 [scripts/art/](../../scripts/art/README.md) `measure.py` 로 가장자리 처리와 안전 상자 맞춤(둘 다 줄이지 않음). `news-r2` 에는 ART.md §12 값대로 녹화 테두리(아이보리, 두께 폭의 0.6%, 좌우 3.5%, 위아래 1.5% 안쪽)와 REC 점(버밀리언, 지름 4.5%, 테두리 오른쪽 위에서 3% 안쪽)을 얹음. 원본은 [news-ghost/](news-ghost/). 화면에는 `GameImage`(object-contain)로 넣음. 390×844, 360×640 흉내 화면에서 잘림 없음
