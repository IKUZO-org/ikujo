"use client";
// 방 화면. 서버의 상태(getRoomState)를 따라 그린다 (ARCHITECTURE.md §2-1).
// 단계(games.phase)에 따라 S-05 대기실, S-06 배정 중, S-07 오프닝, S-08 인물 카드, S-09 라운드, S-11 투표.
// 개인 내용(내 인물, 비밀, 단서)은 getMine 으로만 받는다 (ARCHITECTURE.md §2-3, AC-030).
// 읽기와 room:{id} 신호 구독은 useRoomState 가 한다. 신호에는 비밀이 없다 (data §5)
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { GameScreen, Toast } from "@/components/game";
import { GameImage } from "@/components/GameImage";
import { ErrorLine, Screen } from "@/components/Screen";
import { copyText, systemShowsCopyNotice } from "@/lib/copy-text";
import { playSound } from "@/lib/sound";
import { splitCharacterName } from "@/lib/scenario/character-name";
import { useMine } from "@/lib/use-mine";
import { PHASES } from "@/server/phase";
import { useRoomSound } from "@/lib/use-room-sound";
import { useRoomState } from "@/lib/use-room-state";
import { useTalk } from "@/lib/use-talk";
import { leaveRoom } from "@/server/actions/leave-room";
import { startGame } from "@/server/actions/start-game";
import type { RoomState } from "@/server/rooms/core";
import { CharacterArt, CharacterCard, CharacterDetails } from "./character-card";
import { Ghost } from "./ghost";
import { useGhostCover } from "./ghost-covers";
import { Opening } from "./opening";
import { Reveal } from "./reveal";
import { PhaseBar } from "./phase-bar";
import { Round } from "./round";
import { RoundIntro } from "./round-intro";
import { Vote } from "./vote";

const MIN_PLAYERS = 4;
const MAX_PLAYERS = 6;
const WHISPER_POLL_MS = 10_000;
const COPY_TOAST_MS = 3000; // DESIGN.md §6 Toast "3초 뒤 사라짐"

