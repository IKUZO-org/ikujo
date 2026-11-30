"use client";
// 상단 고정 바 (spec §2 공통 틀, PRD §13, DESIGN.md §6 TopBar): 높이 52px + 위 안전 영역, 3칸.
// 왼쪽: 설정(S-13) 아이콘과 내 인물 이름, 가운데: 지금 단계, 오른쪽: 남은 시간.
// PRD §13 은 사건 제목이지만 내 인물 이름을 둔다 (#171)
// 등장인물 보기 아이콘은 #73(설정) 범위 밖이라 두지 않았다
// 내 인물 이름을 누르면 내 인물 카드를 다시 본다 (#230). S-08 인물 카드와 같은 틀(GameScreen)로 화면 전체를 덮어
// 그림과 글이 처음 카드와 같은 방식으로 보인다. 자기가 열어 보는 것이라 "나만 보기" 띠, 테두리, 가리기는 두지 않는다
// (사용자 요청, DESIGN.md §4 개인 화면 표시와 다름. 이슈와 작업 기록에 남김).
// 내용은 getMine 결과(card)만 쓴다 (AC-030). 처음 한 번은 이름 아래 말풍선으로 알려 준다
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/Button";
import { GameScreen, Timer } from "@/components/game";
import { SettingsButton } from "@/components/settings";
import { phaseLabel } from "@/lib/phase-label";
import { readItem, writeItem } from "@/lib/session-item";

// 말풍선이 떠 있는 시간. 누르면 바로 닫는다 (Toast 3초보다 길게: 상단 바 왼쪽 끝이라 늦게 볼 수 있다)
const HINT_MS = 6000;

