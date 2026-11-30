# LAST ONE

친구 4~6명이 한자리에 모여 각자 폰으로 하는 즉흥 추리극 웹앱.
기술: Next.js App Router + TypeScript, Supabase(Auth, Postgres, Realtime), Vercel. 모바일 웹 우선.

- 배포 주소: https://ikujo.vercel.app (main 출시본)
- 설계 문서: [PRD.md](PRD.md), [CLAUDE.md](CLAUDE.md), [db.md](db.md), [git.md](git.md)
- 프롬프트 기록: [prompts/](prompts/README.md), 위임 로그: [docs/위임로그/](docs/위임로그/)

## 실행 방법
준비물: Node.js 20 이상, Supabase 프로젝트(또는 로컬 Supabase CLI와 Docker)

1. 받기와 설치
   ```bash
   git clone https://github.com/IKUZO-org/ikujo.git && cd ikujo
   npm install
   ```
2. 비밀 값: `.env.example` 을 `.env.local` 로 복사하고 Supabase 대시보드(Project Settings, API)의 값을 넣는다. `.env.local` 은 커밋되지 않는다 ([SECURITY.md](SECURITY.md))
3. DB 만들기: `supabase/migrations/` 의 SQL 을 차례로 적용한다. 로컬이면 `supabase start` 뒤 `supabase db reset`, 원격이면 `supabase link` 뒤 `supabase db push`
4. 켜기: `npm run dev` 를 실행하고 폰이나 브라우저에서 `http://localhost:3000` 을 연다. 방을 만들고 다른 창(또는 다른 폰) 3개 이상으로 같은 방 코드에 들어오면 한 판을 할 수 있다
5. 단계 시간을 짧게 시험하려면 `.env.local` 에 `PHASE_TIME=short`
6. 검사: `npm run typecheck && npm run lint && npm test` (DB 권한 테스트는 로컬 Supabase 를 켜고 `npm run test:db`)

## 역할
| 이름 | 직군 | 맡은 것 | 대표 PR |
| --- | --- | --- | --- |
| 신종원 (JJongW) | PO, 시나리오, 소리 | 기획 문서(PRD, 기능명세, 데이터, 로드맵), 시나리오 「생방송 중 사망」, 소리, 협업 규칙과 PR 검사, 출시 | #153, #149, #133, #128, #13 |
| 윤정연 (uyeon0) | 개발 | DB 표와 RLS, 단계 진행과 실시간, 투표, 해설, 라운드 화면(단서 시트, 안내, 배경) | #9, #21, #46, #47, #182, #184 |
| 노현경 (Roohyeon) | 개발 | 시나리오 검사기, 홈과 방, 배정 규칙, 오프닝, 인물 카드, 유령 모드, 영상 재생 | #12, #17, #25, #37, #48, #101 |
| 어상경 (eosangkyung-jpg) | UI, 디자인 | DESIGN.md 토큰과 컴포넌트, ART.md, 인물과 단서 그림, 로고, 화면에 그림 붙이기 | #11, #23, #156, #157, #194 |
| 권지영 (kwonji1238-web) | 영상 | 영상 제작 규칙, 콘티와 스토리보드, 오프닝, 유령, 엔딩, 해설 영상 | #38, #43, #62, #155, #175 |

머지된 PR 수(2026-11-30): 신종원 28, 윤정연 29, 노현경 15, 어상경 15, 권지영 13

## 고른 메뉴
| 메뉴 | 어디에 썼나 | 맡은 사람 |
| --- | --- | --- |
| Supabase DB | 방, 참가자, 배정, 투표를 DB 에 저장. 표마다 RLS, 범인 같은 비밀은 서버만 읽는 표에 따로 ([db.md](db.md)) | 윤정연 |
| Next.js | App Router 화면, Server Action 으로 게임 동작(입장, 준비, 투표, 속삭임), Realtime 으로 모든 폰을 같은 단계로 | 윤정연, 노현경 |
| 서브에이전트, 훅, 스킬 | `worklog` 스킬(PR 마다 작업 기록과 사용량), 커밋 전 검사 훅(husky, lint-staged), PR 검사(issue, worklog, secrets), Claude 상태줄 사용률 | 신종원, 윤정연 |
| MCP | 소리 후보 찾기와 미리듣기에 Freesound MCP, 배포 확인에 Vercel MCP | 신종원 |

