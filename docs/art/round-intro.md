# 라운드 전 안내 화면 그림 3장

> 담당: 상경. 이슈 #228. 팀 회의에서 넣기로 정함 (2026-11-30). 상태 **제안**
> 근거: [spec.md](../spec.md) S-09, FR-081, #184 / [ART.md](../../ART.md) §5(3색으로 그리는 그림), §6, §11 / [rounds.md](rounds.md)

## 1. 무엇을
| 그림 ID | 라운드 | 장면 |
| --- | --- | --- |
| `intro-r1` | R1 숙소 거실 | 밤의 숙소 바깥에서 본 거실 창. 안쪽 불빛만 새어 나오고 사람은 없다 |
| `intro-r2` | R2 편집실 | 닫힌 편집실 문. 문틈으로 모니터 빛이 새어 나오고 문 위에 작은 레드 등 하나 |
| `intro-r3` | R3 원본 영상 속 그날 밤 | 어둠 속에 놓인 낡은 촬영 테이프와 카메라. 지나간 장면을 다시 본다는 느낌 |

- 3색 (라운드 배경, 영상과 같은 톤). 라운드 배경(`bg-r*`)과 다른 장면: 장소에 "들어가기 직전"
- 위쪽에 그림, 아래는 어둡게 비워 사건 두 줄과 "준비 완료"가 읽히게 (#184 의도 유지)
- 파일 `public/images/intro-r1.webp` ~ `intro-r3.webp`, 1024×1536

## 2. 지킬 것
- 글자, 숫자 없음 (라운드 번호, 장소는 화면 글). 레드 등에 "ON AIR" 같은 글자를 쓰지 않는다
- 사람, 실루엣 없음
- 단서 물건 없음: 하드디스크, 외장 드라이브, 컵, 트로피, 로프, 무전기, 손수건 등. R3 테이프와 카메라는 단서 c-r2-24(외장 드라이브 "EP3_백업")와 헷갈리지 않게 **옛 카세트형 테이프**로, 이름표는 빈칸
- 실제 방송사, 장비 상표 모양 없음 (BR-008)

## 3. 프롬프트
`bg-r1` 그림을 화풍 참고로 같이 올리고 맨 앞에 붙인다:
```text
Use the attached image only as a style reference: match its palette, grain, light, line quality and level of detail exactly, but draw a completely different scene as described below.
```

### 공통 (장면 뒤에 붙임)
```text
Style: mid-century graphic noir illustration in only three colors: black #0B0B0B, ivory #F2EBDC and vermilion #BF3026. Flat geometric shapes, hard-edged light and shadow, subtle screen-print grain, like a still frame from grainy night camera footage reduced to a poster. Vermilion only where stated, about 2% of the image. No other colors.
Frame: vertical portrait image, 1024x1536 pixels (2:3). The scene sits in the upper middle of the image, roughly between 15% and 60% of the height and inside 10% to 90% of the width. The lower 40% of the image fades into calm, empty, nearly flat black, because text and a button will be placed there. Outer edges fade to pure #0B0B0B.
Avoid: text, letters, numbers, signs with writing, ON AIR, logos, watermark, signature, real brands, real equipment brands, real TV network graphics, recording border, REC dot, timecode, photorealism, 3D render, glossy CGI, anime, cartoon outlines, people, human silhouettes, faces, hands, bodies, gore, blood, weapons, hard drives, external drives, USB sticks, cups, trophies, ropes, radios, handkerchiefs, colors other than black, ivory and vermilion, vermilion anywhere except the stated place, busy background, clutter.
```

### 장면
| ID | [장면] |
| --- | --- |
| `intro-r1` | The outside of a small island lodge at night, seen from the dark garden: one large living room window glows warm ivory from inside, with the soft shapes of an empty sofa and lamp barely visible through it. Dark wall, dark roof edge, a few dark leaves in the foreground. No people. Vermilion: one small emergency lamp beside the door. |
| `intro-r2` | A closed door at the end of a dark corridor at night: thin lines of cold ivory monitor light leak through the gap under the door and along its edges. Above the door, a small blank lamp box glowing vermilion, with no writing on it. No people. Vermilion: the small lamp above the door. |
| `intro-r3` | In darkness on a wooden desk, an old cassette-style video tape with a blank label, lying next to a vintage shoulder video camera seen from the side, its lens pointing away; a faint beam of light falls across them as if from a projector. No people, no screens with images. Vermilion: one small standby light on the camera. |

## 4. 생성 기록
| 날짜 | 그림 | 도구 | 결과 |
| --- | --- | --- | --- |
| 2026-11-30 | 3장 모두 | ChatGPT 이미지 생성, `bg-r1` 을 화풍 참고로 | 채택. 원본 [round-intro/](round-intro/). 3색, 글자, 사람, 단서 물건 없음, 아래 약 40% 비어 있음. R3 테이프는 VHS 모양(이름표 빈칸)으로 나와 외장 드라이브와 헷갈리지 않음 |

처리: [scripts/art/background.py](../../scripts/art/background.py) 로 줄이지 않고 가장자리만 녹임. 화면에는 `GameImage` 전체 보이기, 위 기준(`50% 0%`)으로 붙여 아래 빈 곳에 글과 버튼이 온다
