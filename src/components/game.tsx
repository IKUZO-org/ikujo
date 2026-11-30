// 게임 화면 조각 (DESIGN.md §3, §4, §6): 화면 틀, 개인 화면 표시, 타이머, 탭, 카드, 가리기, 뱃지.
// 색, 글자, 간격은 토큰 이름만 쓴다 (§5). 넓은 화면 분기 없음 (§2)
"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";

// 화면 틀 -----------------------------------------------------------------------

/**
 * 게임 화면 틀 (§3): [나만 보기 띠] 상단 바 / 그래픽(바탕 전체) 위에 가운데 정렬 글 / 아래 고정 버튼.
 * 그래픽은 상단 바 아래부터 아래 버튼 조금 위까지 깔고, 글은 바탕색으로 가는 그라데이션 위에 얹는다 (#183, DESIGN.md 원칙 3과 다름).
 * 그래픽이 없으면 그라데이션 없이 검정 그대로 둔다 (PRD §24).
 * isPrivate: 개인(비밀) 화면 표시. 5px 테두리 + 맨 위 "나만 보기" 띠 (§4). 범인에게도 같은 모양
 * 틀은 화면 높이(100dvh)에 고정하고 가운데만 스크롤한다. 상단 바와 아래 버튼은 늘 화면 안에 있다 (#169)
 * scrollKey: 바뀌면 가운데 스크롤을 맨 위로 돌린다 (라운드 탭 전환)
 * center: 그래픽 없는 화면에서 글을 아래 버튼 위가 아니라 가운데 영역의 세로 가운데에 둔다 (해설 마지막 "한 판 더", #212)
 */
export function GameScreen({
  top,
  graphic,
  cover,
  children,
  bottom,
  isPrivate = false,
  scrollKey,
  center = false,
}: {
  top?: ReactNode;
  graphic?: ReactNode;
  /** 개인 내용 가림 버튼 (usePrivateReveal). 그래픽 대신 글 위 빈 칸에 둔다 */
  cover?: ReactNode;
  children: ReactNode;
  bottom?: ReactNode;
  isPrivate?: boolean;
  scrollKey?: string;
  center?: boolean;
}) {
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [scrollKey]);
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-(--color-bg) text-(--color-text)">
      {isPrivate && <PrivateBand />}
      {top}
      {/* 그래픽은 상단 바 아래~아래 버튼 위 전체에 깔고 제자리에 둔다. 글은 그 위에서만 스크롤된다 (#183) */}
      <div className="relative min-h-0 flex-1">
        {graphic && (
          <div className="absolute inset-x-0 top-0 bottom-(--space-3) flex">{graphic}</div>
        )}
        {/* 상단 바는 그대로 두고 본문과 버튼만 살짝 나타난다 (QA #136) */}
        <main ref={mainRef} className="screen-enter absolute inset-0 flex flex-col overflow-y-auto">
          {/* 가림 버튼은 글 위 빈 칸에 둔다: 글이 길어도 가려지지 않고, 빈 칸을 끌어도 글이 스크롤된다 */}
          <div className={`flex flex-1 ${center ? "" : "min-h-24"}`}>{cover}</div>
          <div
            className={`flex shrink-0 flex-col items-center gap-(--space-2) px-(--space-4) pb-(--space-3) text-center ${
              graphic ? "bg-(image:--graphic-fade) pt-(--graphic-fade-height)" : "pt-(--space-4)"
            }`}
          >
            {children}
          </div>
          {/* 위아래 빈 칸이 같이 늘어나 글이 세로 가운데에 온다 */}
          {center && <div className="flex-1" />}
        </main>
      </div>
      {bottom && (
        <div className="screen-enter flex shrink-0 flex-col gap-(--space-2) bg-(--color-bg) px-(--space-4) pt-(--space-3) pb-[max(env(safe-area-inset-bottom),var(--space-4))]">
          {bottom}
        </div>
      )}
      {isPrivate && (
        // 화면 가장자리 테두리. 누르는 것을 막지 않게 pointer-events-none
        <div
          aria-hidden
          className="pointer-events-none fixed inset-y-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-[5px] border-(--color-private-bg)"
        />
      )}
    </div>
  );
}