export function RoomView() {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();
  const { state, version, error: loadError, reload: load, remainingMs } = useRoomState(code);
  const game = state?.status === "lobby" ? null : (state?.game ?? null);
  // 단계에 따라 나는 소리. 누가 낼지는 sound-cues.ts SOUND_TARGET (#100)
  useRoomSound(state, remainingMs);
  // r2, r3 에는 유령의 속삭임이 신호 없이 오므로 주기적으로도 다시 읽는다 (ghost.ts whisper).
  // 유령 본인은 속삭임을 받지 않으니 다시 읽지 않는다 (자기 동작 뒤에는 reload 로 다시 읽는다, PR #49 리뷰)
  const isGhost = !!game?.ghost && game.ghost.playerId === state?.me.playerId;
  const whisperRounds = (game?.phase === "r2" || game?.phase === "r3") && !isGhost;
  const mine = useMine(
    game && game.phase !== "intro" ? game.id : null,
    version,
    whisperRounds ? WHISPER_POLL_MS : null,
  );

  // r2 이후 덮는 화면(속보, 녹화 끊김, 출몰). 라운드 단계에서만 그린다
  const ghostCover = useGhostCover(game, isGhost, !!state?.me.isHost);

  // 안내에서 토론으로 바뀌는 순간 "토론 시작" 토스트 뒤 "토론 중" (#138, #184). 희생자 폰은 "사망" 그대로, 토스트도 없음.
  // 키는 라운드 번호라 안내와 토론이 같은 키: 이 폰에서 안내를 본 때만 토스트, 토론 중 새로 고침하면 바로 "토론 중"
  const roundN = game?.round?.n ?? game?.roundIntro?.n;
  const roundKey = game && roundN && !isGhost ? `${game.id}:${roundN}` : null;
  const talk = useTalk(roundKey, !!game?.round);
  // 상단 바 내 이름은 인물 카드를 열어 본 뒤부터 (#171). 새로 고침하면 열었는지 잊으니 확인 완료(ready)로도 본다
  const [cardOpenedFor, setCardOpenedFor] = useState<string | null>(null);
  const step = game ? (PHASES as readonly string[]).indexOf(game.phase) : -1;
  const secretStep = PHASES.indexOf("secret");
  const cardSeen =
    !!game &&
    (step > secretStep || (step === secretStep && (game.ready.mine || cardOpenedFor === game.id)));
  const gameId = game?.id ?? null;
  const onCardOpen = useCallback(() => setCardOpenedFor(gameId), [gameId]);

  if (loadError) {
    // 방장이 해설에서 홈으로(endRoom)를 누르면 방이 닫혀 다시 읽기가 "없는 방"이 된다.
    // 오류 때도 state 는 마지막 것이 남아 있어서, 해설 중이었으면 끝 화면으로
    if (game?.phase === "reveal") return <Ended />;
    return (
      <Screen
        bottom={
          <Link href="/" className="flex min-h-11 items-center justify-center">
            홈으로
          </Link>
        }
      >
        <ErrorLine message={loadError} />
      </Screen>
    );
  }
  if (!state) return <Screen>{null}</Screen>;

  if (state.status === "lobby")
    return <Lobby state={state} onLeft={() => router.push("/")} reload={load} />;

  const top = (
    <PhaseBar
      // 내 인물 이름만 (#171). 배정 전과 카드를 열기 전에는 비운다
      characterName={mine && cardSeen ? splitCharacterName(mine.character.name).name : ""}
      phase={game?.phase ?? null}
      remainingMs={remainingMs}
      talking={talk.talking}
      dead={isGhost}
      // 인물 카드 단계가 끝난 뒤부터 이름을 눌러 내 카드를 다시 본다 (#230). 내용은 getMine 결과만
      card={
        mine && step > secretStep
          ? {
              art: <CharacterArt id={mine.character.id} />,
              details: <CharacterDetails mine={mine} />,
            }
          : undefined
      }
      hintKey={game ? `last-one:card-hint:${game.id}` : null}
    />
  );

  // S-06 배정 중: 방은 시작했는데 판이 아직 없다 (AI 배정 중, FR-020)
  if (!game) return <Assigning top={top} />;

  // 다시 하기 전에 나갔다 돌아온 사람은 이번 판 배정이 없다 (D-023). 해설부터 다시 같이 본다
  if (!game.inGame && game.phase !== "reveal") {
    return (
      <GameScreen top={top}>
        <h2 className="text-(length:--text-xl) font-extrabold">이번 판이 진행 중이에요</h2>
        <p className="text-(length:--text-md) text-(--color-text-muted)">
          판이 끝나면 다음 판에 같이 할 수 있어요
        </p>
      </GameScreen>
    );
  }

  switch (game.phase) {
    case "intro":
      return <Opening key={game.id} game={game} isHost={state.me.isHost} top={top} reload={load} />;
    case "secret":
      return (
        <CharacterCard
          key={game.id}
          game={game}
          mine={mine}
          isHost={state.me.isHost}
          top={top}
          reload={load}
          onOpen={onCardOpen}
        />
      );
    case "r1i":
    case "r2i":
    case "r3i":
      if (!game.roundIntro) return null;
      return (
        <>
          <RoundIntro
            key={`${game.id}:${game.phase}`}
            game={game}
            intro={game.roundIntro}
            canReady={!isGhost}
            top={top}
            reload={load}
          />
          {ghostCover}
        </>
      );
    case "r1":
    case "r2":
    case "r3": {
      if (!game.round) return null;
      // r2 부터 희생자 폰은 유령 모드(S-10), 나머지는 라운드 + 속보 (FR-050, AC-050)
      return (
        <>
          {isGhost ? (
            <Ghost
              key={game.id}
              game={game}
              players={state.players}
              mine={mine}
              top={top}
              covered={ghostCover !== null}
              reload={load}
            />
          ) : (
            <Round
              // 라운드마다 새로 그린다: 탭, 가리기, 오류가 다음 라운드로 넘어가지 않게 (#44)
              key={`${game.id}:${game.phase}`}
              game={{ ...game, round: game.round }}
              mine={mine}
              isHost={state.me.isHost}
              // 덮는 화면이 떠 있는 동안은 라운드 영상을 틀지 않는다. 닫으면 그때 튼다
              videoReady={ghostCover === null}
              toast={talk.toast}
              top={top}
            />
          )}
          {ghostCover}
        </>
      );
    }
    case "vote":
    case "revote":
      return game.vote ? (
        <Vote
          // 재투표는 새로 그린다: vote 때 고른 칸이 남지 않게
          key={`${game.id}:${game.phase}`}
          game={game}
          vote={game.vote}
          top={top}
          reload={load}
        />
      ) : null;
    case "reveal":
      return <Reveal key={game.id} gameId={game.id} state={state} top={top} reload={load} />;
    default:
      return <Ended />;
  }
}

function Ended() {
  return (
    <Screen
      bottom={
        <Link href="/" className="flex min-h-11 items-center justify-center">
          홈으로
        </Link>
      }
    >
      <h2 className="text-center text-(length:--text-xl) font-extrabold">방송이 끝났어요</h2>
    </Screen>
  );
}

