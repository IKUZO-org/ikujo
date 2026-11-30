"use client";
// 랜딩 (#146): 앱을 켤 때(홈을 새로 열 때) LAST ONE 로고만 2초 보여 주고 홈으로 넘어간다.
// docs(PRD, spec)에 없는 화면을 요청에 따라 더했다. 흐름은 "랜딩 → (처음 연 사람은 온보딩) → 홈".
// - 한 판을 마치고 해설 끝 "홈으로"로 돌아올 때도 다시 띄운다 (#168, showSplashOnNextHome)
// - 그 밖에 앱 안에서 홈으로 돌아올 때는 띄우지 않는다 (홈을 한 번도 안 거쳤으면 처음 홈에서 한 번 뜬다)
// - 방 링크(/room/…, /nickname?code=…)로 바로 들어오면 홈을 거치지 않으므로 뜨지 않는다
// - 로고는 검정 바탕 위, 폭 150px 이상 (ART.md §12). 못 불러오면 글자로
// - 움직임 줄이기 설정이면 서서히 사라지지 않고 바로 닫힌다 (DESIGN.md §7)
// - 꾸밈이라 화면 읽기 프로그램에는 읽히지 않게 한다 (홈 내용이 바로 읽힌다)
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

export const SPLASH_MS = 2000;
const FADE_MS = 240; // --duration-base

// 다음에 홈을 보일 때 로고를 띄울지. 페이지를 새로 열면 처음부터 띄운다.
// cacheComponents 로 홈이 숨겨졌다 다시 보일 때도 이 값을 다시 읽도록 구독한다
let wanted = true;
const listeners = new Set<() => void>();
function setWanted(v: boolean) {
  wanted = v;
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function showSplashOnNextHome() {
  setWanted(true);
}

export function Splash() {
  const show = useSyncExternalStore(
    subscribe,
    () => wanted,
    () => true,
  );
  const [fading, setFading] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    if (!show) return;
    const fade = setTimeout(() => setFading(true), SPLASH_MS);
    const gone = setTimeout(() => {
      setWanted(false);
      setFading(false);
    }, SPLASH_MS + FADE_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(gone);
      setFading(false); // 사라지는 중에 홈을 떠나도 다음에 투명한 막이 남지 않게
    };
  }, [show]);

  if (!show) return null;
  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-50 flex items-center justify-center bg-(--color-bg) transition-opacity duration-(--duration-base) motion-reduce:transition-none ${fading ? "opacity-0" : "opacity-100"}`}
    >
      {logoFailed ? (
        <span className="text-(length:--text-2xl) font-extrabold text-(--color-text)">
          LAST ONE
        </span>
      ) : (
        <Image
          src="/logo-last-one.svg"
          alt=""
          width={1190}
          height={568}
          unoptimized
          priority
          onError={() => setLogoFailed(true)}
          className="h-auto w-[min(260px,70%)]"
        />
      )}
    </div>
  );
}