function PrivateBand() {
  return (
    <div className="flex h-[calc(34px+env(safe-area-inset-top))] shrink-0 items-end justify-center bg-(--color-private-bg) pb-(--space-2) text-(length:--text-sm) font-bold text-(--color-text)">
      <span className="flex items-center gap-(--space-1)">
        <EyeIcon size={16} />
        나만 보기
      </span>
    </div>
  );
}

// 타이머 ------------------------------------------------------------------------

/** 분:초 알약 (§6 Timer). 60초 남으면 레드 면 */
export function Timer({ ms, label }: { ms: number | null; label: string }) {
  if (ms === null) return null;
  const total = Math.ceil(Math.max(0, ms) / 1000);
  const text = `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  const ending = total <= 60;
  return (
    <span
      role="timer"
      aria-label={`${label} ${Math.floor(total / 60)}분 ${total % 60}초`}
      className={`inline-flex h-8 items-center rounded-(--radius-full) border-[1.5px] px-(--space-3) text-(length:--text-md) font-bold tabular-nums ${
        ending
          ? "border-(--color-primary) bg-(--color-primary) text-(--color-text)"
          : "border-(--color-text) text-(--color-text)"
      }`}
    >
      {text}
    </span>
  );
}

// 탭 ---------------------------------------------------------------------------

/** 두 칸 같은 폭 탭 (§6 Tabs). dot: 새 단서 점 (점 + 글로 알림, §7) */
export function Tabs<T extends string>({
  value,
  onChange,
  items,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: string; dot?: boolean }[];
}) {
  return (
    <div role="tablist" className="grid grid-cols-2 gap-(--space-2)">
      {items.map((it) => {
        const on = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(it.value)}
            className={`flex min-h-11 items-center justify-center gap-(--space-2) rounded-(--radius-sm) border-[1.5px] text-(length:--text-md) font-bold transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-text) ${
              on
                ? "border-(--color-text) text-(--color-text)"
                : "border-(--color-border) text-(--color-text-muted)"
            }`}
          >
            {it.label}
            {it.dot && (
              <>
                <span
                  aria-hidden
                  className="size-[7px] rounded-(--radius-full) bg-(--color-primary)"
                />
                <span className="sr-only">새 단서</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

// 카드, 뱃지, 이름표 -----------------------------------------------------------------

/** 목록 한 줄 카드 (§6 Card). 기본은 가운데 정렬.
 * `left`: 여러 줄로 읽는 글(단서, 해설)만 왼쪽 정렬 (#202) */
export function Card({ children, left = false }: { children: ReactNode; left?: boolean }) {
  return (
    <li
      className={`w-full rounded-(--radius-sm) bg-(--color-surface) p-(--space-3) text-(length:--text-md) whitespace-pre-line ${left ? "text-left" : "text-center"}`}
    >
      {children}
    </li>
  );
}

/**
 * 글의 줄(\n)마다 따로 두고, 줄 안에서 접힐 때 끝줄이 한 어절로 남지 않게 한다 (text-pretty, #202).
 * balance 는 두 줄 길이만 맞추느라 "바꾸라고 / 했다." 처럼 뜻 중간을 잘라서 쓰지 않는다.
 * keep-all 은 앱 전체에 그대로 두고 이 컴포넌트 안에서만 줄 끝을 다듬는다
 */
export function PrettyLines({ text }: { text: string }) {
  return text.split("\n").map((l, i) => (
    <span key={i} className="block text-pretty">
      {l}
    </span>
  ));
}

/** "새 단서" 표시: 레드 알약 (§6 화면 안에서 같이 쓰는 모양) */
export function NewBadge() {
  return (
    <span className="rounded-(--radius-full) bg-(--color-primary) px-(--space-2) py-0.5 text-(length:--text-sm) font-bold text-(--color-text)">
      새 단서
    </span>
  );
}

/** 이름표 칩: 비밀, 알리바이처럼 한 줄 앞에 붙는 이름 */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-(--radius-full) border-[1.2px] border-(--color-text) px-(--space-2) py-0.5 text-(length:--text-sm) font-bold">
      {children}
    </span>
  );
}

/**
 * 잠깐 떴다 사라지는 알림 (§6 Toast 모양): surface 면, radius-md, text-md, shadow-overlay.
 * 자리는 §6 대로 화면 맨 위 상단 바 바로 아래에 고정해 띄운다.
 * 언제 없앨지는 부르는 쪽이 정한다 (3초). 누르는 것을 막지 않는다
 */
export function Toast({ children }: { children: ReactNode }) {
  // Screen 상단 바 높이(h-13) + 안전 영역 아래
  return (
    <div
      role="status"
      aria-live="polite"
      className="screen-enter pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+var(--spacing)*13+var(--space-2))] z-30 flex justify-center"
    >
      <p className="rounded-(--radius-md) bg-(--color-surface) px-(--space-4) py-(--space-3) text-center text-(length:--text-md) font-bold text-(--color-text) shadow-(--shadow-overlay)">
        {children}
      </p>
    </div>
  );
}

// 시트, 덮는 화면 -------------------------------------------------------------------

/**
 * 아래에서 올라오는 시트 (§6 Sheet). surface 면, 위 모서리 radius-md, shadow-overlay, 뒤는 검게 가림, 손잡이 막대.
 * 뒤를 누르거나 Esc, "닫기" 로 닫는다.
 * 내용이 길어도 화면 맨 위까지 차지 않게 위에 뒤(64px, 누르는 곳 44px 이상)를 남긴다: 단서가 길면 뒤를 누를 자리가 없었다 (#209)
 */
export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-30 flex justify-center pt-[calc(env(safe-area-inset-top)+var(--space-6)*2)]">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-(--color-bg)/80"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative mt-auto flex max-h-full w-full max-w-[430px] flex-col overflow-y-auto gap-(--space-3) rounded-t-(--radius-md) bg-(--color-surface) px-(--space-4) pt-(--space-2) pb-[max(env(safe-area-inset-bottom),var(--space-4))] text-center text-(--color-text) shadow-(--shadow-overlay)"
      >
        <span
          aria-hidden
          className="mx-auto h-1 w-10 rounded-(--radius-full) bg-(--color-text-muted)"
        />
        <h2 className="text-(length:--text-xl) font-extrabold">{title}</h2>
        {children}
        <Button variant="secondary" onClick={onClose}>
          닫기
        </Button>
      </div>
    </div>
  );
}

/**
 * 화면 전체를 덮는 연출 (§3 "가상 폰 연출은 화면 전체를 덮고, 닫으면 원래 화면으로", S-14).
 * 게임 속 모양으로 새로 그린다: 실제 방송사, 앱 모양을 따라 하지 않는다 (BR-008).
 * graphic: 그래픽 영역에 넣을 영상, 그림. 없으면 검정 그대로 (PRD §24)
 */
export function Cover({
  label,
  title,
  children,
  graphic,
  action,
  onClose,
}: {
  label: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  graphic?: ReactNode;
  action: string;
  onClose: () => void;
}) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      className="fixed inset-0 z-40 flex justify-center bg-(--color-bg)"
    >
      <div className="flex min-h-dvh w-full max-w-[430px] flex-col px-(--space-4) pt-[env(safe-area-inset-top)] text-(--color-text)">
        <div aria-hidden className="flex min-h-24 flex-1 bg-(--color-bg)">
          {graphic}
        </div>
        <div className="flex flex-col items-center gap-(--space-2) pb-(--space-3) text-center">
          {label}
          <h2 className="text-(length:--text-xl) font-extrabold">{title}</h2>
          {children}
        </div>
        <div className="pt-(--space-3) pb-[max(env(safe-area-inset-bottom),var(--space-4))]">
          <Button autoFocus onClick={onClose}>
            {action}
          </Button>
        </div>
      </div>
    </div>
  );
}

// 가리기 -------------------------------------------------------------------------

/**
 * 개인 내용은 처음에 가려 두고 눌러서 본다 (§4 `제안`, 옆 사람 시선).
 * 가린 상태에서는 그래픽 영역 자리에 눈 아이콘 + "눌러서 보기" (§6 PrivateReveal)
 */
export function usePrivateReveal() {
  const [open, setOpen] = useState(false);
  const hide = () => setOpen(false);
  const cover = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="flex w-full flex-1 flex-col items-center justify-center gap-(--space-2) text-(length:--text-md) font-bold text-(--color-text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-text)"
    >
      <EyeIcon size={24} />
      눌러서 보기
    </button>
  );
  return { open, cover, hide };
}

// 아이콘 -------------------------------------------------------------------------

export function EyeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
