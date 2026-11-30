# 해설 "그날 밤", "3주 차 사고의 진실"을 순서대로 읽히게 정리

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @roohyeon |
| 브랜치 | roohyeon/fix-214-night-timeline |
| 이슈 | #214 |
| 문서 번호 | 단계 9, S-12 카드 4, 7, FR-070, PRD §28.2 |

## 할 일
해설 카드 "그날 밤"(카드 4)과 "3주 차 사고의 진실"(카드 7)을 순서대로 읽기 쉽게 정리한다.

## 한 일
- `src/app/(game)/room/[code]/reveal.tsx` 그날 밤: 줄마다 `시각 + 글` 을 가운데 정렬 카드로 이어 붙이던 것을 순서 목록 `Steps` 로 바꿨다. 왼쪽 점과 세로선으로 잇고, 시각은 굵게 한 줄, 사건 글은 그 아래(여러 줄 그대로). 한 면(`--color-surface`) 안에 묶었다. 라운드 단서 타임라인(#182)처럼 타임라인만 왼쪽 정렬
- 3주 차 사고의 진실: 한 덩어리 글(`reveal.pastTruth`)을 줄로 나눠 첫 줄("3주 차 절벽 로프 미션")은 이름표(`Chip`), 나머지 다섯 문장은 같은 `Steps` 로 한 줄씩 잇는다 (`PastTruth`)
- 이슈 #214 를 두 카드로 넓혀 제목과 본문을 고쳤다
- 시나리오 `timeline` 의 순서와 글은 바꾸지 않았다 (이미 시간 순). 시각이 `R2` 인 마지막 줄은 `timeLabel` 로 "라운드 2"로 보여 준다
- 작업 전에 `develop` 을 받아 최신(#211 포함)에서 브랜치를 땄다. PR #213 은 develop 과 충돌 없음(MERGEABLE)을 확인했다

## 프롬프트 요약
1. 해설 "그날 밤"을 시간 순으로 깔끔하게 정리해 달라
2. `git pull` 로 최신을 받아 충돌이 나지 않게 해 달라
3. "3주 차 사고의 진실"도 깔끔하게 정리해 달라
4. 그 카드 뒤 영상이 잘 안 보이는데 어떻게 하면 좋을지 물음 (방법 셋을 냈고, 일단 하지 않기로 함)
5. 여기까지 PR 을 올려 달라

## 사용한 skill
- worklog: 이 기록 (형식대로)
- 에이전트, MCP: 없음
- 도구: Playwright(파이썬, 설치된 Chrome)로 4인 한 판을 해설 "그날 밤" 카드까지 진행해 캡처, GitHub CLI 로 이슈 생성과 PR 상태 확인

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과 (경고 없음)
- `npm test` → 28개 파일, 234개 테스트 통과
- Playwright(로컬 Supabase, `PHASE_TIME=short`): "그날 밤" 카드에서 21:30 → 22:00 → 22:00~22:02 → 22:02~22:10 → 22:10 → 22:12 → 22:30 → 라운드 2 순서로 시각 아래 사건 글이 붙어 보임(8줄). "3주 차 사고의 진실"은 이름표 아래 5줄. 폭 360, 390(두 카드), 430(그날 밤) 에서 가로 스크롤 없음 (scrollWidth = 화면 폭)
- 실제 폰 기기 확인은 안 돌림

## 남은 일
- "3주 차 사고의 진실" 카드: 세로 영상 V-09 가 다섯 줄 글 뒤에 가려 위쪽 약 100px 만 보인다. 방법 후보: 영상이 끝난 뒤 글 보이기 / "자세히 보기" 시트 / 영상 칸 위에 고정. 사용자가 일단 보류함. 정하면 새 이슈로

## 세션 2 (2026-11-30)

### 할 일
PR #218 이 develop 과 충돌해 머지되지 않는 것을 확인하고 푼다.

### 한 일
- 원인: 그사이 develop 에 들어온 #217(#202 긴 글 왼쪽 정렬, `PrettyLines`)이 `reveal.tsx` 의 같은 곳(import 줄, 카드 7 "3주 차 사고의 진실" 본문)을 고쳤다
- `origin/develop` 을 브랜치에 합치고(merge, force push 없음) 두 변경을 살렸다: import 는 `Card, Chip, GameScreen, PrettyLines`, 카드 7 은 이 PR 의 `PastTruth` 를 남겼다
- #202 의 줄바꿈 방식에 맞춰 `Steps` 글을 `PrettyLines`(줄마다 `text-pretty`)로 그리고, `PastTruth` 의 줄이 하나뿐일 때는 #202 의 `LeftText` 를 쓰게 했다

### 프롬프트 요약
1. #218 PR 이 머지되지 않는 것 같으니 충돌을 확인해 달라

### 사용한 skill
- worklog: 이 기록에 세션 2 덧붙임
- 에이전트, MCP: 없음. GitHub CLI 로 PR 상태(`CONFLICTING`) 확인

### 확인
- 충돌 표시 남은 것 0개
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 29개 파일, 235개 테스트 통과
- 충돌을 푼 뒤 화면(Playwright) 다시 보기는 안 돌림

### 남은 일
- 세션 1 의 남은 일과 같음 (카드 7 영상 가림)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 74 · 출력 22.9k · 캐시 쓰기 39.6k · 캐시 읽기 7.5M |
| 메시지 | 33 (메인 33, 서브에이전트 0) |
| 모델 | claude-opus-5-5 33 |
| 사용률 | 5시간 0% → 4% · 주간 0% → 1% |
| 많이 쓴 도구 | Bash 23, Edit 11, Read 4, Write 1, AskUserQuestion 1 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"roohyeon/fix-214-night-timeline","issue":214,"sessions":1,"messages":33,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":74,"output":22887,"cacheWrite":39583,"cacheRead":7493660},"costUSD":null,"where":{"main":{"messages":33,"output":22887},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":33,"output":22887}},"tools":{"Bash":23,"Edit":11,"Read":4,"Write":1,"AskUserQuestion":1},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":4},"seven_day":{"from":0,"to":1}}} -->
