"use client";
// S-09 라운드 (FR-040~043). 공용 / 내 것 두 탭 (spec §2).
// 공용 탭: 라운드 n/3, 장소와 시점, 준비 완료 n/N (getRoomState). 공용 단서는 "단서 보기" 시트에서: 그래픽이 단서 글에 밀리지 않게 (#182).
// 내 것 탭: 나에게만 온 단서 (getMine). 개인 화면 표시 + 가리기 (DESIGN.md §4). 가림막을 연 뒤에만 시트를 연다.
// 새로 고쳐도 고른 탭은 그대로, 개인 내용은 다시 가린다 (#44).
// 새 개인 단서가 오면 내 것 탭에 점 + 진동 (NFR-006, 설정 S-13 에서 끄면 점만). 진동만으로 알리지 않는다 (DESIGN.md §7).
// 준비 완료는 현황에만 반영하고, 다음 라운드는 타이머로만 넘어간다 (OQ-007 임시 결정, spec §9).
// 이벤트 알림(FR-044, S-14 덮는 화면)은 단계 8, 9 에서 붙인다.
// 공용 탭 그래픽 영역: R1 거실 그림, R2 편집본 V-02, R3 원본 V-03 (FR-081, PRD §28.9, #101, #159). 소리는 방장 폰만.
// 소리 (sound.md 라운드 공통, #110): 새 공용 단서 RD-03 은 방장 폰만. 속삭임 GH-03 은 내지 않는다 (#164, useClueAlert).
// 새 개인 단서 RD-02 는 내지 않는다 (보류, PO 확인): 범인을 가리키는 단서는 범인에게 가지 않아(assign.ts)
// 범인 폰이 라운드 시작 때 조용할 때가 많고, 소리는 옆 사람도 들어 범인이 드러날 수 있다 (BR-001, sound.md 규칙 4)
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/Button";
import {
  Card,
  Chip,
  GameScreen,
  NewBadge,
  Sheet,
  Tabs,
  Toast,
  usePrivateReveal,
} from "@/components/game";
import { GameImage } from "@/components/GameImage";
import { GameVideo } from "@/components/GameVideo";
import { ErrorLine } from "@/components/Screen";
import { groupLines, splitClue, type ClueLine } from "@/lib/clue-text";
import { readItem, writeItem } from "@/lib/session-item";
import { vibrate } from "@/lib/settings";
import { playSound } from "@/lib/sound";
import { buzzesFor } from "@/lib/sound-cues";
import { ready } from "@/server/actions/phase";
import type { MineState } from "@/server/reads";
import type { GameState } from "@/server/rooms/core";
import type { VideoId } from "@/lib/video";

// 라운드 영상. R1 숙소 거실은 영상이 없다 (video PLAN.md §1)
const ROUND_VIDEO: Partial<Record<GameState["phase"], VideoId>> = { r2: "v-02", r3: "v-03" };

// 라운드 영상은 그래픽 영역을 꽉 채운다(cover). 기본은 ART.md §12, RULES.md §3 대로 통째로 보이기(contain, #106)가 맞고,
// 라운드 2, 3만 예외로 조정했다: 단서 글 때문에 영역이 납작해 contain 이면 영상이 너무 작아진다 (#143).
// R3 원본은 세로 47% 기준으로 잘라 가운데보다 위쪽(고리, 출연진)이 조금 더 보이게 한다. R2 는 가운데
const ROUND_VIDEO_POSITION: Partial<Record<GameState["phase"], string>> = { r3: "50% 47%" };

// 라운드 배경 그림 (#159, docs/art/rounds.md). R1 은 늘 이 그림. R2, R3 는 영상을 틀지 않을 때(움직임 줄이기, 못 불러옴)만.
// 영상과 같은 3색. R2, R3 는 영상과 같은 방식(cover, 같은 기준점), R1 은 전체 보이기(contain). bg-r3 에는 카메라 원본 표시가 얹혀 있다 (ART.md §12)
const ROUND_BG: Partial<Record<GameState["phase"], string>> = {
  r1: "/images/bg-r1.webp",
  r2: "/images/bg-r2.webp",
  r3: "/images/bg-r3.webp",
};

// 공용 단서는 라운드가 시작될 때 열린다. 시작 전환음(RD-05 → RD-01 → R2-01/R3-01, 약 4초)이 끝난 뒤 RD-03 을 낸다
const PUBLIC_CLUE_SOUND_MS = 4000;

