// 다른 앱에 다녀오면 소리를 다시 연다 (#164, sound.md 규칙 6)
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Fake = { state: string; resume: ReturnType<typeof vi.fn> };
let ac: Fake;
let resumeTo: string;
// Node 의 EventTarget 은 capture 로 단 것을 removeEventListener(…, true) 로 못 떼어 작은 가짜를 쓴다
function target() {
  const ls = new Map<string, Set<() => void>>();
  const of = (t: string) => ls.get(t) ?? ls.set(t, new Set()).get(t)!;
  return {
    addEventListener: (t: string, f: () => void) => void of(t).add(f),
    removeEventListener: (t: string, f: () => void) => void of(t).delete(f),
    fire: (t: string) => [...of(t)].forEach((f) => f()),
  };
}
let win: ReturnType<typeof target>;
let doc: ReturnType<typeof target> & { visibilityState: string };

beforeEach(() => {
  vi.resetModules();
  win = target();
  doc = Object.assign(target(), { visibilityState: "visible" });
  resumeTo = "running";
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  });
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", doc);
  vi.stubGlobal(
    "AudioContext",
    class {
      constructor() {
        ac = this as unknown as Fake;
        ac.state = "suspended";
        ac.resume = vi.fn(async () => void (ac.state = resumeTo));
      }
    },
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: false })),
  );
});
afterEach(() => vi.unstubAllGlobals());

const flush = () => new Promise((r) => setTimeout(r, 0));
const tap = async () => {
  win.fire("click");
  await flush();
};
const comeBack = async () => {
  doc.fire("visibilitychange");
  await flush();
};

async function openedThenLeft() {
  const { listenFirstTap } = await import("@/lib/sound");
  listenFirstTap();
  await tap();
  ac.state = "interrupted"; // 다른 앱으로 감
  ac.resume.mockClear();
}

describe("돌아오면 소리 다시 열기 (#164)", () => {
  it("돌아오면 resume 하고, 열리면 탭 감시는 다시 끈다", async () => {
    await openedThenLeft();
    await comeBack();
    expect(ac.resume).toHaveBeenCalledTimes(1);
    expect(ac.state).toBe("running");
    await tap();
    expect(ac.resume).toHaveBeenCalledTimes(1);
  });

  it("제스처 없이 안 열리면(iOS) 다음 탭에 연다", async () => {
    await openedThenLeft();
    resumeTo = "interrupted";
    await comeBack();
    expect(ac.state).toBe("interrupted");
    resumeTo = "running";
    await tap();
    expect(ac.state).toBe("running");
  });

  it("소리를 꺼 두었으면 돌아와도 열지 않는다", async () => {
    await openedThenLeft();
    const { setOn } = await import("@/lib/settings");
    setOn("sound", false);
    await comeBack();
    expect(ac.resume).not.toHaveBeenCalled();
  });
});
