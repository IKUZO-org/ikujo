# 게임을 마치고 홈으로 오면 로고 2초, 빈 입력 칸

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/fix-168-home-reset |
| 이슈 | #168 |
| 문서 번호 | S-02 홈, S-12 해설 10번(홈으로), #146 랜딩 |

## 할 일
해설의 "홈으로"를 누르면 로고 2초 뒤 방 코드가 빈 홈이 보이게 한다 (플레이테스트 3, 23번).

## 한 일
- `src/components/splash.tsx`: "한 번 보여 줬는지"를 담던 모듈 변수를, 구독할 수 있는 값(`useSyncExternalStore`)으로 바꿈. 캐시에 숨어 있던 홈이 다시 보일 때도 이 값을 새로 읽음. `showSplashOnNextHome()` 를 더함. 사라지는 도중에 홈을 떠나면 cleanup 에서 fade 상태를 되돌림
- `src/app/home-view.tsx`: cacheComponents 로 남던 코드 입력 칸과 오류 문구를, 홈이 숨겨질 때 effect cleanup 에서 비움
- `src/app/(game)/room/[code]/reveal.tsx`: "홈으로"에서 이동하기 직전에 `showSplashOnNextHome()` 를 부름 (방장, 참가자 같음)
- 로고가 나오는 동안 홈을 미리 받아 두는 동작(QA #136)과 방 링크로 들어올 때 로고를 안 띄우는 동작은 그대로 둠

## 프롬프트 요약
1. 플레이테스트 3 피드백 23번: 게임이 끝나고 홈으로 오면 방 코드가 남아 있고 로고가 안 나옴
2. 홈으로 돌아올 때도 로고 2초를 보여 줌. 로고는 해설 끝 "홈으로"에서만 띄우고, 다른 길로 홈에 오는 것은 `제안`으로 남김
3. comment-reviewer 지적 중 2곳(reveal.tsx 줄 주석, home-view.tsx 머리 주석)을 고침
4. 네 이슈(#168, #169, #172, #174)를 워커에게 동시에 맡기고, 화면은 워커 스크린샷으로 확인


## 사용한 skill
- Orca orchestration: 코드 작업을 워커에게 맡김
- worklog: 이 기록을 씀
- 에이전트 ponytail-review: 변경을 리뷰함. 지적 2건을 반영함 (fade 도중 떠날 때 투명한 막이 남는 문제를 고침, 주석을 실제 동작에 맞춤)
- 에이전트 comment-reviewer: 주석 목록을 받아 2곳 반영 (reveal.tsx 줄 주석 지움, home-view.tsx 머리 주석을 사실만 남김)
- test-pruner: 바뀐 테스트가 없어 돌리지 않음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 23개 파일, 214개 테스트 통과
- 390×844, 360×640 스크린샷(4명 짧은 판, 13장) → 처음 켤 때 로고 2초 뒤 홈, 방장과 참가자 모두 "홈으로" 뒤 로고 2초가 다시 뜨고 방 코드 칸이 빈 값, 오류 문구 없음 (cacheComponents 에서 숨겨질 때 비우는 것 확인), 깨짐 없음

## 남은 일
- `제안`: 대기실에서 나가기 등 다른 길로 홈에 올 때는 지금처럼 로고를 띄우지 않음. 띄울지는 PO 가 정함
- 방 링크로 바로 들어와 홈을 한 번도 거치지 않은 사람은, 나중에 처음 홈에 올 때 로고가 한 번 뜸 (예전과 같음)
- 실기기에서 한 판 끝까지 진행해 확인 (머지 뒤 develop 프리뷰)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 90 · 출력 23.0k · 캐시 쓰기 132.8k · 캐시 읽기 3.6M |
| 메시지 | 39 (메인 35, 서브에이전트 4) |
| 모델 | claude-opus-5-5 39 |
| 사용률 | 5시간 13% → 22% · 주간 24% → 25% |
| 많이 쓴 도구 | Bash 27, Read 7, SubagentHandback 2, Agent 2, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/fix-168-home-reset","issue":168,"sessions":1,"messages":39,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":90,"output":22964,"cacheWrite":132782,"cacheRead":3592496},"costUSD":null,"where":{"main":{"messages":35,"output":19579},"subagent":{"messages":4,"output":3385}},"models":{"claude-opus-5-5":{"messages":39,"output":22964}},"tools":{"Bash":27,"SubagentHandback":2,"Agent":2,"Skill":1,"Read":7},"skills":{"worklog":1},"agents":{"ponytail-review":1,"comment-reviewer":1},"rate":{"five_hour":{"from":13,"to":22},"seven_day":{"from":24,"to":25}}} -->
