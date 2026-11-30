# 프리뷰 배포 환경: 프리뷰 DB, 짧은 단계 시간

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/feat-152-preview-env |
| 이슈 | #152 |
| 문서 번호 | NFR-001, FR-042, OQ-007 |

## 할 일
프리뷰 배포가 500 없이 열리고 프로덕션 DB 와 나뉘게 하고, 프리뷰에서는 단계 시간을 짧게 돌려 한 판을 끝까지 확인할 수 있게 한다. 원격 DB 둘과 확인 방법을 ARCHITECTURE.md 에 적는다.

## 한 일
- 코드 밖 설정
  - 프리뷰 전용 Supabase 프로젝트 `ikujo-preview` (서울, 무료). 익명 로그인 켬, 익명 로그인 제한을 측정에 맞게 올림
  - 새 표 자동 권한, 자동 RLS 는 끔. 프로덕션과 같게 두고 권한은 011, RLS 는 002 가 준다
  - 마이그레이션 001\~011 을 손으로 적용. 적용 뒤 목록이 프로덕션과 같음
  - Vercel Preview 환경(브랜치 지정 없이)에만 Supabase 값 4개. service role 키는 Sensitive
- `src/server/phase.ts`: 짧은 시간표(intro 1분, secret 40초, r1\~r3 1분 30초, vote 45초, revote 30초)를 두고 `endsAtFor` 가 고른다. `VERCEL_ENV=preview` 이거나 `PHASE_TIME=short` 이면 짧게, `VERCEL_ENV=production` 이면 항상 원래 시간
  - 시간 값은 영상 길이(V-01 39초, V-02 10초, V-03 11초)와 남은 1분, 10초 알림을 기준으로 정함
- `src/server/rooms/core.ts`: 판 시작 때 따로 계산하던 intro 3분(`INTRO_MS`)을 지우고 `endsAtFor("intro")` 를 쓴다. 마감 시각 계산은 이제 `endsAtFor` 한 곳
- `tests/phase.test.ts`: preview 면 짧음 / production + `PHASE_TIME=short` 면 원래 / `PHASE_TIME=short` 만 있으면 짧음, 3개
- `vitest.config.mts`: 셸 환경 변수와 상관없이 기존 테스트가 원래 시간으로 돌게 두 값을 비운다
- `.env.example`: `PHASE_TIME` 이름만 추가 (로컬 전용)
- `ARCHITECTURE.md` §4: 원격 DB 둘(프로덕션, 프리뷰)과 배포 대응, 마이그레이션은 프리뷰 먼저 손으로, `pg_cron` 과 익명 로그인. §5: 2초 확인은 머지 전 로컬, 머지 뒤 `develop` 프리뷰, 프리뷰 단계 시간, 원래 시간 확인 위치, 로컬 `PHASE_TIME=short`

## 프롬프트 요약
1. 프리뷰 배포 500 을 해결하되 프로덕션 DB 는 같이 쓰지 않는다. 프리뷰 전용 Supabase 를 만든다
2. 마이그레이션은 자동화하지 않고 손으로 적용한다. 새 마이그레이션은 프리뷰 먼저
3. 설정만 하지 말고 ARCHITECTURE.md 에 원격 DB 둘과 마이그레이션 순서를 적는다
4. Vercel 값은 Preview 환경 전체(`develop` 포함)에 넣는다
5. 프리뷰에서는 단계 시간을 항상 짧게. 사람이 직접 할 때와 스크립트로 돌릴 때 모두
6. 따로 환경 변수를 두지 않고 `VERCEL_ENV` 로 판단하고, 로컬만 `PHASE_TIME=short` 로 켠다. 원래 시간을 고르는 기능은 이번에 넣지 않는다
7. 짧은 시간 작업을 따로 이슈로 나누지 않고 #152 에 합친다 (PO 확인)
8. 단계별 짧은 시간 값을 정한다
9. 코드 작업은 이슈 6, 7번만. 커밋은 하되 push 와 GitHub 기록은 하지 않는다
10. 테스트 정리와 주석 정리 결과에서 고른 것만 반영한다: 겹치는 테스트 하나를 `PHASE_TIME=short` 만 있는 경우로 바꾸고, 주석에서 누가 확인했는지와 폴더로 알 수 있는 말을 뺀다
11. DB 테스트를 돌리고 실패가 이 브랜치 탓인지 develop 과 비교한다
12. 프리뷰 확인은 `develop` 고정 주소에서 손으로만 한다. PR 프리뷰와 bypass 는 쓰지 않고, 자동 스크립트는 로컬에서 돌린다

