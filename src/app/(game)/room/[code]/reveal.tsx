"use client";
// S-12 해설 (FR-061, FR-070, FR-071). 카드를 순서대로 넘긴다. 모든 폰에 같은 공용 화면.
// 해설은 getReveal 로만 받는다 (reveal 단계부터, data §3). 카드 8 맞춤 해설은 뒤늦게 올 수 있고,
// 없으면(LLM 실패, 모델 미정 OQ-003) 8을 빼고 보여 준다. 인물 그래픽은 #23 전이라 자리만 둔다
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { CardImage } from "@/components/CardImage";
import { Card, Chip, GameScreen, PrettyLines } from "@/components/game";
import { GameImage } from "@/components/GameImage";
import { GameVideo } from "@/components/GameVideo";
import { ErrorLine } from "@/components/Screen";
import { showSplashOnNextHome } from "@/components/splash";
import { characterImage } from "@/lib/character-image";
import { playSound } from "@/lib/sound";
import { traitImage } from "@/lib/trait-image";
import { leaveRoom } from "@/server/actions/leave-room";
import { endRoom } from "@/server/actions/end-room";
import { getReveal } from "@/server/actions/get-reveal";
import { replay } from "@/server/actions/replay";
import type { RevealBody, Who } from "@/server/reveal";
import type { RoomState } from "@/server/rooms/core";
import type { VideoId } from "@/lib/video";

const MIN_PLAYERS = 4;
// V-07 막대 화면이 켜지는 영상 재생 시각(초). 이때 RV-02 를 낸다 (video/PLAN.md VQ-17 `제안`: 영상은 이 자리에 소리를 비워 둠)
const RV02_AT_S = 4.25;

type Loaded = { body: RevealBody; personal: string | null };

