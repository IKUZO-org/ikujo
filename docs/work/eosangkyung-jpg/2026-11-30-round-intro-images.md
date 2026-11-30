# 라운드 전 안내 화면 그림 3장

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-228-round-intro-images |
| 이슈 | #228 |
| 문서 번호 | S-09, FR-081, ART.md §5, §6, §11, #184, #215 |

## 할 일
라운드 전 안내 화면(r1i~r3i)에 라운드마다 전용 그림을 넣는다. 팀 회의에서 넣기로 정함 (#215 의 "배경 없이 두기"를 바꿈).

## 한 일
- `docs/art/round-intro.md`: 장면(장소에 "들어가기 직전"), 지킬 것(글자, 사람, 단서 물건 없음, 아래 40% 비우기), 프롬프트(`bg-r1` 을 화풍 참고로), 생성 기록
- `public/images/intro-r1.webp`(숙소 창), `intro-r2.webp`(편집실 문), `intro-r3.webp`(테이프와 캠코더): 3색, 가장자리만 처리. 원본 `docs/art/round-intro/`
- `round-intro.tsx`: 그래픽에 라운드 번호로 그림, 전체 보이기 + 위 기준. 주석의 "배경은 보여 주지 않는다"를 고침
- `tests/round-intro-images.test.ts`

## 프롬프트 요약
1. 이미지 작업 더 필요한 곳과 확인 방법 → 화면별 그래픽 점검
2. 각 라운드 대기실 이미지가 필요하다 → 라운드 전 안내 화면으로 이해, 장면 3개 제안
3. 그렇게 진행, 그림은 팀 회의로 넣기로 정함 → 이슈 #228, 프롬프트
4. 세 장 넣은 폴더 → 검수, 처리, 붙이기, PR

## 사용한 skill
- worklog: 이 기록 형식
- 에이전트, MCP: 없음 (그림 처리는 Python Pillow)
- 그림 생성: 사용자가 ChatGPT 이미지 생성으로 직접 뽑음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 30개 파일, 239개 테스트 통과 (새 테스트 4개)
- 실제 게임 화면은 안 띄움 (라운드까지 4명과 DB 필요). 그림 아래 약 40%가 비어 있어 글과 버튼이 그 위에 오도록 위 기준으로 붙임

## 남은 일
- 실제 폰(390×844, 360×640)에서 안내 화면의 그림과 사건 두 줄, 버튼이 겹치지 않는지 확인 (리뷰 때)
- ART.md §10 만들 목록에 안내 화면 그림 줄 추가 (다음 규칙 문서 정리 때)
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 16 · 출력 6.9k · 캐시 쓰기 8.0k · 캐시 읽기 5.3M |
| 메시지 | 7 (메인 7, 서브에이전트 0) |
| 모델 | claude-opus-5-5 7 |
| 사용률 | 5시간 0% → 9% · 주간 0% → 4% |
| 많이 쓴 도구 | Bash 5, Read 1 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-228-round-intro-images","issue":228,"sessions":1,"messages":7,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":16,"output":6902,"cacheWrite":7950,"cacheRead":5345487},"costUSD":null,"where":{"main":{"messages":7,"output":6902},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":7,"output":6902}},"tools":{"Bash":5,"Read":1},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":9},"seven_day":{"from":0,"to":4}}} -->
