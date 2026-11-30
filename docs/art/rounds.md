# 라운드 배경과 배정 대기 그림

> 담당: 상경. 이슈 #159 (플레이테스트 3). 상태 **제안**
> 근거: [prd.md](../prd.md) FR-081, §28.9, BR-006, BR-008 / [spec.md](../spec.md) S-06, S-09 / [ART.md](../../ART.md) §5, §6, §10~§12 / [docs/video/PLAN.md](../video/PLAN.md) V-01~V-03

## 1. 무엇을
| 그림 ID | 화면 | 언제 보이나 | 장면 | 얹는 것 |
| --- | --- | --- | --- | --- |
| `bg-r1` | S-09 R1 공용 탭 그래픽 영역 | R1 내내 | 비상 전원이 들어온 밤의 숙소 거실. 빈 의자들, 창밖 바다 | 없음 |
| `bg-r2` | S-09 R2 공용 탭 | 영상 V-02가 안 나올 때만 (동작 줄이기, 못 불러옴) | 어두운 편집실, 모니터 빛과 빈 의자 | 없음 |
| `bg-r3` | S-09 R3 공용 탭 | 영상 V-03이 안 나올 때만 | 밤의 절벽 위, 쇠고리에 묶인 로프 | 카메라 원본 표시 (ART.md §12) |
| `assigning` | S-06 배정 중 | 배정을 기다리는 몇 초~15초 | 바다에서 본 밤의 섬, 숙소 창 몇 개만 불이 켜짐 | 없음 |

- **네 장 모두 3색** (검정, 아이보리, 버밀리언). R2, R3 영상(V-02, V-03)과 오프닝(V-01)이 3색이라 라운드를 넘길 때 톤이 같게 한다. 리얼리티 방송 촬영 현장이라 라운드 화면을 "카메라에 담긴 장면"으로 본다 (2026-11-30 상경. ART.md §5 "6색은 게임 속 세계" 원칙의 예외로, 영상과 이어지는 라운드 배경에 한함)
- **넣는 방식**: `bg-r2`, `bg-r3` 는 영상 대신이라 영상과 같게 꽉 채운다(`cover`, R3 는 세로 47% 기준). `bg-r1`, `assigning` 은 영상과 맞출 필요가 없어 장면이 온전히 보이게 전체 보이기(`contain`)로 넣고, 위아래의 빈 어둠을 잘라(`--trim`) 장면이 크게 보이게 한다 (2026-11-30 상경)
- 파일: `public/images/<그림 ID>.webp`. **한 장씩** 세로 1024×1536으로 뽑는다. 배경은 화면 폭을 꽉 채워서 4칸(한 칸 약 480×736)으로 뽑으면 고해상도 폰에서 흐려 보인다. 통일감은 같은 스타일 문장 + R1을 참고 그림으로 올려 맞춘다. 처리는 [scripts/art/](../../scripts/art/README.md)

## 2. 지킬 것
- **사람을 넣지 않는다.** 정지 그림은 오래 보여서 범인 특징 소품(볼캡, 무전기 등)이 보이면 추리를 망친다 (BR-006)
- **의자 수를 셀 수 없게.** 4~6명 판 모두에 맞게 일부는 어둠에 묻는다
- **단서 물건을 넣지 않는다.** 트로피, 컵, 하드디스크, 손수건 등 (ART.md §6). 편집실 모니터에는 글자, 프로그램 모양, 타임라인을 그리지 않는다 (BR-008)
- **`bg-r3` 는 단서 그림 `r-original`(아래에서 올려다본 절벽)과 구도를 다르게**: 위에서 내려다본 절벽 끝의 쇠고리와 로프
- 글자, 숫자, 녹화 테두리, REC 점을 생성하지 않는다 (`bg-r3` 의 카메라 원본 표시는 얹는다)

## 3. 프롬프트 (한 장씩)
순서: **`bg-r1` 먼저** (기준 그림). 마음에 들면 나머지 세 장은 생성 도구에 `bg-r1` 그림을 같이 올리고 맨 앞에 아래 한 줄을 붙인다.
```text
Use the attached image only as a style reference: match its palette, grain, light, line quality and level of detail exactly, but draw a completely different scene as described below.
```
그림마다 **[장면] → [스타일] → [틀] → [금지]** 를 이어 붙인다.

