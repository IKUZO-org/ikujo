# 영상 생성 프롬프트

무엇에 쓰나: 오프닝, 라운드, 해설 영상(V-01 ~ V-12)의 콘티와 영상 생성 프롬프트. 원본은 [docs/video/RULES.md](../docs/video/RULES.md), [docs/video/PLAN.md](../docs/video/PLAN.md), [docs/video/storyboards/](../docs/video/storyboards/). 담당 kwonji1238-web (커밋 이름 ji_o_2는 같은 이메일).

## 프롬프트 규칙 (RULES.md 5번)
| 항목 | 내용 |
| --- | --- |
| 구조 | 공통 스타일 블록 + 피사체 + 동작 + 장소 + 카메라 + 빛과 색 + 분위기 + 화면비와 길이 + 금지 |
| 한 프롬프트 | 한 컷, 한 동작 |
| 글자 | 영상 모델이 글자를 깨뜨려서 기본은 비워 두고 앱이나 후편집에서 얹는다. 예외는 V-01 C-02, C-04 (지영 결정으로 이미지 안에 넣음) |
| 언어 | 프롬프트 본문은 영어, 의도 주석은 한국어 |
| 다시 만들 때 | 바뀐 점만 적고 버전을 올린다. 도구, 모델, 크레딧을 콘티에 남긴다 |
| 도구 | Higgsfield. 영상 Seedance 2.5, 그림 GPT Image 2.6 (V-01 콘티 기록) |

공통 스타일 `{STYLE}` 핵심 (원본 [V-01.md](../docs/video/storyboards/V-01.md) 1번, 전문은 원본):

```text
Mid-Century Graphic Noir, key art for a fictional island survival TV finale. Flat, high-contrast graphic shapes with fine film grain and a subtle halftone texture. Strict limited palette: near-black #0B0B0B, ivory #F2EBDC, and vermilion red #BF3026 as the only accent.
```

컷 프롬프트 예 (V-01 C-03):

```text
{STYLE} Static wide shot of an empty wooden pier at night. The lights of a single boat recede into rough dark water in the distance while waves rise. No people on the pier. 5 seconds, 9:16.
```

## 판 변경 (v1에서 v2로)
| 영상 | v1 | v2 | 바꾼 이유 | 근거 |
| --- | --- | --- | --- | --- |
| V-01 오프닝 | 합본 `V-01_opening_v1.mp4` 51.08초 | `v-01.mp4` 39.33초 | 길이를 줄이려고 ffmpeg로 편집: C-01 섬 확대를 3초 안에, C-04 가운데 3초를 1초로, C-06은 불이 꺼진 뒤 1.5초만 두고 넘김, C-07 복도를 2초로. 정전 소리는 묵직한 스위치 소리로 바꿈. 지영 요청, 크레딧 0 | 커밋 225db65 (#43), [V-01.md](../docs/video/storyboards/V-01.md) 편집 기록 |
| V-02 R2 편집본 | 드론 컷, 미션 타이틀 「CLIFF ROPE」, 방송 테두리만 있는 내려가는 장면, 페이드 아웃 | 편집툴 화면으로 바꿈: 화면 위, 왼쪽, 오른쪽은 편집본, 604px부터 아래는 눈금, 썸네일 줄, 파형, 고정 재생 헤드. 타이틀 자막과 방송 테두리를 뺌 | PR 본문에 바꾼 이유 문장은 없다. 콘티에는 편집툴이 편집된 영상임을 알린다는 설명과, 잘라 낸 자리를 표시하면 R3 반전을 미리 알리는 단서가 되므로 썸네일을 빈틈 없이 붙였다는 설명이 있다. 생성 없이 편집만, 크레딧 0 | 커밋 13ef618 (#84), 2fce6e3 (#94, #96), [V-02.md](../docs/video/storyboards/V-02.md) |
| V-02 끝 | 8 ~ 10초에 검게 페이드 아웃 | 페이드 없이 마지막 장면에서 멈춘 채 끝남 | 영상 끝부분이 까매지는 것을 없애 달라는 요청. 소리 페이드는 그대로. 새 생성 없음 | 커밋 36473e6 (#192), [작업 기록](../docs/work/kwonji1238-web/2026-11-30-v02-no-fade.md) |
| V-03 R3 원본 | 손 클로즈업 뒤 바로 이어짐 7.8초 | 손 클로즈업 다음에 V-02 드론 컷 앞 3초를 넣고, 녹화 표시에 배터리 아이콘과 십자를 더함. 10.8초 | 이유 문장: 기록 없음 (PR에 무엇을 바꿨는지만 있다) | 커밋 5b0f6d2 (#104, #105) |
| V-09 과거 사고 재현 | 녹화 테두리와 REC 점이 있음. 구경꾼이 안전 구간 안에 있지 않았다는 점은 PR 본문의 보정 설명에서 읽은 것 | 장면을 아래로 50px 내리고 맨 위 50px는 빛 번짐과 질감으로 이어 그림. 녹화 표시 뺌 | 영상 안전 구간 기준(필수 y 235 ~ 619, 연출 y 127 ~ 727, 480x854 기준)을 RULES에 새로 적고 구경꾼이 구간 안에 들어오게 함. 앱이 영상을 통째로 보이게(contain) 넣는 기준이고 나중에 cover로 바뀔 수 있어서 | 커밋 fae72e9 (#102, #103) |
| V-01 Cut 4 (스토리보드) | 무인도 배경, 후편집 글자 | 책상 위 폰을 내려다보는 구도, 말풍선 글자를 이미지 안에 | 지영 요청. 아래 작업 기록 참고 | [작업 기록](../docs/work/kwonji1238-web/2026-11-26-v01-opening-storyboard.md) |

V-01의 "v1"이 어느 판인지 콘티에는 합본 `V-01_opening_v1.mp4` 하나만 나온다. V-02 PR의 "v1, v2"는 로컬 파일 이름(`V-02_editor_v1.mp4`, `V-02_editor_v2.mp4`)이다. 그 파일은 레포에 없다.

## 생성 기록
| 영상 | 기록 |
| --- | --- |
| V-01 | Seedance 2.5, A컷 24초 72 크레딧, B컷 27초 81 크레딧, 480p, 24fps. 이미지 12장, 견적 약 12 크레딧. 시드는 도구가 알려 주지 않음 |
| V-02 C-01 | Seedance 2.5, 5초, 15 크레딧. 나머지 컷은 V-09에서 재사용, 생성 없음 |
| 그 밖의 영상 (V-03 ~ V-12) | 컷별 프롬프트는 각 콘티 파일 2번 표. 크레딧 합계는 기록 없음 |