type Tab = "public" | "mine";
type Clue = { id: string; round: number; text: string };
export type RoundGame = GameState & { round: NonNullable<GameState["round"]> };

export function Round({
  game,
  mine,
  isHost,
  videoReady = true,
  talking = false,
  toast = false,
  top,
  reload,
}: {
  game: RoundGame;
  mine: MineState | null;
  isHost: boolean;
  /** false 면 라운드 영상을 아직 틀지 않는다 (덮는 화면이 떠 있음) */
  videoReady?: boolean;
  /** 모두 준비하고 토스트가 사라졌는지. 버튼이 "토론 중" (#138) */
  talking?: boolean;
  /** 모두 준비한 순간 3초: 버튼 바로 위에 "이제 이야기를 나눠 보세요" (#138) */
  toast?: boolean;
  top: ReactNode;
  reload: (since?: number) => Promise<void>;
}) {
  // 고른 탭은 이 판, 이 라운드 동안 기억한다: 새로 고쳐도 그 탭으로 (AC-NFR-002, #44).
  // 라운드가 바뀌면 key 가 달라 "모두의 단서"부터 (새 공용 단서를 먼저 보게)
  const tabKey = `last-one:round-tab:${game.id}:${game.phase}`;
  const [tab, setTab] = useState<Tab>(() => (readItem(tabKey) === "mine" ? "mine" : "public"));
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const reveal = usePrivateReveal();
  const [sheet, setSheet] = useState(false);
  const myClues = mine?.clues ?? null;
  const whispers = mine?.whispers ?? [];
  // 유령의 속삭임도 새 개인 것이라 같은 점 + 진동으로 알린다 (FR-052, NFR-006). id 가 단서와 겹치지 않게 w- 를 붙인다
  const alertItems = myClues && [
    ...myClues,
    ...whispers.map((w) => ({ id: `w-${w.id}`, round: w.round, text: w.body })),
  ];
  const clues = useClueAlert(game.id, alertItems, tab === "mine");
  const n = game.round.n;

  function changeTab(next: Tab) {
    // 내 것 탭을 열거나 닫을 때 지금 단서는 본 것으로. 다시 열면 다시 가린다 (옆 사람 시선)
    clues.markSeen();
    setSheet(false);
    if (next === "mine") reveal.hide();
    writeItem(tabKey, next);
    setTab(next);
  }

  const closeSheet = () => setSheet(false);

  function markReady() {
    setError(null);
    startTransition(async () => {
      const since = performance.now();
      const r = await ready(game.id, game.phase);
      if ("error" in r) setError(r.error);
      await reload(since);
    });
  }

  const showMine = tab === "mine" && reveal.open && myClues !== null;
  const video = ROUND_VIDEO[game.phase];

  // 새 공용 단서 RD-03: 이번 라운드 공용 단서가 있으면 라운드마다 한 번 (새로 고쳐도 다시 내지 않음)
  const hasPublicNow = game.publicClues.some((c) => c.round === n);
  useEffect(() => {
    if (!isHost || !hasPublicNow) return;
    const key = `last-one:rd-03:${game.id}:${game.phase}`;
    if (readItem(key) !== null) return;
    const t = setTimeout(() => {
      writeItem(key, "1");
      playSound("rd-03", { isHost });
    }, PUBLIC_CLUE_SOUND_MS);
    return () => clearTimeout(t);
  }, [isHost, hasPublicNow, game.id, game.phase]);
  const bg = ROUND_BG[game.phase];
  // R2, R3 는 영상 대신이라 영상과 같은 모양(꽉 채우기, 같은 기준점). R1 은 영상이 없어 장면이 온전히 보이게 전체 보이기
  const bgImage =
    bg &&
    (video ? (
      <GameImage src={bg} fit="cover" position={ROUND_VIDEO_POSITION[game.phase]} />
    ) : (
      <GameImage src={bg} />
    ));
  const publicGraphic = video
    ? videoReady && (
        <GameVideo
          id={video}
          gameId={game.id}
          isHost={isHost}
          fit="cover"
          position={ROUND_VIDEO_POSITION[game.phase]}
          fallback={bgImage}
        />
      )
    : bgImage;
  const graphic = tab === "mine" ? undefined : publicGraphic;

  return (
    <GameScreen
      isPrivate={tab === "mine"}
      scrollKey={tab}
      top={top}
      graphic={graphic}
      cover={tab === "mine" && !showMine && reveal.cover}
      bottom={
        <>
          <Tabs
            value={tab}
            onChange={changeTab}
            items={[
              { value: "public", label: "모두의 단서" },
              { value: "mine", label: "내 단서", dot: clues.unseen },
            ]}
          />
          <ErrorLine message={error} />
          {game.ready.mine && (
            <p className="text-center text-(length:--text-sm) text-(--color-text-muted)">
              {n < 3 ? "시간이 끝나면 다음 라운드로 넘어가요" : "시간이 끝나면 투표로 넘어가요"}
            </p>
          )}
          {/* 토스트는 버튼 바로 위에 겹쳐 뜬다 (#138) */}
          <div className="relative">
            {toast && <Toast>이제 이야기를 나눠 보세요</Toast>}
            <Button
              onClick={markReady}
              disabled={pending || game.ready.mine}
              count={{ n: game.ready.count, of: game.ready.total }}
            >
              {/* 누르면 "준비했어요", 모두 누르고 토스트가 사라지면 상단과 같이 "토론 중" (#138) */}
              {talking ? "토론 중" : game.ready.mine ? "준비했어요" : "준비 완료"}
            </Button>
          </div>
        </>
      }
    >
      {tab === "public" ? (
        <>
          {game.publicClues.some((c) => c.round === n) && <NewBadge />}
          <h2 className="text-(length:--text-xl) font-extrabold">{game.round.place}</h2>
          <p className="text-(length:--text-md) text-(--color-text-muted)">
            라운드 {n}/3 · {game.round.time}
          </p>
        </>
      ) : showMine ? (
        <>
          {myClues.some((c) => c.round === n) && <NewBadge />}
          <h2 className="text-(length:--text-xl) font-extrabold">나에게만 온 단서</h2>
        </>
      ) : (
        <h2 className="text-(length:--text-xl) font-extrabold">
          {myClues === null ? "단서를 불러오는 중" : "나에게만 온 단서"}
        </h2>
      )}
      {(tab === "public" || showMine) && (
        <Button variant="secondary" onClick={() => setSheet(true)}>
          단서 보기
        </Button>
      )}
      {sheet && tab === "public" && (
        <Sheet title="모두의 단서" onClose={closeSheet}>
          <ClueList
            clues={game.publicClues}
            round={n}
            empty="이번 라운드 공용 단서는 아직 없어요"
          />
        </Sheet>
      )}
      {sheet && showMine && (
        <Sheet title="나에게만 온 단서" onClose={closeSheet}>
          <ClueList clues={myClues} round={n} empty="이번 라운드에는 나에게 온 단서가 없어요" />
          <Whispers whispers={whispers} />
        </Sheet>
      )}
    </GameScreen>
  );
}

