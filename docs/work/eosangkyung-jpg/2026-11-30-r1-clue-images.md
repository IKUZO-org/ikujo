# R1 단서 그림 따로 만들기: 미션 영상, 단체 사진, 섬 약도 이름

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-190-r1-clue-images |
| 이슈 | #190 |
| 문서 번호 | FR-081, NFR-007, BR-006, S-09, ART.md §6, §8, §12, docs/art/clues.md, 단계 3 |

## 할 일
R1 공용 단서 세 장(c-r1-02 미션 영상, c-r1-14 단체 사진, c-r1-18 섬 약도)의 그림을 따로 만든다. 지금은 두 장이 공용 `r-photo` 를 같이 쓰고, 약도에는 장소 이름이 없다.

## 한 일
- `public/images/clue-o-mission-video.webp`: 젖은 바위에서 미끄러지는 오른발 클로즈업, 3색 + 녹화 테두리, REC 점 (ART.md §12). 생성 원본은 발끝이 왼쪽이라 왼발로 읽혀 좌우로 뒤집음 (단서 글은 오른쪽 발목, 범인 특징 "오른쪽 다리를 저는 걸음"과 헷갈리지 않게)
- `public/images/clue-o-group-photo.webp`: 저녁 식탁 위 단체 사진. 원본은 6명이 또렷하고 머리가 맨머리라 단서 글(차민혁, 김태오 검은 볼캡)과 어긋나서, 사진 안쪽만 중간 정도로 흐려 인원과 머리 모양을 지움 (BR-006)
- `public/images/clue-o-island-map.webp`: 이름표 7개(본관·편집실, 발전기실 2분, 작가 숙소, PD 숙소, 출연자 숙소 3분, 의무실 4분, 선착장 5분)를 얹고 위아래 빈 어둠을 잘라 1024×890. 걸리는 분과 그림 속 길이 맞게 배치
- `scripts/art/map-labels.py`: 약도 이름표 도구. 이름표 없는 원본은 `docs/art/clues/o-island-map-base.webp`
- `docs/art/clues/`: 생성 원본 2장
- `src/lib/clue-image.ts`: c-r1-02 → `o-mission-video`, c-r1-14 → `o-group-photo`, `r-photo` 는 c-r1-16 만. 그림 25장
- `tests/clue-image.test.ts`: 그림 수 25장
- `docs/art/clues.md`: 연결표, 생성 기록

## 프롬프트 요약
1. R1 미션 영상, 단체 사진, 섬 약도 그림을 만들어야 할 것 같다 → 세 장의 처리 방법과 단체 사진의 위험(인원, 볼캡) 설명
2. 승인 → 이슈 #190, 프롬프트 두 개, 약도 이름 얹기
3. 두 장 뽑아 넣음 → 미션 영상은 좌우 뒤집기, 단체 사진은 사진 속 흐리기 제안
4. 승인 → 흐리기 세 단계 중 가운데로 처리, 연결표와 테스트 수정
5. pull 먼저 → 받을 것 없음, 팀원 머지(#182 단서 시트에 그림 미연결, #183 배경 전체) 알림
6. 플레이테스트 메모 16개 중 맡은 9개 정리, 이슈 #194~#196 생성
7. #190 PR 했는지 → 이 기록, 커밋, PR

## 사용한 skill
- worklog: 이 기록 (이번에는 형식을 따라 직접 씀)
- 에이전트, MCP: 없음 (그림 처리는 Python Pillow)
- 그림 생성: 사용자가 ChatGPT 이미지 생성으로 직접 뽑음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 25개 파일, 225개 테스트 통과
- 그림: 두 장 모두 안전 상자에 맞춰 0.86배, 약도 이름표는 그래픽 영역 358×330에서 약 13px
- 앱 화면에서는 확인 못 함: 단서 시트가 아직 `clueImage` 를 쓰지 않음 (#194)

## 남은 일
- 단서 그림을 시트에 붙이기 (#194)
- 약도 이름표 글꼴은 맑은 고딕 굵게. Pretendard 파일이 있으면 바꿀 수 있음
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 92 · 출력 31.9k · 캐시 쓰기 47.9k · 캐시 읽기 22.4M |
| 메시지 | 38 (메인 38, 서브에이전트 0) |
| 모델 | claude-opus-5-5 38 |
| 사용률 | 5시간 0% → 1% · 주간 0% → 2% |
| 많이 쓴 도구 | Bash 24, Read 9, Write 1 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-190-r1-clue-images","issue":190,"sessions":1,"messages":38,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":92,"output":31882,"cacheWrite":47930,"cacheRead":22405149},"costUSD":null,"where":{"main":{"messages":38,"output":31882},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":38,"output":31882}},"tools":{"Read":9,"Bash":24,"Write":1},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":1},"seven_day":{"from":0,"to":2}}} -->
