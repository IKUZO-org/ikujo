"use client";
// 라운드 전 안내 (#184, S-09 앞). 라운드 n/3, 장소, 사건 2줄, "준비 완료".
// 단서는 보여 주지 않는다. 그래픽은 라운드마다 "들어가기 직전" 그림(intro-r1~r3, 3색). 팀 회의로 넣기로 정함 (#228, #215 를 바꿈).
// 그림은 위쪽에 붙이고(전체 보이기, 위 기준) 아래는 비어 있어 사건 두 줄과 버튼이 가리지 않는다 (docs/art/round-intro.md).
// 살아 있는 사람이 모두 누르거나 안내 시간이 지나면 서버가 토론(r1~r3)으로 넘긴다.
// 유령은 누르지 않는다 (인원에도 들지 않음)
import { useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { GameScreen } from "@/components/game";
import { GameImage } from "@/components/GameImage";
import { ErrorLine } from "@/components/Screen";
import { ready } from "@/server/actions/phase";
import type { GameState } from "@/server/rooms/core";

export function RoundIntro({
  game,
  intro,
  canReady,
  top,
  reload,
}: {
  game: GameState;
  intro: NonNullable<GameState["roundIntro"]>;
  canReady: boolean;
  top: ReactNode;
  reload: (since?: number) => Promise<void>;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const done = game.ready.mine;

  function confirm() {
    setError(null);
    startTransition(async () => {
      const since = performance.now();
      const r = await ready(game.id, game.phase);
      if ("error" in r) setError(r.error);
      await reload(since);
    });
  }

  return (
    <GameScreen
      top={top}
      graphic={<GameImage src={`/images/intro-r${intro.n}.webp`} position="50% 0%" />}
      bottom={
        canReady ? (
          <>
            <ErrorLine message={error} />
            <p className="text-center text-(length:--text-sm) text-(--color-text-muted)">
              모두 준비하면 단서가 열리고 토론이 시작돼요
            </p>
            <Button
              onClick={confirm}
              disabled={pending || done}
              count={{ n: game.ready.count, of: game.ready.total }}
            >
              {done ? "준비했어요" : "준비 완료"}
            </Button>
          </>
        ) : null
      }
    >
      <p className="text-(length:--text-md) text-(--color-text-muted)">
        라운드 {intro.n}/3 · {intro.time}
      </p>
      <h2 className="text-(length:--text-xl) font-extrabold">{intro.place}</h2>
      <p className="text-(length:--text-md) whitespace-pre-line">{intro.summary}</p>
    </GameScreen>
  );
}