// 유령에게 받은 속삭임 (FR-052, S-10). 가림막을 연 내 단서 시트 안에서만 보인다 (DESIGN.md §4)
function Whispers({ whispers }: { whispers: { id: string; round: number; body: string }[] }) {
  if (whispers.length === 0) return null;
  return (
    <section className="flex w-full flex-col items-center gap-(--space-2)">
      <Chip>유령의 속삭임</Chip>
      <ul className="flex w-full flex-col gap-(--space-2)">
        {whispers.map((w) => (
          <Card key={w.id}>“{w.body}”</Card>
        ))}
      </ul>
    </section>
  );
}

// 이번 라운드 단서는 펼치고, 지난 라운드는 라운드별로 접어 둔다 (FR-041 "지금까지 목록을 언제든", #182)
function ClueList({ clues, round, empty }: { clues: Clue[]; round: number; empty: string }) {
  const now = clues.filter((c) => c.round === round);
  const past = Array.from({ length: round - 1 }, (_, i) => round - 1 - i)
    .map((r) => ({ r, list: clues.filter((c) => c.round === r) }))
    .filter((g) => g.list.length > 0);
  return (
    <>
      {now.length === 0 ? (
        <p className="text-(length:--text-md) text-(--color-text-muted)">{empty}</p>
      ) : (
        <ClueCards clues={now} />
      )}
      {past.map((g) => (
        <PastRound key={g.r} round={g.r} clues={g.list} />
      ))}
    </>
  );
}

