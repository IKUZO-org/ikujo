# 단서 그림 프롬프트와 연결표

> 담당: 상경. 이슈 #157 (플레이테스트 3, 5번). 상태 **제안**
> 근거: [prd.md](../prd.md) FR-081, NFR-007, BR-006, BR-008 / [spec.md](../spec.md) S-09 / [ART.md](../../ART.md) §3~§8, §10~§13 / [live-death.json](../../scenarios/live-death.json)

단서 47장을 그림 25장으로 묶는다. 물건 단서는 물건마다 한 장(15장), 기록 단서는 기록 종류마다 틀 그림 한 장(8장)을 같이 쓰고, R1 공용 단서 두 장(미션 영상, 단체 사진)은 따로 그린다(#190). 말로 나온 단서 2장(c-r2-05, c-r2-06)은 그림 없이 글로만 보여 준다.

## 1. 지킬 것
- **그림은 글보다 더 알려 주지 않는다.** 같은 그림을 여러 단서가 같이 쓰므로, 그림에는 누구의 것인지, 어디서 나왔는지를 넣지 않는다 (사람, 이름, 장소 표시 없음). 그건 단서 글이 말한다
- **범인 특징 소품을 사람과 같이 그리지 않는다** (BR-006, ART.md §6). 무전기, 볼캡, 향수, 다리 보호대가 나오는 그림에는 사람을 넣지 않는다. 사진 틀(`r-photo`)의 사람은 흐린 실루엣이고 소품이 없다
- **글자, 숫자를 그리지 않는다.** 이름표(EP3_백업), 테이프의 "태오", 카드 글은 빈칸으로 그리고 글은 단서 글로 나온다. 섬 약도의 장소 이름만 SVG로 따로 얹는다 (ART.md §8 예외)
- **피는 얼룩으로만.** 트로피, 수건은 짙은 Vermilion 얼룩 한 군데로 암시한다. 흐르는 피, 상처, 쓰러진 사람은 그리지 않는다 (ART.md §6)
- **하늘색 예외 두 장.** `o-handkerchief`, `o-hair-tie` 는 색이 곧 증거라(윤하늘) 팔레트 밖의 연한 하늘색 `#9CC3D5` 하나를 그 물건에만 쓴다. 이 두 장은 레드를 쓰지 않는다. 다른 그림에는 하늘색을 쓰지 않는다 (2026-11-30 상경, ART.md §5)
- **기기 화면은 빈 빛.** 폰, 노트북, 시계, 단말 화면에 실제 앱 모양, 아이콘, 글자를 그리지 않는다 (BR-008)
- **카메라 화면(`r-cctv`, `r-original`)은 3색** (ART.md §5 영상과 방송 화면은 3색). `r-original` 의 카메라 원본 표시(꺾쇠, REC 점, 배터리, 십자)는 생성하지 않고 ART.md §12 값대로 얹는다

## 2. 연결표
| 그림 ID | 무엇 | 단서 |
| --- | --- | --- |
| `o-trophy` | 바닥에 쓰러진 결승 트로피, 받침에 얼룩 | c-r1-01 |
| `o-towel` | 열린 가방 입구로 나온 수건, 얼룩 | c-r1-04 |
| `o-footprint` | 진흙 위 작은 운동화 발자국, 밑창 별 무늬 | c-r1-05 |
| `o-hdd-case` | 열려 있는 빈 하드디스크 케이스, 빈 이름표 | c-r1-06 |
| `o-pill-bottle` | 열린 의료 가방 앞 빈 약통 | c-r1-07 |
| `o-perfume` | 향수병과 접힌 카드 | c-r1-17 |
| `o-cup-powder` | 컵 바닥의 흰 가루 | c-r2-07 |
| `o-handkerchief` | 하늘색 손수건, 번진 검은 자국 | c-r2-18, c-r2-19 |
| `o-hair-tie` | 하늘색 머리끈 | c-r2-04, c-r2-13 |
| `o-bandage-thread` | 의자 다리에 감긴 살색 붕대 실밥 | c-r2-20 |
| `o-sports-tape` | 흰 스포츠 테이프 뭉치 | c-r2-22 |
| `o-kneepad-velcro` | 찢어진 무릎 보호대 찍찍이 조각 | c-r2-03, c-r2-14, c-r2-23 |
| `o-battery-cover` | 무전기 배터리 덮개 | c-r2-16, c-r2-25 |
| `o-shell-gravel` | 운동화 밑창에 박힌 흰 조개껍데기 자갈 | c-r2-15 |
| `o-island-map` | 섬 약도 + 장소 이름과 걸리는 분 (얹음, #190) | c-r1-18 |
| `o-mission-video` | 젖은 바위에서 미끄러지는 오른발 클로즈업, 3색 영상 장면 + 녹화 테두리, REC 점 (#190) | c-r1-02 |
| `o-group-photo` | 저녁 식탁 위 단체 사진 한 장. 사람은 흐려 인원, 머리 모양이 안 보임 (#190) | c-r1-14 |
| `r-photo` | 인화된 사진 몇 장 (흐린 사람 실루엣) | c-r1-16 |
| `r-phone` | 어둠 속 빛나는 폰 | c-r1-03, c-r1-09, c-r1-11, c-r1-13, c-r1-15, c-r2-01, c-r2-02 |
| `r-radio` | 충전대에 꽂힌 무전기 | c-r1-08, c-r2-21 |
| `r-computer` | 어두운 방의 노트북 화면 빛 | c-r1-10, c-r2-09, c-r2-24 |
| `r-satellite` | 선착장의 비상 위성 단말 | c-r1-12 |
| `r-watch` | 바닥에 놓인 스마트워치 | c-r2-17 |
| `r-cctv` | 천장 구석의 감시 카메라 (3색) | c-r2-08, c-r2-10, c-r2-11, c-r2-12 |
| `r-original` | 밤 절벽과 로프 (3색, 카메라 원본 표시는 얹음) | c-r3-01, c-r3-02, c-r3-03, c-r3-04 |
| (없음) | 말로 나온 단서. 글로만 | c-r2-05, c-r2-06 |

파일: `public/images/clue-<그림 ID>.webp`. 뽑을 때 **세로 1024×1536** (2:3, 인물 그림과 같음, ART.md §11). 처리 도구: [scripts/art/](../../scripts/art/README.md).

### 잘리지 않게 (세 겹)
1. **안전 상자**: 물건 전체가 가로 8~92%, 세로 23~77% 상자 안에 (1024×1536에서 x 82~942, y 353~1183). 세로는 ART.md §11 가운데 띠이고, 정사각 썸네일(세로 17~83%)보다 좁다. 가로는 그림을 자르지 않고 전체를 보이게 넣으므로(3번) 가장자리에 닿지만 않으면 된다. 프롬프트에는 이보다 조금 안쪽(가로 10~90%, 세로 25~75%)을 적어 도구가 넘쳐도 상자 안에 남게 한다 (2026-11-30, G1 검수 뒤 20~80%, 30~70%에서 넓힘). 검수할 때 가이드 그림 [clue-safe-area.png](clue-safe-area.png) 을 위에 얹어 본다
2. **뽑은 뒤 재기**: 바탕보다 밝은 부분의 테두리 상자를 재서 안전 상자를 넘으면, 그림을 줄이고 바깥을 `#0B0B0B` 로 채운다 (가장자리가 이미 `#0B0B0B` 라 이음새가 안 보인다). 50% 아래로 줄여야 하면 다시 뽑는다
3. **화면에서 자르지 않기**: 단서 그림은 꽉 채워 자르지(`cover`) 않고 전체가 보이게(`contain`) 넣는다. 남는 곳은 같은 `#0B0B0B` 바탕이다. 단서 화면 틀이 바뀌어도(플레이테스트 11, 17번) 잘리지 않는다

## 3. 프롬프트 쓰는 법
그림마다 **[물건] → [스타일] → [공통 틀] → [금지]** 순서로 이어 붙인다. 금지 칸이 있는 도구면 `Avoid:` 줄을 그 칸으로 옮긴다. §4, §5 표의 "스타일", "금지" 칸이 어느 블록을 쓸지 정한다.

- **레드는 한 군데만.** 물건 줄마다 `Vermilion:` 으로 자리를 정했다. 그 자리만, 그림의 약 3% (인물 그림과 같은 양). 하늘색 두 장은 레드 없음
- **보는 각도와 빛은 공통 틀이 기본.** 다른 장은 물건 줄에 `View:`, `Light:` 로 적고, 그 줄이 공통 틀보다 앞선다

### 스타일 A: 6색 (기본)
```text
Style: mid-century graphic noir illustration, 1950s-60s modernist poster design with film-noir chiaroscuro. A still-life of a single object. Flat geometric color shapes, hard-edged light and shadow, form built by the boundary between light and shadow rather than outlines. Bold omission: only the object gets detail; the surroundings are simple dark shapes. Palette of only six colors: ink black #121212 and ivory #F2EBDC as bases, vermilion #BF3026 as the single accent, petrol teal #285E60 for shadows and depth, a tiny touch of burgundy #65282D in the deepest shadows, a tiny touch of amber #B99053 where light catches an edge. About 85% flat color and 15% grainy gradient used only for light falloff. Subtle screen-print paper grain inside color fields; deep black areas stay clean. Intellectual, mysterious, classic, tense.
```

### 스타일 B: 6색 + 하늘색 (`o-handkerchief`, `o-hair-tie`)
```text
Style: mid-century graphic noir illustration, 1950s-60s modernist poster design with film-noir chiaroscuro. A still-life of a single object. Flat geometric color shapes, hard-edged light and shadow, form built by the boundary between light and shadow rather than outlines. Bold omission: only the object gets detail; the surroundings are simple dark shapes. Palette: ink black #121212 and ivory #F2EBDC as bases, petrol teal #285E60 for shadows and depth, a tiny touch of burgundy #65282D in the deepest shadows, a tiny touch of amber #B99053 where light catches an edge. One exception: the object itself is pale sky blue #9CC3D5, the only sky blue in the image, clearly visible as its true color. No vermilion in this image. About 85% flat color and 15% grainy gradient used only for light falloff. Subtle screen-print paper grain inside color fields; deep black areas stay clean. Intellectual, mysterious, classic, tense.
```

### 스타일 C: 3색 (`r-cctv`, `r-original`)
```text
Style: mid-century graphic noir illustration in only three colors: black #0B0B0B, ivory #F2EBDC and vermilion #BF3026. Flat geometric shapes, hard-edged light and shadow, subtle screen-print grain, like a frame from grainy night camera footage reduced to a poster. No other colors.
```

### 공통 틀
```text
Frame: vertical portrait image, 1024x1536 pixels (2:3). Safe area: the whole object must fit completely inside a centered box from 10% to 90% of the width and from 25% to 75% of the height, and never touches or crosses the edges of that box. Leave wide, calm, dark empty space on all four sides of the object. Default view: seen close, from slightly above at a three-quarter angle. Default light: one hard light from the upper left. Vermilion only where stated, about 3% of the image. No people unless stated. Outer edges fade to pure #0B0B0B.
```

### 금지 1 (기본)
```text
Avoid: text, letters, numbers, labels with writing, captions, logos, watermark, signature, real brands, real TV network graphics, real phone or app UI, icons, photorealism, 3D render, glossy CGI, anime, cartoon outlines, hand-drawn sketch look, faces, hands, people, gore, flowing blood, wounds, bodies, weapons, extra colors outside the palette, vermilion anywhere except the stated place, object touching or cut off by the image edges, tight close-up filling the frame, busy background, clutter, multiple objects competing for attention.
```

### 금지 2 (하늘색 두 장)
```text
Avoid: text, letters, numbers, labels with writing, captions, logos, watermark, signature, real brands, real TV network graphics, real phone or app UI, icons, photorealism, 3D render, glossy CGI, anime, cartoon outlines, hand-drawn sketch look, faces, hands, people, gore, flowing blood, wounds, bodies, weapons, vermilion, red, any color outside the palette other than the one pale sky blue object, object touching or cut off by the image edges, tight close-up filling the frame, busy background, clutter, multiple objects competing for attention.
```

### 금지 3 (`r-photo`)
```text
Avoid: text, letters, numbers, labels with writing, captions, logos, watermark, signature, real brands, real TV network graphics, real phone or app UI, icons, photorealism, 3D render, glossy CGI, anime, cartoon outlines, hand-drawn sketch look, faces, hands, sharp or recognizable people, people outside the photographs, hats, caps, radios, bags, accessories, gore, flowing blood, wounds, bodies, weapons, extra colors outside the palette, vermilion anywhere except the stated place, object touching or cut off by the image edges, tight close-up filling the frame, busy background, clutter.
```

## 4. 물건
| ID | 스타일 | 금지 | [물건] |
| --- | --- | --- | --- |
| `o-trophy` | A | 1 | A tall championship trophy cup lying tipped over on its side on a dark floor, its polished body catching an ivory highlight and a hint of amber. Vermilion: one small dark stain on the base. |
| `o-towel` | A | 1 | A folded hand towel half pulled out of the open mouth of a dark sports duffel bag. Vermilion: one dark stain soaked into a corner of the towel. |
| `o-footprint` | A | 1 | A single shoe print pressed into wet dark mud. A small sneaker sole; the print clearly shows a pattern of little star shapes in the tread. View: from directly above. Vermilion: a thin rim of light along one edge of the print. |
| `o-hdd-case` | A | 1 | An open, empty protective case for a portable hard drive, its foam insert showing the empty rectangular slot. A blank white label sticker on the lid with no writing. Vermilion: the zipper pull of the case. |
| `o-pill-bottle` | A | 1 | An open medical bag with one small pill bottle standing in front of it, clearly empty. Vermilion: the bottle cap, lying off to the side. |
| `o-perfume` | A | 1 | A small elegant glass perfume bottle, light catching the glass, and a small folded note card leaning against it. The card is blank. Vermilion: the faceted cap of the bottle. |
| `o-cup-powder` | A | 1 | A plain ceramic mug, empty, with a thin layer of fine white powder left at the bottom. View: from above, looking into the mug. Vermilion: one thin stripe around the outside of the mug. |
| `o-handkerchief` | B | 2 | A crumpled cotton handkerchief in pale sky blue #9CC3D5, with a small smudge of black mascara on one corner. |
| `o-hair-tie` | B | 2 | A single fabric scrunchie hair tie in pale sky blue #9CC3D5, lying on a dark floor. |
| `o-bandage-thread` | A | 1 | The metal leg of an office chair with a few loose threads of skin-colored elastic bandage wound around it. Vermilion: a thin rim of light along the chair leg. |
| `o-sports-tape` | A | 1 | A crumpled wad of white athletic tape lying on a dark floor, the torn end curling. The tape is blank, no writing. Vermilion: a thin rim of light along the curled end. |
| `o-kneepad-velcro` | A | 1 | A small torn scrap of black hook-and-loop fabric from a knee brace, its frayed edge catching the light, snagged on a sharp metal edge. Vermilion: a thin rim of light along the frayed edge. |
| `o-battery-cover` | A | 1 | A small detached plastic battery cover from a handheld radio, lying on a dark floor, its clip tab catching the light. Vermilion: a thin rim of light along the edge of the cover. |
| `o-shell-gravel` | A | 1 | The sole of a sneaker turned upward, with small white crushed seashell pebbles stuck in the tread. Vermilion: a thin rim of light along the edge of the sole. |
| `o-island-map` | A | 1 | A top-down map of a small island in flat geometric shapes: a main building in the center with one corridor, small separate buildings around it connected by footpaths, a small pier at the edge, sea around it in petrol teal. No text, no labels, no numbers, no symbols. View: from directly above, flat. Vermilion: the roof of the main building. |

## 5. 기록 틀
| ID | 스타일 | 금지 | [물건] |
| --- | --- | --- | --- |
| `r-photo` | A | 3 | A few printed photographs scattered on a dark table, slightly overlapping. Inside the photos only soft, blurred, featureless silhouettes of people, no hats, no accessories, no objects, no recognizable details. Vermilion: the thin border of one photograph. |
| `r-phone` | A | 1 | A smartphone lying face up on a dark surface, its screen glowing as a plain soft ivory light with nothing on it. Light: the screen glow is the main light, with only a faint light from the upper left. Vermilion: a thin rim of light along one edge of the phone. |
| `r-radio` | A | 1 | A handheld two-way radio standing in a charging cradle on a desk, switched off, no lights. Vermilion: a thin rim of light along the antenna. |
| `r-computer` | A | 1 | An open laptop on a desk in a dark room, the screen a plain soft ivory glow with nothing on it, the light falling on the keyboard. Light: the screen glow is the main light, with only a faint light from the upper left. Vermilion: a thin rim of light along the edge of the laptop. |
| `r-satellite` | A | 1 | A rugged emergency satellite phone terminal mounted in a small weatherproof box on a wooden pier post at night, its handset hanging on the hook. View: at eye level. Vermilion: a small indicator light on the terminal. |
| `r-watch` | A | 1 | A sports smartwatch lying on a dark floor, its small screen a plain soft glow with nothing on it. Light: the screen glow is the main light, with only a faint light from the upper left. Vermilion: the screen glow. |
| `r-cctv` | C | 1 | A security camera mounted high in the corner of a dark corridor ceiling, a long corridor with a door fading into the dark below. View: from below, looking up at the camera. Vermilion: the small recording light on the camera. |
| `r-original` | C | 1 | A sea cliff at night seen from below, a climbing rope hanging down the rock face, waves at the bottom. No people. Leave the four corners and the center fairly calm, a camera-original overlay will be added on top. View: from below. Vermilion: the climbing rope. |

## 6. 여러 칸으로 한 번에 뽑기
23번 대신 7번 생성한다. 같은 스타일끼리만 한 장에 묶는다 (하늘색, 3색은 따로). 한 칸이 망가지면 그 그림만 §4, §5의 한 장짜리 프롬프트로 다시 뽑는다.

- 순서: **[칸 배치] → 칸마다 `Panel n: [물건]` → [스타일] → [칸 공통 틀] → [금지] + [칸 금지]**
- 4칸은 세로 1024×1536을 2×2로 나눠 한 칸 약 492×748. 2칸은 가로 1536×1024를 좌우로 나눠 한 칸 약 748×1024
- 뽑은 뒤 검정 띠를 찾아 칸을 자르고, 칸마다 2:3으로 `#0B0B0B` 여백을 붙인 뒤 안전 상자를 다시 잰다 (§2 잘리지 않게)

### 칸 배치 4칸
```text
Layout: one vertical portrait image, 1024x1536 pixels, divided into a 2x2 grid of four separate, equal panels, each a vertical 2:3 portrait. The panels are separated by straight solid black #0B0B0B gutters about 40 pixels wide, and the outer border is the same black. Each panel is its own separate still-life with its own single object; nothing crosses from one panel into another. Panel order: 1 top-left, 2 top-right, 3 bottom-left, 4 bottom-right. All four panels share exactly the same style, palette, grain, light direction and amount of vermilion, like one consistent series.
```

### 칸 배치 2칸
```text
Layout: one horizontal landscape image, 1536x1024 pixels, divided into two separate, equal vertical panels side by side. The panels are separated by a straight solid black #0B0B0B gutter about 40 pixels wide, and the outer border is the same black. Each panel is its own separate image with its own single subject; nothing crosses from one panel into the other. Panel order: 1 left, 2 right. Both panels share exactly the same style, palette, grain and light direction, like one consistent series.
```

### 칸 공통 틀
```text
In every panel: the whole object fits completely inside a centered box from 10% to 90% of the panel width and from 25% to 75% of the panel height, never touching the edges of that box, with wide, calm, dark empty space on all four sides. Default view: seen close, from slightly above at a three-quarter angle. Default light: one hard light from the upper left. Vermilion only where stated for that panel, small, about 3% of the panel. No people unless stated. Each panel's edges fade to pure #0B0B0B.
```

### 칸 금지 (금지 줄 끝에 붙인다)
```text
objects crossing between panels, panels of different sizes, decorative frames or borders around panels other than the plain black gutters, panel numbers or labels, the same object repeated in several panels.
```

### 묶음
| 장 | 칸 | 스타일 | 금지 | 그림 (칸 순서) |
| --- | --- | --- | --- | --- |
| G1 | 4 | A | 1 | `o-trophy`, `o-towel`, `r-phone`, `r-photo` |
| G2 | 4 | A | 1 | `o-footprint`, `o-hdd-case`, `o-pill-bottle`, `o-perfume` |
| G3 | 4 | A | 1 | `o-cup-powder`, `o-bandage-thread`, `o-sports-tape`, `o-kneepad-velcro` |
| G4 | 4 | A | 1 | `o-battery-cover`, `o-shell-gravel`, `r-radio`, `r-computer` |
| G5 | 4 | A | 1 | `r-satellite`, `r-watch`, `o-island-map`, (빈 칸) |
| G6 | 2 | B | 2 | `o-handkerchief`, `o-hair-tie` |
| G7 | 2 | C | 1 | `r-cctv`, `r-original` |

- G1은 `r-photo` 가 있어 금지 1에서 "people"이 걸린다. G1만 금지 1의 `faces, hands, people,` 을 `faces, hands, sharp or recognizable people, hats, caps, radios, accessories on the people in the photographs,` 로 바꾼다 (2번 칸 수건이 가방에 있어 "bags"는 넣지 않는다)
- G5의 빈 칸: `Panel 4: completely empty, plain black #0B0B0B.`

## 7. 생성 기록
| 날짜 | 그림 | 도구 | 결과 |
| --- | --- | --- | --- |
| 2026-11-30 | G1 (`o-trophy`, `o-towel`, `r-phone`, `r-photo`) | ChatGPT 이미지 생성, 4칸 | 채택. 원본 [clues/g1.jpg](clues/g1.jpg). 칸 479×736을 2:3으로 키우고 안전 상자에 맞춤 (칸 테두리 4px 빼고 자름. 수건 0.84배, 사진, 트로피 0.97배, 폰 그대로). 레드 0~2%. 트로피는 금속 광택이 조금 강하지만 그대로 둠 |
| 2026-11-30 | G2 (`o-footprint`, `o-hdd-case`, `o-pill-bottle`, `o-perfume`) | ChatGPT 이미지 생성, 4칸, 두 번 (A, B) | A 채택. 원본 [clues/g2.jpg](clues/g2.jpg). B는 칸마다 왼쪽 위 빛줄기가 칸 끝까지 닿아 G1과 톤이 다르고 가장자리가 바탕색으로 끝나지 않음. A 발자국은 눌린 자국보다 밑창처럼 보이지만 단서 글이 설명하므로 그대로 둠. 칸 테두리 4px 빼고 자름. 0.86~0.97배로 맞춤. 레드 1% 안팎 |
| 2026-11-30 | G3 (`o-cup-powder`, `o-bandage-thread`, `o-sports-tape`, `o-kneepad-velcro`) | ChatGPT 이미지 생성, 4칸 | 채택. 원본 [clues/g3.jpg](clues/g3.jpg). 붕대 실밥 0.77배(의자 판이 칸 위 끝에서 잘림), 나머지 그대로. 레드 0.1~0.3% |
| 2026-11-30 | G4 (`o-battery-cover`, `o-shell-gravel`, `r-radio`, `r-computer`) | ChatGPT 이미지 생성, 4칸 | 채택. 원본 [clues/g4.jpg](clues/g4.jpg). 무전기 0.76배(안테나가 위로 김), 노트북 0.95배. 레드 0.1~0.3% |
| 2026-11-30 | G5 (`r-satellite`, `r-watch`, `o-island-map`, 빈 칸) | ChatGPT 이미지 생성, 4칸 | 채택. 원본 [clues/g5.jpg](clues/g5.jpg). 위성 단말 0.69배(기둥이 칸 아래 끝까지). 시계는 화면 빛이 레드라 3.2%. 약도는 본관, 건물 5채, 선착장으로 단서 글의 장소 수와 맞음 (이름은 SVG로 얹을 것) |
| 2026-11-30 | G6 (`o-handkerchief`, `o-hair-tie`) | ChatGPT 이미지 생성, 2칸 | 채택. 원본 [clues/g6.jpg](clues/g6.jpg). 하늘색 나옴, 레드 0% |
| 2026-11-30 | G7 (`r-cctv`, `r-original`) | ChatGPT 이미지 생성, 2칸 | 채택. 원본 [clues/g7.jpg](clues/g7.jpg). 3색, 레드는 녹화등과 로프에만. 원본 영상의 카메라 원본 표시는 화면에 넣을 때 얹을 것 |

처리 (23장 모두 같게): 칸을 띠에서 4px 안쪽으로 자름 → 칸 가장자리 12%를 가장자리일수록 흐리게(블러, 반경 칸 폭의 4%) 섞으며 완만한 곡선으로 `#0B0B0B` 에 녹임 (칸 끝에서 잘린 물건의 단면이 경계처럼 안 보이게) → 바탕보다 어두운 점은 `#0B0B0B` 로 맞춤 (생성 바탕 `#080709` 가 여백보다 어두워 칸이 사각형으로 떠 보이던 것) → 아주 어두운 곳(밝기 22 아래)의 그레인을 `#0B0B0B` 쪽으로 부드럽게 눌러 평평하게 (여백과 질감이 달라 사각형 경계가 보이던 것, ART.md §4 검정 여백은 깨끗하게) → 비율을 바꾸지 않고 1024×1536 안에 넣고 남는 곳은 `#0B0B0B` → 안전 상자를 넘으면 가운데 기준으로 줄임 → WebP 품질 80. 23장 합계 약 860KB

### R1 단서 따로 그리기 (#190, 2026-11-30)
| 그림 | 결과 |
| --- | --- |
| `o-mission-video` | 채택. 원본은 발끝이 왼쪽이라 왼발로 읽혀 좌우로 뒤집음 (단서 글은 오른쪽 발목, 범인 특징 "오른쪽 다리를 저는 걸음"과 헷갈리지 않게). 0.86배, 녹화 테두리와 REC 점(ART.md §12) 얹음. 원본 [clues/o-mission-video-src.jpg](clues/o-mission-video-src.jpg) |
| `o-group-photo` | 채택. 원본은 6명이 또렷하고 머리가 맨머리라 단서 글(차민혁, 김태오 검은 볼캡)과 어긋남. 사진 안쪽만 중간 정도로 흐려(가우시안 18, 그레인 다시 입힘) 인원과 머리 모양을 지움. 0.86배. 원본 [clues/o-group-photo-src.jpg](clues/o-group-photo-src.jpg) |
| `o-island-map` | 새로 뽑지 않음. [scripts/art/map-labels.py](../../scripts/art/map-labels.py) 로 이름표 7개(본관·편집실, 발전기실 2분, 작가 숙소, PD 숙소, 출연자 숙소 3분, 의무실 4분, 선착장 5분)를 얹고 위아래 빈 어둠을 잘라 1024×890. 이름표 없는 원본 [clues/o-island-map-base.webp](clues/o-island-map-base.webp). 글꼴은 맑은 고딕 굵게 (Pretendard 파일이 없어서) |
