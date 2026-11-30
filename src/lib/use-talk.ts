"use client";
// 라운드 안내에서 토론으로 바뀌면 "토론 시작" 토스트를 3초 띄우고 (#184),
// 토스트가 사라지면 모든 폰이 같이 "토론 중"이 된다 (#138, docs 에 없는 동작을 요청에 따라 더함).
// 모든 폰은 phase 신호를 받고 같은 상태를 다시 읽으므로 거의 같은 순간에 바뀐다.
// 이 폰에서 안내를 본 적이 있을 때만 토스트를 띄운다: 토론 중에 새로 고치면 바로 "토론 중"
import { useEffect, useRef, useState } from "react";

export const TALK_TOAST_MS = 3000; // DESIGN.md §6 Toast "3초 뒤 사라짐"

type Step = { key: string; step: "toast" | "talk" };

/**
 * key: 라운드 안내와 토론일 때 `${gameId}:${라운드 번호}`, 아니면 null.
 * inTalk: 토론(r1~r3)에 들어왔는지
 */
export function useTalk(key: string | null, inTalk: boolean): { toast: boolean; talking: boolean } {
  const [step, setStep] = useState<Step | null>(null);
  // 이 라운드 안내를 본 적이 있는지
  const waited = useRef<string | null>(null);

  useEffect(() => {
    if (key && !inTalk) waited.current = key;
  }, [key, inTalk]);

  useEffect(() => {
    if (!key || !inTalk) return;
    const fresh = waited.current === key;
    // 상태는 타이머 안에서만 바꾼다 (effect 본문에서 바로 바꾸지 않게)
    const first = setTimeout(() => setStep({ key, step: fresh ? "toast" : "talk" }), 0);
    const done = fresh ? setTimeout(() => setStep({ key, step: "talk" }), TALK_TOAST_MS) : null;
    return () => {
      clearTimeout(first);
      if (done) clearTimeout(done);
    };
  }, [key, inTalk]);

  const now = key && inTalk && step?.key === key ? step.step : null;
  return { toast: now === "toast", talking: now === "talk" };
}