### 장면
| ID | [장면] |
| --- | --- |
| `bg-r1` | The living room of a small island lodge at night, just after emergency power came back on: a low mid-century sofa and a low table with a few empty chairs around it, some of the chairs sinking into darkness so their number cannot be counted, a large window showing the dark sea and a distant island silhouette. Vermilion: one dim emergency lamp on the wall. No people. |
| `bg-r2` | A dark editing room at night: a desk with two monitors glowing as plain soft ivory light with nothing on the screens, an empty office chair pushed back from the desk, cables and the edge of the desk lit by the screens. Vermilion: one small standby light on the desk. No people, no text or software interface on the screens. |
| `bg-r3` | The edge of a sea cliff at night seen from above: a heavy iron anchor ring bolted into the rock with a climbing rope tied to it, the rope running over the edge into the dark, foam of waves far below. Vermilion: the rope. No people. Keep the four corners and the exact center calm and simple, a camera overlay will be added later. |
| `assigning` | A small island at night seen from the sea: the dark silhouette of the island against a slightly lighter sky, a lodge on the island with only a few windows lit, their light reflected on the calm water. Vermilion: one of the lit windows. No people, no boats. |

### 스타일
```text
Style: mid-century graphic noir illustration in only three colors: black #0B0B0B, ivory #F2EBDC and vermilion #BF3026. Flat geometric shapes, hard-edged light and shadow, subtle screen-print grain, like a still frame from grainy night camera footage reduced to a poster. Vermilion only where stated, about 2% of the image. No other colors.
```

### 틀
```text
Frame: vertical portrait image, 1024x1536 pixels (2:3), a full scene that fills the frame as a background. The main subject sits in the middle band (between 25% and 75% of the height), with darker, calmer areas toward the top and bottom, so the image still reads well if the top and bottom are cropped. Outer edges fade to pure #0B0B0B.
```

### 금지
```text
Avoid: text, letters, numbers, captions, logos, watermark, signature, real brands, real TV network graphics, real software interface, timeline, subtitles, recording border, REC dot, timecode, photorealism, 3D render, glossy CGI, anime, cartoon outlines, people, human silhouettes, faces, hands, bodies, gore, blood, weapons, trophies, cups, mugs, hard drives, handkerchiefs, colors other than black, ivory and vermilion, vermilion anywhere except the stated place, busy background, clutter.
```

## 4. 생성 기록
| 날짜 | 그림 | 도구 | 결과 |
| --- | --- | --- | --- |
| 2026-11-30 | `bg-r1` | ChatGPT 이미지 생성 (기준 그림) | 채택. 3색, 레드는 벽 비상등, 앞 의자 둘이 어둠에 묻혀 수를 셀 수 없음 |
| 2026-11-30 | `bg-r2`, `bg-r3`, `assigning` | ChatGPT 이미지 생성, `bg-r1` 을 화풍 참고로 올림 | 채택. 세 장 모두 3색(청록 0%), 레드 0~0.6%, 사람과 글자 없음. `bg-r3` 는 위에서 본 쇠고리와 로프라 단서 `r-original` 과 구도가 다름 |

처리: [scripts/art/background.py](../../scripts/art/background.py) 로 줄이지 않고 가장자리 6%만 `#0B0B0B` 로 녹이고 어두운 그레인을 평평하게. `bg-r3` 에는 `--camera` 로 카메라 원본 표시(꺾쇠, REC 점, 배터리, 십자)를 V-03 과 같은 비율로 얹음 (배터리는 V-03 처럼 단자 왼쪽, 오른쪽 두 칸). 원본은 [rounds/](rounds/). `bg-r1`(1024×912), `assigning`(1024×802)은 `--trim` 으로 위아래 빈 어둠을 잘라 전체 보이기로 넣음. `bg-r2`, `bg-r3` 는 1024×1536 그대로 꽉 채우기, R3 는 영상과 같은 기준점(세로 47%)

- 영역이 낮은 폰에서는 위아래가 잘려 `bg-r3` 의 꺾쇠, 배터리, REC 점이 안 보이고 십자만 남는다. 같은 자리에 쓰는 V-03 영상도 꽉 채우기(#143)라 똑같이 잘린다. 늘 보이게 하려면 표시를 그림에 굽지 않고 그래픽 영역 위에 얹어야 한다 (남은 일)
