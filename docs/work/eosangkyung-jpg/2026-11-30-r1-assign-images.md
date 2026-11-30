# 라운드 배경 3장과 배정 대기 그림

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-159-r1-assign-images |
| 이슈 | #159 |
| 문서 번호 | FR-081, §28.9, BR-006, BR-008, S-06, S-09, ART.md §5, §6, §10~§12, 단계 3 |

## 할 일
플레이테스트 3의 나머지 이미지. 비어 있던 R1 공용 탭과 배정 대기 화면에 그림을 넣고, R2, R3 는 영상이 안 나올 때(움직임 줄이기, 못 불러옴) 빈칸 대신 그림이 나오게 한다.

## 한 일
- `docs/art/rounds.md`: 네 장의 장면, 지킬 것(사람 없음, 의자 수를 셀 수 없게, 단서 물건 없음, `bg-r3` 는 단서 `r-original` 과 다른 구도), 프롬프트(한 장씩, R1 을 화풍 참고로), 생성 기록, 처리, 넣는 방식
- 네 장 모두 3색: R2, R3 영상(V-02, V-03)과 오프닝(V-01)이 3색이라 라운드를 넘길 때 톤을 맞춤 (ART.md "6색은 게임 속 세계" 원칙의 예외로 문서에 적음)
- `public/images/bg-r1.webp`(1024×912), `bg-r2.webp`, `bg-r3.webp`(1024×1536), `assigning.webp`(1024×802)
- `bg-r3` 에 카메라 원본 표시(꺾쇠, REC 점, 배터리, 십자)를 V-03 과 같은 비율로 얹음. 배터리는 V-03 장면과 비교해 단자 왼쪽, 오른쪽 두 칸으로 맞춤
- `docs/art/rounds/`: 생성 원본 4장
- `scripts/art/background.py`: 배경 처리 도구 (줄이지 않고 가장자리만 녹이기, `--camera`, `--trim`). README 에 한 줄
- `GameImage`: `fit`(contain/cover), `position` 옵션 추가. 기본은 그대로 contain
- `GameVideo`: `fallback` 옵션 추가. 영상을 틀지 않을 때(skipped, failed) null 대신 이것을 돌려줌. 안 넘기면 지금과 같음
- `round.tsx`: R1 은 늘 `bg-r1`(전체 보이기), R2, R3 는 영상 대신 `bg-r2`, `bg-r3`(꽉 채우기, 영상과 같은 기준점)
- `room-view.tsx`: 배정 중 화면에 `assigning`(전체 보이기)
- `tests/round-images.test.ts`: 그림 파일과 화면 연결, GameVideo 가 fallback 을 돌려주는지

## 프롬프트 요약
1. 다음(#159)으로 → 지금 화면 상태와 그림 두 장 제안
2. 더 만들어야 하는 이미지가 몇 장인지 → 새로 뽑을 것 2장, 얹는 일 3가지
3. R1 말고 R2, R3 는 없는지 → 영상이 안 나올 때 빈칸이 되는 문제를 설명
4. 통일감을 위해 R2, R3 그림도 같이 뽑기 → 영상 장면을 보고 네 장 모두 3색으로 제안, 승인
5. 4장을 한 번에 뽑아야 하는지 → 배경은 해상도 때문에 한 장씩이 낫다고 바로잡음, 한 장짜리 프롬프트로 다시
6. 네 장 다 뽑음 → 검수, 처리, 화면에 붙이기 승인
7. 영상 대신인데 왜 위아래가 잘리는지 → 꽉 채우기 때문이라고 설명, 1번(R1, 배정 대기는 전체 보이기, R2, R3 는 꽉 채우기) 선택
8. 전체 보이기에서 장면이 작아지는 문제 → 위아래 빈 어둠만 잘라 내기 승인
9. PR 올리기

## 사용한 skill
- worklog: 이 기록
- 에이전트, MCP: 없음 (그림 처리는 Python Pillow, 영상 장면 꺼내기는 ffmpeg)
- 그림 생성: 사용자가 ChatGPT 이미지 생성으로 직접 뽑음

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 24개 파일, 219개 테스트 통과 (새 테스트 5개)
- 그림: 네 장 모두 3색(청록 0%), 레드 0~0.6%, 사람과 글자 없음
- 재현: `scripts/art/background.py` 로 원본에서 `bg-r3` 를 다시 만들어 같은 파일이 나옴
- 화면: 실제 게임은 띄우지 않음. 그래픽 영역 크기(보통 358×330, 낮은 폰 328×140)로 꽉 채우기, 전체 보이기를 흉내 내 잘림과 크기만 봄

## 남은 일
- 영역이 낮은 폰에서 `bg-r3`(와 V-03 영상)는 위아래가 잘려 카메라 원본 표시가 십자만 남는다. 늘 보이게 하려면 표시를 그래픽 영역 위에 따로 얹어야 함 (영상과 같이, 지영과 상의)
- `GameVideo` 의 `fallback` 추가는 지영 확인 필요
- 실제 폰에서 R1, 배정 대기, 동작 줄이기 켠 R2, R3 확인 (리뷰 때)
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 116 · 출력 48.1k · 캐시 쓰기 68.0k · 캐시 읽기 20.7M |
| 메시지 | 46 (메인 46, 서브에이전트 0) |
| 모델 | claude-opus-5-5 46 |
| 사용률 | 5시간 0% → 7% · 주간 0% → 2% |
| 많이 쓴 도구 | Bash 26, Edit 14, Read 11, Write 4 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-159-r1-assign-images","issue":159,"sessions":1,"messages":46,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":116,"output":48052,"cacheWrite":67977,"cacheRead":20748699},"costUSD":null,"where":{"main":{"messages":46,"output":48052},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":46,"output":48052}},"tools":{"Bash":26,"Read":11,"Write":4,"Edit":14},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":7},"seven_day":{"from":0,"to":2}}} -->