export function Reveal({
  gameId,
  state,
  top,
  reload,
}: {
  gameId: string;
  state: RoomState;
  top: ReactNode;
  reload: (since?: number) => Promise<void>;
}) {
  const router = useRouter();
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [pending, startTransition] = useTransition();
  const seq = useRef(0);
  const stung = useRef(false); // 엔딩 소리를 이 화면에서 이미 냈는가

  // 마지막 "홈으로"가 바로 뜨게 홈을 미리 받아 둔다 (QA #136)
  useEffect(() => {
    router.prefetch("/");
  }, [router]);

  // 방 상태를 다시 읽을 때마다(신호 "reveal" 포함) 같이 다시 읽는다: 카드 8이 뒤늦게 채워진다
  useEffect(() => {
    const my = ++seq.current;
    void getReveal(gameId).then((r) => {
      if (my !== seq.current) return;
      if ("error" in r) return setError(r.error);
      setError(null);
      setData({ body: r.body, personal: r.personal });
    });
  }, [gameId, state]);

  if (!data) {
    return (
      <GameScreen top={top}>
        <h2 className="text-(length:--text-xl) font-extrabold">해설</h2>
        {error ? (
          <ErrorLine message={error} />
        ) : (
          <p className="text-(length:--text-md) text-(--color-text-muted)">
            해설을 불러오고 있어요
          </p>
        )}
      </GameScreen>
    );
  }

  const cards = buildCards(data, state.game?.characters ?? []);
  const last = cards.length; // 마지막 다음 칸이 카드 10 (다시 하기 / 홈으로)
  const at = Math.min(index, last);
  const connected = state.players.filter((p) => !p.left).length;

  // 카드 넘김 RV-04. 이 폰만 (sound.md)
  function turn(to: number) {
    setIndex(to);
    playSound("rv-04", { isHost: false });
  }

  function act(run: () => Promise<{ error: string } | { ok: true }>, after?: () => void) {
    setError(null);
    startTransition(async () => {
      const since = performance.now();
      const r = await run();
      if ("error" in r) return setError(r.error);
      // 다른 화면으로 떠나면(홈으로) 방을 다시 읽지 않는다. 다시 읽기를 기다리느라 홈이 늦게 떴다 (QA #136)
      if (after) return after();
      await reload(since);
    });
  }

  if (at === last) {
    const canReplay = connected >= MIN_PLAYERS; // AC-070-2
    return (
      <GameScreen
        top={top}
        // 그래픽이 없어 위가 비어 보여 글을 세로 가운데에 둔다 (#212)
        center
        bottom={
          <>
            <ErrorLine message={error} />
            {state.me.isHost && (
              <>
                {!canReplay && (
                  <p className="text-center text-(length:--text-sm) text-(--color-text-muted)">
                    {MIN_PLAYERS}명부터 시작해요
                  </p>
                )}
                <Button
                  disabled={pending || !canReplay}
                  onClick={() => act(() => replay({ roomId: state.roomId }))}
                >
                  다시 하기
                </Button>
              </>
            )}
            <Button
              variant="secondary"
              disabled={pending}
              onClick={() =>
                // 방장의 홈으로는 방을 끝내고(endRoom), 참가자의 홈으로는 나만 나간다(leaveRoom) (spec S-12 10번)
                act(
                  () =>
                    state.me.isHost
                      ? endRoom({ roomId: state.roomId })
                      : leaveRoom({ roomId: state.roomId }),
                  () => {
                    showSplashOnNextHome();
                    router.push("/");
                  },
                )
              }
            >
              홈으로
            </Button>
            <Button variant="secondary" disabled={pending} onClick={() => turn(last - 1)}>
              이전
            </Button>
          </>
        }
      >
        <h2 className="text-(length:--text-xl) font-extrabold">한 판 더 할까요?</h2>
        <p className="text-(length:--text-md) text-(--color-text-muted)">
          {state.me.isHost
            ? "다시 하면 같은 방에서 범인과 단서를 새로 정해요"
            : "방장이 다시 하기를 고르면 새 판이 시작돼요"}
        </p>
      </GameScreen>
    );
  }

  const card = cards[at];
  const isHost = state.me.isHost;
  // 엔딩 소리 (방장 폰, 한 번). 영상 소리와 겹치지 않게 (PLAN.md §1, RULES R-13):
  // - RV-01 검거 성공: V-06 이 끝난 뒤
  // - RV-02 방송 중단: V-07 재생 시각 RV02_AT_S 에 (VQ-17 `제안`). 영상을 늦게 불러와도 맞게 currentTime 으로 본다
  // 못 틀면 바로 낸다. 그 전에 카드를 넘기거나 이미 본 영상이면(새로 고침) 내지 않는다
  const caught = data.body.ending.outcome === "caught";
  const endingSting = () => {
    if (stung.current) return;
    stung.current = true;
    playSound(caught ? "rv-01" : "rv-02", { isHost });
  };
  return (
    <GameScreen
      top={top}
      graphic={
        card.video ? (
          <GameVideo
            key={card.video}
            id={card.video}
            gameId={gameId}
            isHost={isHost}
            onEnded={at === 0 ? (how) => (caught || how === "skipped") && endingSting() : undefined}
            onTime={at === 0 && !caught ? (t) => t >= RV02_AT_S && endingSting() : undefined}
          />
        ) : (
          card.image && <GameImage key={card.image} src={card.image} />
        )
      }
      bottom={
        <>
          <Button onClick={() => turn(at + 1)}>다음</Button>
          {at > 0 && (
            <Button variant="secondary" onClick={() => turn(at - 1)}>
              이전
            </Button>
          )}
        </>
      }
    >
      <p className="text-(length:--text-sm) text-(--color-text-muted) tabular-nums">
        {at + 1}/{last + 1}
      </p>
      <h2 className="text-(length:--text-xl) font-extrabold">{card.title}</h2>
      {card.body}
    </GameScreen>
  );
}

// 인물(역할과 이름)을 앞에, 실제 사람(닉네임)을 뒤에 (#173)
const name = (w: Who) => `${w.character} (${w.nickname})`;

function Text({ children }: { children: ReactNode }) {
  return <p className="text-(length:--text-md) whitespace-pre-line">{children}</p>;
}

