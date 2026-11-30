# R3 원본 영상 단서에 카메라 표시, 해설 카드에 그림 (범인, 투표 결과, 유령이 본 장면)

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-204-reveal-images (#199 위) |
| 이슈 | #204 |
| 문서 번호 | FR-071, FR-081, S-12, BR-006, ART.md §6, §12, docs/art/ghost-traits.md |

## 할 일
- R3 원본 영상 단서 그림에 카메라 원본 표시 (clue-image.ts 의 TODO)
- 해설 "범인" 카드에 인물 큰 그림, "투표 결과" 카드에 인물 썸네일
- 해설 "유령이 본 장면" 카드에 특징 그림 4장 (사용자가 만들기로 함, V-10 대신)

## 한 일
- `public/images/clue-r-original.webp`: 카메라 원본 표시(꺾쇠, REC 점, 배터리, 십자)를 V-03 과 같은 비율로 얹음. 단서 카드에서 전체 보이기
- `docs/art/ghost-traits.md`: 특징 그림 4장의 장면, 지킬 것, 프롬프트(`ghost-r2` 를 화풍 참고로), 생성 기록
- `public/images/trait-citrus.webp`, `trait-black-cap.webp`, `trait-limp.webp`, `trait-radio.webp`: 가장자리 처리만(안전 상자 안). 원본 `docs/art/ghost-traits/`
- `src/lib/trait-image.ts`: 특징 글 → 그림. 시나리오 파일 전체를 브라우저에 싣지 않으려고 글과 그림만 둠
- `reveal.tsx`: 카드에 `image` 추가(영상이 없는 카드의 그래픽). 범인 카드 = 인물 큰 그림(범인 전용 그림 아님), 유령이 본 장면 = 특징 그림, 투표 결과 줄 양끝에 32px 썸네일
- `round.tsx`: R3 원본 단서는 전체 보이기
- `tests/trait-image.test.ts`: 시나리오 특징 글마다 그림 파일이 있는지

## 프롬프트 요약
1. 오늘 할 것부터 다 하기 → 메시지 초안, 이슈 #203, #204, 규칙 문서 PR
2. 온보딩은 다 같이 확인, 우연과 맞추기는 보류, 그림 옵션은 지영도 앎, 유령이 본 장면 그림은 직접 만들기 → 프롬프트 4개
3. 네 장 뽑아 넣음 → 검수, 처리, 카드 연결, PR

## 사용한 skill
- worklog: 이 기록 형식
- 에이전트, MCP: 없음 (그림 처리는 Python Pillow)
- 그림 생성: 사용자가 ChatGPT 이미지 생성으로 직접 뽑음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 27개 파일, 230개 테스트 통과 (새 테스트 2개)
- 그림 5장 미리보기 확인. 실제 해설 화면은 안 띄움 (게임 끝까지 4명 필요)

## 남은 일
- 실제 폰에서 해설 범인, 투표 결과, 유령이 본 장면 카드 확인 (리뷰 때)
- `src/lib/clue-image.ts` 머리 주석이 #197 과 같은 줄을 고쳐, 나중에 머지되는 쪽이 주석 충돌을 풀어야 함
- ART.md §10 "유령이 본 장면" 상태는 #205 머지 뒤 갱신
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 22 · 출력 12.3k · 캐시 쓰기 14.5k · 캐시 읽기 7.1M |
| 메시지 | 10 (메인 10, 서브에이전트 0) |
| 모델 | claude-opus-5-5 10 |
| 사용률 | 5시간 0% → 5% · 주간 0% → 3% |
| 많이 쓴 도구 | Bash 8, Read 2 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-204-reveal-images","issue":204,"sessions":1,"messages":10,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":22,"output":12349,"cacheWrite":14516,"cacheRead":7069170},"costUSD":null,"where":{"main":{"messages":10,"output":12349},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":10,"output":12349}},"tools":{"Bash":8,"Read":2},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":5},"seven_day":{"from":0,"to":3}}} -->
- ART.md §10: 유령이 본 장면, 해설 카드 줄을 끝으로 갱신. develop 을 합치며 clue-image.ts 머리 주석 충돌을 풀었다 (#190 약도 이름표 + #204 카메라 표시)
