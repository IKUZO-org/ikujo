# 긴급 속보, 유령 모드 그림

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-158-news-ghost-images |
| 이슈 | #158 |
| 문서 번호 | FR-050, FR-080, FR-081, AC-050, BR-006, BR-008, D-029, S-10, S-14, ART.md §5~§7, §11, §12, 단계 3 |

## 할 일
플레이테스트 3의 9번(긴급 속보 이미지 필요), 10번(유령 이미지 없음). 비어 있던 두 화면의 그래픽 영역에 그림을 넣는다.

## 한 일
- `docs/art/news-ghost.md`: 두 그림의 장면, 지킬 것(누구인지 그리지 않음, 쓰러진 사람과 컵 없음, 그림자에 사람 모양 없음, 속보는 3색), 프롬프트, 생성 기록, 처리
- `public/images/news-r2.webp` (66KB): 빈 숙소 거실, 3색. ART.md §12 값대로 녹화 테두리와 REC 점을 얹음
- `public/images/ghost-r2.webp` (26KB): 정전 때 흐릿한 복도, 살짝 열린 문과 가로 흐림 자국, 레드 비상등. 6색
- `docs/art/news-ghost/`: 생성 원본 2장
- 유령 1차 그림은 벽 그림자가 모자 없는 머리와 어깨로 읽혀 "검은 볼캡 실루엣" 특징과 어긋날 수 있어(BR-006) 프롬프트를 고쳐 다시 뽑음
- `src/components/GameImage.tsx`: 그래픽 영역 정지 그림 (object-contain, 못 불러오면 빈 검정)
- `ghost-covers.tsx`: 긴급 속보 덮는 화면에 `news-r2`
- `ghost.tsx`: 유령 모드 눌러서 보기 뒤에 `ghost-r2`
- `tests/news-ghost-images.test.ts`: 그림 파일이 있고 화면 코드가 그 경로를 쓰는지

## 프롬프트 요약
1. 속보, 유령으로 넘어가기 → 지금 화면 상태와 그림 두 장 제안
2. #160, #167 이미지를 한눈에 보는 그림 띄우기
3. 방향 승인 → 프롬프트 두 개
4. 뽑은 그림 확인 → 속보는 채택, 유령은 그림자가 사람 모양이라 문제 제기, A안(흐리기) 승인
5. 흐린 버전 대신 프롬프트를 다시 써서 직접 다시 뽑기 → 2차 프롬프트
6. 2차 유령 그림 확인 → 채택, 처리하고 화면에 붙이기
7. 슬랙에 공유할 메시지 → 짧은 초안
8. 캡처의 UI가 실제 서비스와 같은지 질문 → 다르다고 밝히고 실제 코드 글과 디자인 토큰으로 다시 캡처
9. 슬랙 메시지 짧은 버전
10. PR 올리기

## 사용한 skill
- worklog: 이 기록
- 에이전트, MCP: 없음 (그림 처리는 Python Pillow, 흉내 화면 캡처는 Python Playwright)
- 그림 생성: 사용자가 ChatGPT 이미지 생성으로 직접 뽑음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 20개 파일, 201개 테스트 통과 (새 테스트 2개)
- 그림: 둘 다 안전 상자 안(줄이지 않음). 속보는 3색, 유령 레드 0.4%
- 화면: 실제 게임은 4명이 필요해 띄우지 않음. 실제 코드의 글과 디자인 토큰으로 만든 흉내 화면을 390×844, 360×640에서 찍어 잘림 없음을 봄. 첫 캡처는 유령 화면 글과 모양을 어림으로 넣어 실제와 달랐고, 다시 찍음

## 남은 일
- 실제 폰에서 두 화면 확인 (리뷰 때)
- `docs/art/news-ghost.md` 가 가리키는 `scripts/art/` 는 #167 에 있음. #167 이 먼저 머지되어야 링크가 맞음
- 팀 의견(슬랙)에 따라 그림을 바꿀 수 있음
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 122 · 출력 39.3k · 캐시 쓰기 69.7k · 캐시 읽기 18.6M |
| 메시지 | 50 (메인 50, 서브에이전트 0) |
| 모델 | claude-opus-5-5 50 |
| 사용률 | 5시간 0% → 4% · 주간 0% → 1% |
| 많이 쓴 도구 | Bash 27, Read 12, Edit 9, Write 3, Skill 1 |
| skill | worklog 1 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-158-news-ghost-images","issue":158,"sessions":1,"messages":50,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":122,"output":39289,"cacheWrite":69701,"cacheRead":18647532},"costUSD":null,"where":{"main":{"messages":50,"output":39289},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":50,"output":39289}},"tools":{"Bash":27,"Read":12,"Write":3,"Edit":9,"Skill":1},"skills":{"worklog":1},"agents":{},"rate":{"five_hour":{"from":0,"to":4},"seven_day":{"from":0,"to":1}}} -->