// Card 의 left 와 같은 기준 (#202)
function LeftText({ text }: { text: string }) {
  return (
    <p className="w-full text-left text-(length:--text-md)">
      <PrettyLines text={text} />
    </p>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="flex w-full flex-col gap-(--space-2)">{children}</ul>;
}

/** 시나리오 시각 "R2" 처럼 라운드를 가리키는 값은 "라운드 2" 로 보여 준다 */
function timeLabel(at: string): string {
  const round = /^R(\d)$/.exec(at);
  return round ? `라운드 ${round[1]}` : at;
}

/**
 * 해설 순서 목록 (#214): 점과 세로선으로 위에서 아래로 잇는다. label(시각)이 있으면 굵게 한 줄, 글은 그 아래.
 * 카드 4 "그날 밤"(시각 + 사건)과 카드 7 "3주 차 사고의 진실"(문장 하나씩)에 쓴다. 데이터 순서 그대로 보여 준다.
 * 라운드 단서 타임라인(#182)처럼 점과 글을 맞추려고 왼쪽 정렬한다 (DESIGN.md 원칙 3 의 예외)
 */
function Steps({ items }: { items: { label?: string; text: string }[] }) {
  return (
    <ol className="flex w-full flex-col rounded-(--radius-sm) bg-(--color-surface) p-(--space-3) text-left">
      {items.map((t, i) => (
        <li key={i} className="flex gap-(--space-3)">
          <span aria-hidden className="flex w-2 shrink-0 flex-col items-center pt-(--space-2)">
            <span className="size-2 rounded-(--radius-full) bg-(--color-text)" />
            {i < items.length - 1 && <span className="w-px flex-1 bg-(--color-border)" />}
          </span>
          <span
            className={`flex min-w-0 flex-1 flex-col gap-(--space-1) ${i < items.length - 1 ? "pb-(--space-4)" : ""}`}
          >
            {t.label && (
              <span className="text-(length:--text-md) font-bold tabular-nums">{t.label}</span>
            )}
            {/* 줄바꿈은 #202 와 같이 PrettyLines (줄마다 고르게 접기) */}
            <span
              className={`text-(length:--text-md) ${t.label ? "text-(--color-text-muted)" : ""}`}
            >
              <PrettyLines text={t.text} />
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** 카드 7: 첫 줄("3주 차 절벽 로프 미션.")은 이름표, 나머지는 한 줄씩 순서 목록으로. 시나리오 글은 그대로 둔다 */
function PastTruth({ text }: { text: string }) {
  const [head, ...rest] = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  if (rest.length === 0) return <LeftText text={text} />;
  return (
    <>
      <Chip>{head.replace(/[.。]$/, "")}</Chip>
      <Steps items={rest.map((l) => ({ text: l }))} />
    </>
  );
}

// image: 영상이 없는 카드의 그래픽 (#204). 범인 카드는 인물 큰 그림, 유령이 본 장면은 특징 그림
type RevealCard = { title: string; body: ReactNode; video?: VideoId; image?: string };

/** 카드 1~9. 맞춤 해설(8)이 없으면 뺀다. 범인이 나가 온 해설이면 3, 9 도 뺀다 (spec S-12).
 * 영상: 카드 1 엔딩 V-06 검거 성공 / V-07 방송 중단, 카드 7 과거 사고 V-09 (PLAN.md §1) */
/** 투표 결과 줄의 작은 인물 썸네일 (#204). 글 줄 높이에 맞춘 32px */
function Thumb({ id }: { id: string }) {
  return (
    <span className="w-8 shrink-0">
      <CardImage src={characterImage(id, "thumb")} ratio="1 / 1" sizes="32px" />
    </span>
  );
}

// 해설 카드에 붙이는 인물 썸네일 (#194). Who 에는 인물 표기 전체만 있어 공용 인물 표(#180)에서 이름과 역할로 찾는다
type Characters = NonNullable<RoomState["game"]>["characters"];
const characterIdOf = (w: Who, chars: Characters) =>
  chars.find((c) => `${c.role} ${c.name}` === w.character)?.id ?? "";

function buildCards({ body, personal }: Loaded, chars: Characters): RevealCard[] {
  const cards: RevealCard[] = [
    {
      title: body.ending.text,
      video: body.ending.outcome === "caught" ? "v-06" : "v-07",
      body: (
        <Text>
          {body.ending.culpritLeft
            ? `범인 ${name(body.culprit.who)}이 자리를 떠나 방송이 중단됐어요`
            : body.ending.outcome === "caught"
              ? "범인을 지목했어요"
              : "범인을 찾지 못해 방송이 멈췄어요"}
        </Text>
      ),
    },
    {
      title: "범인",
      // 누가 범인이든 같은 인물 그림이다 (ART.md §6 범인 전용 그림 없음)
      image: characterImage(characterIdOf(body.culprit.who, chars)) ?? undefined,
      body: (
        <>
          <Text>{name(body.culprit.who)}</Text>
          <Text>{body.culprit.motive}</Text>
        </>
      ),
    },
    // 범인이 나가 판정 없이 온 해설이면 3 투표 결과, 9 맞힌 사람을 뺀다 (D-025)
    ...(body.ending.culpritLeft
      ? []
      : [
          {
            title: "투표 결과",
            body: body.votes.map((v) => (
              <div key={v.round} className="flex w-full flex-col gap-(--space-2)">
                {body.votes.length > 1 && (
                  <p className="text-(length:--text-sm) text-(--color-text-muted)">
                    {v.round === 1 ? "첫 투표" : "재투표"}
                  </p>
                )}
                <List>
                  {v.picks.length === 0 ? (
                    <Card>아무도 투표하지 않았어요</Card>
                  ) : (
                    v.picks.map((p) => (
                      <Card key={`${p.voter.nickname}-${p.target.nickname}`}>
                        <span className="flex items-center justify-center gap-(--space-2)">
                          <Thumb id={characterIdOf(p.voter, chars)} />
                          {name(p.voter)} → {name(p.target)}
                          <Thumb id={characterIdOf(p.target, chars)} />
                        </span>
                      </Card>
                    ))
                  )}
                </List>
              </div>
            )),
          },
        ]),
    {
      title: "그날 밤",
      body: (
        <>
          <Steps items={body.timeline.map((t) => ({ label: timeLabel(t.at), text: t.text }))} />
          <p className="text-(length:--text-sm) text-(--color-text-muted)">범인의 결정적 실수</p>
          <Text>{body.mistake}</Text>
        </>
      ),
    },
    {
      title: "유령이 본 장면",
      image: traitImage(body.ghost.trait) ?? undefined,
      body: (
        <>
          {body.ghost.seenBy && (
            <p className="text-(length:--text-sm) text-(--color-text-muted)">
              유령 {name(body.ghost.seenBy)}
            </p>
          )}
          <Text>{body.ghost.trait}</Text>
          <p className="text-(length:--text-sm) text-(--color-text-muted)">
            이번 판에서 이 특징에 해당한 사람
          </p>
          <List>
            {body.ghost.matches.map((w) => (
              <Card key={w.nickname}>{name(w)}</Card>
            ))}
          </List>
        </>
      ),
    },
    {
      title: "헷갈리게 한 단서",
      body: (
        <List>
          {body.redHerrings.map((r) => (
            <Card key={r.clue} left>
              <PrettyLines text={r.clue} />
              <span className="block text-pretty text-(--color-text-muted)">
                {r.suspect}: {r.truth}
              </span>
            </Card>
          ))}
        </List>
      ),
    },
    {
      title: "3주 차 사고의 진실",
      body: <PastTruth text={body.pastTruth} />,
      // V-09 가 나오는 동안 RV-03 BGM 은 줄이지 않는다 (R-13 "개발과 정한다", `제안` #112):
      // 겹치면 앱 소리가 우선이고, V-09 소리는 멜로디 없이 밤바람과 파도만 작게 깔도록 만들어 피아노와 겹쳐도 된다.
      // 카드는 각자 금방 넘겨서 BGM 을 줄였다 키우면 그 사이 오르내림이 더 어수선하다
      video: "v-09",
    },
  ];
  if (personal) cards.push({ title: "우리 판 이야기", body: <Text>{personal}</Text> });
  if (body.ending.culpritLeft) return cards;
  cards.push({
    title: "정확히 추리한 사람",
    body:
      body.solvers.length === 0 ? (
        <Text>이번엔 범인이 이겼어요</Text>
      ) : (
        <List>
          {body.solvers.map((w) => (
            <Card key={w.nickname}>
              <span className="flex flex-col items-center gap-(--space-2)">
                <span className="w-24">
                  <CardImage
                    src={characterImage(characterIdOf(w, chars), "thumb")}
                    ratio="1 / 1"
                    sizes="96px"
                  />
                </span>
                {name(w)}
              </span>
            </Card>
          ))}
        </List>
      ),
  });
  return cards;
}
