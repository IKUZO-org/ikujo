# 온보딩 4장에 그림 넣기, 진행 안 됨 재현

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/fix-196-onboarding |
| 이슈 | #196 (진행 안 됨은 #200 으로 이어감) |
| 문서 번호 | FR-002, FR-091, S-01, S-13, DESIGN.md §3 |

## 할 일
플레이테스트 3차 2회 5번. 온보딩 4장의 빈 그래픽 자리에 그림을 넣고, "온보딩 진행이 안 됨"을 재현한다.

## 한 일
- `src/components/settings.tsx`: 온보딩 장마다 그래픽. 새로 뽑지 않고 게임 그림을 다시 씀 (1장 밤의 섬 `assigning`, 2장 인물 큰 그림 `char-writer`, 3장 추리 힌트가 안 되는 폰 단서 `clue-r-phone`, 4장 인물 썸네일 6장 격자). 처음 연 사람, 설정에서 다시 보기 둘 다
- `tests/onboarding-images.test.ts`: 장마다 그래픽이 있고 그림 파일이 있는지
- "진행 안 됨" 재현 시도: 로컬에서 앱을 띄우고(진짜 키 없이 가짜 공개 주소로 홈만) 브라우저 자동화로 눌러 봄. 처음 연 사람(데스크톱, 아이폰 크기 터치, 360×640 터치), 홈 → 설정 → 다시 보기 모두 정상. 게임 안 설정 경로는 DB가 필요해 못 해 봄
- 재현이 안 돼 버그는 새 이슈 #200 으로 남김 (PR 검사가 Closes 를 요구해 #196 은 이 PR로 닫힘)

## 프롬프트 요약
1. #196 시작
2. A안: 그림만 이번 PR, 진행 안 됨은 테스트한 분께 물어본 뒤 이어서. PR 올리기

## 사용한 skill
- worklog: 이 기록 형식
- 에이전트, MCP: 없음 (재현은 Python Playwright, 로컬 next dev)

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 26개 파일, 229개 테스트 통과 (새 테스트 4개)
- 로컬 앱에서 390×844, 360×640 으로 온보딩 4장을 찍어 그림이 나오는 것 확인. 확인용 로컬 서버는 끔

## 남은 일
- #200: 테스트한 분께 막힌 경로, 증상, 폰을 물어보고 재현
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 60 · 출력 16.0k · 캐시 쓰기 27.8k · 캐시 읽기 17.8M |
| 메시지 | 27 (메인 27, 서브에이전트 0) |
| 모델 | claude-opus-5-5 27 |
| 사용률 | 5시간 0% → 4% · 주간 0% → 3% |
| 많이 쓴 도구 | Bash 22, ToolSearch 2, Write 2, TaskStop 2, Read 1 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/fix-196-onboarding","issue":196,"sessions":1,"messages":27,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":60,"output":15975,"cacheWrite":27846,"cacheRead":17820247},"costUSD":null,"where":{"main":{"messages":27,"output":15975},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":27,"output":15975}},"tools":{"Bash":22,"ToolSearch":2,"Write":2,"TaskStop":2,"Read":1},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":4},"seven_day":{"from":0,"to":3}}} -->