## 사용한 skill
- worklog: 이 기록
- Orca orchestration: 코드와 문서 작업을 워커에게 맡김
- ponytail-review 에이전트: 변경 리뷰. 반영: 기존 테스트가 셸의 `PHASE_TIME` 에 흔들리지 않게 vitest env 고정, 테스트의 겹친 `start` 제거, 프리뷰에서 끝 무렵 배경음(남은 3분)이 처음부터 나는 점과 production 판단 기준을 ARCHITECTURE 에 적음
- test-pruner 에이전트: 테스트 정리. "둘 다 없으면 원래 시간"이 기존 테스트와 겹쳐 `PHASE_TIME=short` 만 있는 경우로 바꿈
- comment-reviewer 에이전트: 주석 정리. 지울 주석 없음, 두 곳 문장을 줄임

## 확인
- `npm run typecheck && npm run lint && npm test` → 통과 (19 파일, 202 테스트)
- `PHASE_TIME=short npx vitest run` → 202 통과
- `npm run test:db` → 51개 중 48개 통과. 실패 3개(`tests/db/phase.test.ts` r1, r3 공용 단서 2개, `tests/db/reveal.test.ts` 투표 중 나감 해설 1개)는 `origin/develop` 에서도 똑같이 실패해 이 브랜치와 상관없음 (시나리오 3판 뒤 기대값으로 보임)
- 프리뷰 DB 마이그레이션 목록 → 001\~011 이 Local, Remote 모두 있음
- 로컬 `PHASE_TIME=short` 로 창 4개, 짧은 시간 한 판 → 안 함
- `develop` 프리뷰에서 방 만들기\~시작, 프리뷰 DB 에만 방이 생기는지 → 안 함
- 머지 뒤 `develop` 프리뷰가 짧은 시간으로 도는지 → 안 함

## 남은 일
- 머지 뒤 `develop` 프리뷰에서 짧은 시간으로 한 판 끝까지, 프로덕션은 원래 시간인지 확인 (이슈 끝났다고 보는 기준)
- `test:db` 실패 3개: 시나리오 3판에 맞게 DB 테스트 기대값 고치기 (따로)
- 새 마이그레이션이 생기면 프리뷰 DB, 프로덕션 DB 순서로 손으로 적용
- 무료 프로젝트는 1주일 동안 안 쓰면 일시 정지됨
- 원래 시간을 프리뷰에서 고르는 기능은 필요해지면 따로 (마이그레이션 필요)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 80 · 출력 16.4k · 캐시 쓰기 110.1k · 캐시 읽기 2.9M |
| 메시지 | 35 (메인 29, 서브에이전트 6) |
| 모델 | claude-opus-5-5 35 |
| 사용률 | 5시간 6% → 8% · 주간 21% → 21% |
| 많이 쓴 도구 | Bash 28, SubagentHandback 1, Agent 1, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1 |

<!-- usage {"branch":"uyeon0/feat-152-preview-env","issue":152,"sessions":1,"messages":35,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":80,"output":16414,"cacheWrite":110056,"cacheRead":2871985},"costUSD":null,"where":{"main":{"messages":29,"output":12929},"subagent":{"messages":6,"output":3485}},"models":{"claude-opus-5-5":{"messages":35,"output":16414}},"tools":{"Bash":28,"SubagentHandback":1,"Agent":1,"Skill":1},"skills":{"worklog":1},"agents":{"ponytail-review":1},"rate":{"five_hour":{"from":6,"to":8},"seven_day":{"from":21,"to":21}}} -->
