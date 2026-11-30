# 인물 그림 프롬프트

무엇에 쓰나: 인물 6명 일러스트(ChatGPT 이미지 생성). 원본은 [docs/art/characters.md](../docs/art/characters.md), 이슈 #87, 담당 상경(작업 기록 폴더 eosangkyung-jpg).

## 프롬프트 구조
인물 6명이 한 문서에 있다: fav, villain, athlete, writer, influencer, medic. 블록 순서는 인물(체형, 머리, 옷, 자세, 배경), 공통 스타일, 공통 틀, 금지(`Avoid:`)다. 도구가 앞쪽 내용을 더 중요하게 봐서 인물 차이를 맨 앞에 둔다. 전문은 원본 1번에 있다. 핵심 부분만 인용한다.

```text
Style: mid-century graphic noir illustration, 1950s-60s modernist poster design with film-noir chiaroscuro. Flat geometric color shapes, hard-edged light and shadow ... The face is mostly a smooth flat ivory shape ... No drawn eyes, nose, lips or facial outlines. Calm, neutral, unreadable.
Frame: vertical 2:3, waist-up, one person only, gender left ambiguous ... Vermilion appears in one clothing detail only ... covering about 3% of the image (never more than 5%)
```

## 버전과 바꾼 이유
생성 기록(원본 6번)과 바꾼 기록(원본 7번)에서 정리했다. 날짜는 모두 2026-11-27. 도구는 모두 ChatGPT 이미지 생성, 크레딧 0(플랜 포함).

| 버전 | 무엇 | 바꾼 이유 (원본 기록) |
| --- | --- | --- |
| 시험 v1 (fav) | 그림자를 청록으로 | 영상(검정, 아이보리, 레드 3색)과 달라 보임 |
| 시험 v2 (fav) | 그림자 검정, 청록은 벽에 옅게 | 밝은 면이 베이지로 누렇게 나옴 |
| 시험 v3 (fav) | 밝은 면 아이보리, 질감은 영상 `{STYLE}` 말로 | 톤은 맞지만 얼굴이 완전히 비어 보임. 눈썹 아래 옅은 그림자, 그늘진 뺨과 턱만 두는 안으로 고침 |
| B안 | 영상 톤 | A안(청록 그림자)과 비교하려고 뽑음. 팀에 물어 A안으로 정함 (CQ-4) |
| 인물 v1 (A안) | 6명 | 인플루언서 배경이 평평한 원이라 후광처럼 보임: 야자잎 그림자로. 의료 담당은 특징이 약하고 악역과 머리가 비슷함: 청진기, V넥 스크럽, 몸 방향 오른쪽 3/4 |
| 인물 v2 | 6명 | 레드가 인물마다 0 ~ 0.9%로 작고 고르지 않음. 악역이 가장 어두움(검정 약 73%, 다른 인물 60 ~ 65%). 일부는 몸 방향이 프롬프트와 다름 |
| 인물 v3 확정 | 6명 | 레드 자리를 넓게(깃, 띠, 소매 줄) 바꿔 약 3%로 맞추고, 악역 코트를 검정이 아닌 중간 톤으로. 결과 레드는 근사 0.7 ~ 4.4%, 검정은 약 53 ~ 63% |

프롬프트를 다시 쓴 다른 이유(바꾼 기록 표): 6명이 같은 곳을 보는 것 같아 몸 방향을 인물마다 다르게 했고(왼쪽 3/4 둘, 오른쪽 3/4 하나, 옆모습 둘, 정면 하나), 비슷해 보이지 않게 체형, 머리, 옷 구조, 손동작을 달리했다. 모델 이름과 시드는 기록 없음("GPT 이미지"까지만 적혀 있다).

커밋: e64ae02, 376ac7f, fc51a2f, e584e0a, c6da304 (모두 상경, #87).

## 그 밖의 그림 프롬프트
| 문서 | 무엇 | 이슈 | 담당 |
| --- | --- | --- | --- |
| [docs/art/clues.md](../docs/art/clues.md) | 단서 그림 (25장으로 묶음) | #157, #190 | 상경 |
| [docs/art/rounds.md](../docs/art/rounds.md) | 라운드 배경과 배정 대기 그림 | #159 | 상경 |
| [docs/art/news-ghost.md](../docs/art/news-ghost.md) | 긴급 속보, 유령 모드 그림 | #158 | 상경 |
| [docs/art/key-visual.md](../docs/art/key-visual.md) | 홈 키 비주얼 | #126 | 상경 |

유령 그림 v1에서 v2: 1차는 벽 그림자가 모자 없는 머리와 어깨로 읽혀 "검은 볼캡 실루엣" 특징과 어긋날 수 있었고(BR-006) 바닥 양옆에 레드 선도 생겼다. 그림자 대신 흔적(살짝 열린 문, 가로 흐림 자국)으로 프롬프트를 고쳐 2차를 채택했다 (news-ghost.md 생성 기록).