function PastRound({ round, clues }: { round: number; clues: Clue[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="flex w-full flex-col gap-(--space-2)">
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        라운드 {round} 단서 {clues.length}개 {open ? "접기" : "펼치기"}
      </Button>
      {open && (
        <>
          <h3 className="text-(length:--text-sm) text-(--color-text-muted)">라운드 {round}</h3>
          <ClueCards clues={clues} />
        </>
      )}
    </section>
  );
}

function ClueCards({ clues }: { clues: Clue[] }) {
  return (
    <ul className="flex w-full flex-col gap-(--space-2)">
      {clues.map((c) => (
        <ClueCard key={c.id} text={c.text} />
      ))}
    </ul>
  );
}

// 단서 하나 = 카드 하나: [제목] 은 칩, 나머지는 본문. 시간으로 시작하는 줄이 이어지면 타임라인 (#182).
// 타임라인만 점과 시간을 맞추려고 왼쪽 정렬한다 (DESIGN.md 원칙 3 의 예외)
function ClueCard({ text }: { text: string }) {
  const { title, lines } = splitClue(text);
  const blocks = groupLines(lines);
  return (
    <Card>
      <span className="flex flex-col items-center gap-(--space-2)">
        {title && <Chip>{title}</Chip>}
        {blocks.map((b, i) =>
          b[0].time === null ? (
            <span key={i}>{b.map((l) => l.text).join("\n")}</span>
          ) : (
            <Timeline key={i} lines={b} />
          ),
        )}
      </span>
    </Card>
  );
}

function Timeline({ lines }: { lines: ClueLine[] }) {
  return (
    <ol className="flex w-full flex-col text-left">
      {lines.map((l, i) => (
        <li key={i} className="flex gap-(--space-2)">
          <span aria-hidden className="flex w-2 shrink-0 flex-col items-center pt-(--space-2)">
            <span className="size-2 rounded-(--radius-full) bg-(--color-text)" />
            {i < lines.length - 1 && <span className="w-px flex-1 bg-(--color-border)" />}
          </span>
          <span className="pb-(--space-2) font-bold tabular-nums">{l.time}</span>
          <span className="min-w-0 flex-1 pb-(--space-2)">{l.text}</span>
        </li>
      ))}
    </ol>
  );
}

// 새 개인 단서 ---------------------------------------------------------------------

/**
 * 아직 안 본 개인 단서가 있으면 unseen = true (내 것 탭을 보고 있을 때는 false).
 * 새 단서가 처음 보이면 한 번 진동한다 (NFR-006).
 * 본 단서 id 는 이 폰의 sessionStorage 에 둔다: 새로 고침해도 다시 울리지 않게 (편의용이라 실패해도 된다)
 */
function useClueAlert(gameId: string, clues: Clue[] | null, viewing: boolean) {
  const key = `last-one:seen-clues:${gameId}`;
  const [seen, setSeen] = useState<Set<string>>(() => readSeen(key));
  const buzzed = useRef(new Set<string>());

  const fresh = (clues ?? []).filter((c) => !seen.has(c.id)).map((c) => c.id);
  const freshKey = fresh.join(",");

  useEffect(() => {
    if (viewing || freshKey === "") return;
    const ids = freshKey.split(",").filter((id) => !buzzed.current.has(id));
    if (ids.length === 0) return;
    for (const id of ids) buzzed.current.add(id);
    // 속삭임(id 가 "w-" 로 시작)은 소리도 진동도 없이 온다: 같은 자리 사람들이 누가 받았는지 알 수 있어서 (BR-001, #164).
    // sound.md GH-03(속삭임 + 진동)과 다르게 GH-03 은 틀지 않는다. 새 단서와 같이 오면 단서 진동만 울려 속삭임은 드러나지 않는다
    if (buzzesFor(ids)) vibrate(200);
  }, [freshKey, viewing]);

  function markSeen() {
    if (fresh.length === 0) return;
    const next = new Set(seen);
    for (const id of fresh) next.add(id);
    writeSeen(key, next);
    setSeen(next);
  }

  return { unseen: fresh.length > 0 && !viewing, markSeen };
}

function readSeen(key: string): Set<string> {
  try {
    return new Set(JSON.parse(readItem(key) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
}

function writeSeen(key: string, seen: Set<string>) {
  writeItem(key, JSON.stringify([...seen]));
}