export function PhaseBar({
  characterName,
  phase,
  remainingMs,
  talking = false,
  dead = false,
  card,
  hintKey = null,
}: {
  /** 내 인물 이름. 인물이 정해지기 전에는 빈 문자열 */
  characterName: string;
  phase: string | null;
  remainingMs: number | null;
  /** 안내에서 토론으로 바뀌고 토스트가 사라졌는지. 라운드 문구가 "토론 중"으로 바뀐다 (#138, #184) */
  talking?: boolean;
  /** r2 부터 희생자 폰(유령 모드). 라운드 문구가 "사망" (QA #136) */
  dead?: boolean;
  /** 이름을 눌렀을 때 보일 내 인물 카드 (그림, 글). 없으면 이름은 누를 수 없다 */
  card?: { art: ReactNode; details: ReactNode };
  /** 처음 한 번 말풍선 키 (판마다). null 이면 띄우지 않는다 */
  hintKey?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const hint = useOnceHint(card ? hintKey : null);
  const canOpen = !!card && characterName !== "";

  return (
    <header className="sticky top-0 z-10 shrink-0 bg-(--color-bg) pt-[env(safe-area-inset-top)] text-(--color-text)">
      <div className="grid h-13 grid-cols-[1fr_auto_1fr] items-center gap-(--space-2) border-b border-(--color-border) px-(--space-4)">
        <span className="relative flex min-w-0 items-center">
          <SettingsButton />
          {canOpen ? (
            <button
              type="button"
              aria-label={`내 인물 카드 보기: ${characterName}`}
              onClick={() => {
                hint.dismiss();
                setOpen(true);
              }}
              className="flex min-h-11 min-w-0 items-center text-(length:--text-sm) text-(--color-text-muted) underline decoration-(--color-border) underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-text)"
            >
              <span className="truncate">{characterName}</span>
            </button>
          ) : (
            <span className="truncate text-(length:--text-sm) text-(--color-text-muted)">
              {characterName}
            </span>
          )}
          {canOpen && hint.show && <Hint onClose={hint.dismiss} />}
        </span>
        <h1 className="text-center text-(length:--text-md) font-bold">
          {phaseLabel(phase, { talking, dead })}
        </h1>
        <span className="flex justify-end">
          <Timer ms={remainingMs} label="남은 시간" />
        </span>
      </div>
      {/* 상단 바(sticky z-10) 안에 두면 그 층에 갇혀 아래 화면 요소가 위로 올 수 있어 body 로 옮겨 그린다 */}
      {open &&
        card &&
        createPortal(<MyCard card={card} onClose={() => setOpen(false)} />, document.body)}
    </header>
  );
}

/**
 * 내 인물 카드 다시 보기. S-08 과 같은 GameScreen(그래픽 영역 + 글)으로 화면 전체를 덮고 바로 내용을 보인다.
 * 상단 바 자리에는 같은 높이의 "내 인물 카드" 바를 둔다. Esc 나 "닫기" 로 원래 화면으로
 */
function MyCard({
  card,
  onClose,
}: {
  card: { art: ReactNode; details: ReactNode };
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="내 인물 카드"
      className="fixed inset-0 z-40 flex justify-center bg-(--color-bg)"
    >
      <div className="w-full max-w-[430px]">
        <GameScreen
          // 처음 카드의 "나만 보기" 띠(34px) + 상단 바(52px) 높이와 아래 안내 한 줄을 맞춰 그림 영역 크기가 같게 한다
          top={
            <div className="shrink-0 bg-(--color-bg) pt-[env(safe-area-inset-top)]">
              <div className="flex h-[calc(34px+var(--spacing)*13)] items-end justify-center border-b border-(--color-border) px-(--space-4) pb-(--space-4)">
                <h2 className="text-(length:--text-md) font-bold">내 인물 카드</h2>
              </div>
            </div>
          }
          graphic={card.art}
          bottom={
            <>
              <p className="text-center text-(length:--text-sm) text-(--color-text-muted)">
                설정 옆 이름을 누르면 언제든 다시 볼 수 있어요
              </p>
              <Button onClick={onClose}>닫기</Button>
            </>
          }
        >
          {card.details}
        </GameScreen>
      </div>
    </div>
  );
}

/** 이름 아래 말풍선: "내 이름을 누르면 인물 카드를 다시 볼 수 있어요". 누르면 닫힌다 */
function Hint({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className="screen-enter absolute top-full left-0 z-30 mt-(--space-2) w-max max-w-[calc(100vw-var(--space-4)*2)] rounded-(--radius-md) bg-(--color-surface) px-(--space-3) py-(--space-2) text-left text-(length:--text-sm) font-bold text-(--color-text) shadow-(--shadow-overlay)"
    >
      {/* 이름 쪽을 가리키는 꼬리 */}
      <span
        aria-hidden
        className="absolute -top-1 left-(--space-6) size-2 rotate-45 bg-(--color-surface)"
      />
      <span role="status">내 이름을 누르면 인물 카드를 다시 볼 수 있어요</span>
    </button>
  );
}

/**
 * 판마다 한 번만 보이는 안내. 이 폰의 sessionStorage 에 본 것을 적어 새로 고쳐도 다시 띄우지 않는다 (편의용이라 실패해도 된다).
 * 처음 보인 순간에 적어 둔다: 단계가 바뀌어 상단 바가 다시 그려져도 또 뜨지 않게
 */
function useOnceHint(key: string | null) {
  const fresh = (k: string | null) => k !== null && readItem(k) === null;
  const [state, setState] = useState(() => ({ key, show: fresh(key) }));
  // 키가 나중에 생기거나(내 인물을 늦게 받음) 바뀌면 다시 본다 (렌더 중 state 맞추기)
  if (state.key !== key) setState({ key, show: fresh(key) });
  const show = state.key === key && state.show;
  useEffect(() => {
    if (!show || key === null) return;
    writeItem(key, "1");
    const t = setTimeout(() => setState((s) => ({ ...s, show: false })), HINT_MS);
    return () => clearTimeout(t);
  }, [show, key]);
  return { show, dismiss: () => setState((s) => ({ ...s, show: false })) };
}