## AI 사용 지도
| 부분 | 만든 도구 | 쓴 프롬프트, 스킬 | 사람이 결정한 것 |
| --- | --- | --- | --- |
| 기획 문서 | Claude Code, 팀 Hatch | [docs/dev-prompt.md](docs/dev-prompt.md), [prompts/dev-prompt.md](prompts/dev-prompt.md) | 범위, 뺀 기능, 결정 D-001~D-035 (신종원) |
| 시나리오 | Claude Code | 블라인드 풀이(정답을 모르는 Claude 에게 풀게 함, 4차 12판 모두 정답) | 범인별 진실표, 단서 배분, 난이도 (신종원) |
| 게임 서버와 화면 | Claude Code | 단계별 개발 프롬프트, `worklog` 스킬 | 단계 흐름, 예외(나간 사람, 범인 이탈), 화면 순서 (윤정연, 노현경) |
| 배정 | Claude Code | [prompts/ai-assign.md](prompts/ai-assign.md) | 규칙 배정을 기본으로, AI 는 그 위에서만 (노현경) |
| 인물, 단서 그림 | ChatGPT 이미지 생성 | [prompts/character-art.md](prompts/character-art.md) | A안 확정, 색과 톤 규칙 (어상경) |
| 영상 | Higgsfield (Seedance, GPT Image), ffmpeg | [prompts/video.md](prompts/video.md) | 콘티, 안전 구간, 컷 길이 (권지영) |
| 소리 | Freesound MCP, Claude Code | [docs/sound.md](docs/sound.md) | 소리 고르기, 라이선스 확인 (신종원) |

## 문서
| 파일 | 내용 |
| --- | --- |
| [docs/prd.md](docs/prd.md) | PRD (무엇을, 왜) |
| [docs/spec.md](docs/spec.md) | 기능명세 (화면, 동작, 테스트) |
| [docs/data.md](docs/data.md) | 데이터 구성 (표, 권한, 실시간) |
| [docs/dev-prompt.md](docs/dev-prompt.md) | 단계별로 Claude에게 줄 말과 담당 |
| [docs/roadmap.md](docs/roadmap.md) | 개발 로드맵 (마일스톤, 순서, 정할 것과 그때) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 이슈, 브랜치, PR, 머지, 작업 기록 규칙. 규칙 문서 담당자 |
| [SECURITY.md](SECURITY.md) | 키, 비밀 정보, 권한, 키가 샜을 때 |
| [ARCHITECTURE.md](ARCHITECTURE.md) | 서버, DB, 실시간, 폴더 구조 |
| [DESIGN.md](DESIGN.md) | 모바일 화면 틀, 공용/개인 화면, 토큰, 컴포넌트 |
| [docs/work/](docs/work/README.md) | 각자의 작업 기록 (PR마다 하나, Claude 사용량 포함) |
| [docs/usage.md](docs/usage.md) | Claude 사용량 팀 합계 (사람, 주, 이슈, 모델, 도구) |

규칙 문서 네 개(CONTRIBUTING, SECURITY, ARCHITECTURE, DESIGN)는 담당자가 PR로 고치고 PO가 검토한다.
PRD 등 다섯 문서(PRD, 기능명세, 데이터 구성, 개발 프롬프트, 로드맵)의 원본은 팀 Hatch다. 여기 있는 것은 사본이고 파일 첫 줄에 판 번호가 있다. 고칠 일이 있으면 Hatch에 댓글이나 메모로 남긴다.

## 처음 받으면
1. `git clone https://github.com/IKUZO-org/ikujo.git && cd ikujo`
2. 이 폴더에서 Claude Code를 연다. Claude가 [CLAUDE.md](CLAUDE.md)를 읽고 규칙대로 일한다
3. 첫 세션에 Claude가 깃허브 아이디를 묻고 `git config ikujo.login <아이디>`로 이 레포에만 저장한다
4. 이 레포에서는 Claude Code 아래 상태줄에 5시간, 주간 사용률 %가 보인다 (사용량 재기, [CONTRIBUTING.md](CONTRIBUTING.md) 작업 기록)
5. 비밀 값(.env)은 깃허브나 채팅이 아니라 직접 받아서 `.env.local`에 넣는다. 커밋되지 않는다

## 브랜치
- `develop`: 개발이 모이는 곳 (기본 브랜치). **모든 작업 PR은 여기로**
- `main`: 실제 출시본. PO가 출시를 정할 때만 `develop` → `main` 출시 PR로 합친다

## 일하는 순서 (요약, 자세히는 [CONTRIBUTING.md](CONTRIBUTING.md))
1. **이슈 먼저** (템플릿 "할 일" 또는 "버그"). 이슈 없이 시작하지 않는다
2. `develop` 에서 브랜치 `<깃허브아이디>/<종류>-<이슈번호>-<주제>` (예: `hyeon/feat-12-room-lobby`)
3. 작업 → **작업 기록** `docs/work/<깃허브아이디>/`에 남기기 (Claude가 `worklog` skill로 쓴다)
4. typecheck, lint, test → push → PR을 `develop` 으로 (본문 첫 줄 `Closes #이슈`)
5. PR 검사 세 개가 초록이어야 한다: `issue`(이슈 연결), `worklog`(작업 기록), `secrets`(비밀 값 없음)
6. 다른 사람 1명 리뷰 승인 → Squash 머지 (사람이 한다)