// S-06 배정 중 (FR-020, NFR-003) ------------------------------------------------------
// 15초 넘으면 "조금만 더 기다려 주세요". 그 사이 서버는 규칙 배정으로 바꾼다 (startGame)

const SLOW_MS = 15_000;

function Assigning({ top }: { top: ReactNode }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), SLOW_MS);
    return () => clearTimeout(t);
  }, []);
  return (
    // 그래픽: 바다에서 본 밤의 섬 (#159). 다음에 나오는 오프닝 V-01 과 같은 3색. 잘리지 않게 전체 보이기
    <GameScreen top={top} graphic={<GameImage src="/images/assigning.webp" />}>
      <h2 aria-live="polite" className="text-(length:--text-xl) font-extrabold">
        진행자가 사건을 준비하고 있어요
      </h2>
      {slow && (
        <p className="text-(length:--text-md) text-(--color-text-muted)">조금만 더 기다려 주세요</p>
      )}
    </GameScreen>
  );
}

// S-05 대기실 (FR-012, FR-013) -----------------------------------------------------

function Lobby({
  state,
  onLeft,
  reload,
}: {
  state: RoomState;
  onLeft: () => void;
  reload: (since?: number) => Promise<void>;
}) {
  const [error, setError] = useState<string | null>(null);
  // 복사 못 했을 때만 칸 글을 바꾼다. 복사했다는 것은 토스트로만 알린다 (#172)
  const [copyFailed, setCopyFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const count = state.players.length;
  const canStart = count >= MIN_PLAYERS; // AC-012

  // 복사하면 토스트 "복사했어요" (#145). 안드로이드는 휴대폰이 직접 알림을 띄우므로 앱 토스트는 빼서 한 번만 보이게
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  async function copy() {
    const ok = await copyText(state.code);
    setCopyFailed(!ok);
    if (!ok || systemShowsCopyNotice(navigator.userAgent)) return;
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(true);
    toastTimer.current = setTimeout(() => setToast(false), COPY_TOAST_MS);
  }

  function start() {
    setError(null);
    startTransition(async () => {
      const since = performance.now();
      const r = await startGame({ roomId: state.roomId });
      if ("error" in r) setError(r.error);
      else playSound("lb-02", { isHost: state.me.isHost }); // 방장이 시작 누름 (sound.md LB-02)
      await reload(since);
    });
  }

  function leave() {
    setError(null);
    startTransition(async () => {
      const r = await leaveRoom({ roomId: state.roomId });
      if ("error" in r) return setError(r.error);
      onLeft();
    });
  }

  return (
    <Screen
      bottom={
        <>
          {state.me.isHost && (
            <>
              <Button onClick={start} disabled={pending || !canStart}>
                시작
              </Button>
              {!canStart && (
                <p className="text-center text-(length:--text-sm) text-(--color-text-muted)">
                  {MIN_PLAYERS}명부터 시작해요
                </p>
              )}
            </>
          )}
          <Button variant="secondary" onClick={leave} disabled={pending}>
            나가기
          </Button>
        </>
      }
    >
      <>
        <button
          type="button"
          onClick={copy}
          aria-label={`방 코드 ${state.code} 복사`}
          className="flex min-h-11 w-full flex-col items-center gap-(--space-1) rounded-(--radius-md) bg-(--color-surface) py-(--space-4) transition-[filter] duration-(--duration-fast) active:brightness-90 motion-reduce:transition-none"
        >
          <span className="text-(length:--text-sm) text-(--color-text-muted)">방 코드</span>
          <span className="text-(length:--text-xl) tracking-[0.3em]">{state.code}</span>
          <span aria-live="polite" className="text-(length:--text-sm) text-(--color-text-muted)">
            {copyFailed ? "복사하지 못했어요. 코드를 직접 알려 주세요" : "눌러서 복사"}
          </span>
        </button>
        {toast && <Toast>복사했어요</Toast>}
      </>

      <h2 className="text-(length:--text-lg)">
        참가자 {count}/{MAX_PLAYERS}
      </h2>
      <ul className="flex flex-col gap-(--space-2)">
        {state.players.map((p) => (
          <li
            key={p.id}
            className="flex min-h-11 items-center justify-between rounded-(--radius-md) bg-(--color-surface) px-(--space-3) text-(length:--text-md)"
          >
            <span>
              {p.nickname}
              {p.id === state.me.playerId && (
                <span className="text-(--color-text-muted)"> (나)</span>
              )}
            </span>
            {p.isHost && (
              <span className="text-(length:--text-sm) text-(--color-text-muted)">방장</span>
            )}
          </li>
        ))}
      </ul>
      <ErrorLine message={error} />
    </Screen>
  );
}
