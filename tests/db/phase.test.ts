// advance, ready (spec §1.1, §4). 로컬 Supabase 필요
import { beforeAll, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import scenario from "../../scenarios/live-death.json";
import { advancePhase, markReady } from "@/server/game-phase";
import { endsAtFor } from "@/server/phase";
import type { RoomSignal } from "@/lib/realtime";
import { guest, insert, serviceClient } from "./local-supabase";

const sent = vi.hoisted(() => [] as { roomId: string; signal: unknown }[]);
vi.mock("@/server/realtime", () => ({
  broadcast: async (_db: unknown, roomId: string, signal: unknown) => {
    sent.push({ roomId, signal });
  },
}));

type Row = Record<string, unknown> & { id: string };

let db: SupabaseClient;
let userIds: string[];
let players: Row[];
let roomId: string;

const DEFAULT_CAST = ["fav", "villain", "athlete", "writer"];

const past = () => new Date(Date.now() - 1000).toISOString();

async function newGame(
  phase: string,
  endsAt: string | null,
  cast: string[] = DEFAULT_CAST,
): Promise<string> {
  const [game] = await insert<Row>(db, "games", {
    room_id: roomId,
    player_count: 4,
    phase,
    phase_started_at: new Date().toISOString(),
    phase_ends_at: endsAt,
    assignment_source: "rule",
  });
  // 그 판 참가자는 assignments 로 센다
  await insert(
    db,
    "assignments",
    players.map((x, i) => ({
      game_id: game.id,
      player_id: x.id,
      character_id: cast[i],
      secret_id: "s",
      alibi_id: "a",
      is_culprit: false,
    })),
  );
  return game.id;
}

beforeAll(async () => {
  db = serviceClient();
  const users = await Promise.all([guest(), guest(), guest(), guest()]);
  userIds = users.map((u) => u.userId);
  const [room] = await insert<Row>(db, "rooms", {
    code: String(Math.floor(100000 + Math.random() * 900000)),
  });
  roomId = room.id;
  players = await insert<Row>(
    db,
    "players",
    users.map((u, i) => ({
      room_id: room.id,
      user_id: u.userId,
      nickname: `p${i + 1}`,
      seat: i + 1,
    })),
  );
  players.sort((x, y) => Number(x.seat) - Number(y.seat));
});

describe("advancePhase", () => {
  it("같은 from 으로 동시에 두 번 불러도 한 번만 넘어간다", async () => {
    const g = await newGame("secret", past());
    const results = await Promise.all([
      advancePhase(db, userIds[0], g, "secret"),
      advancePhase(db, userIds[1], g, "secret"),
    ]);
    const advanced = results.filter((r) => "ok" in r && r.advanced);
    expect(advanced).toHaveLength(1);
    const { data } = await db.from("games").select("phase").eq("id", g).single();
    expect(data?.phase).toBe("r1i");
    // 안내 중에는 공용 단서가 아직 없다 (#184)
    const { data: clues } = await db.from("revealed_clues").select("clue_id").eq("game_id", g);
    expect(clues).toEqual([]);
  });

  // needs 인물이 판에 없으면 그 단서는 빠지고, 있으면 열린다 (D-033)
  // c-r1-15 는 influencer, c-r1-16 은 medic 이 있어야 연다
  const r1Always = scenario.clues
    .filter((c) => c.round === 1 && c.visibility === "public" && !("needs" in c))
    .map((c) => c.id);
  it.each([
    ["needs 인물이 없는 판", DEFAULT_CAST, []],
    ["influencer 가 있는 판", ["fav", "villain", "athlete", "influencer"], ["c-r1-15"]],
  ])("r1 토론에 들어가면 이 판 인물에 맞는 r1 공용 단서가 들어간다: %s", async (_, cast, extra) => {
    const g = await newGame("r1i", past(), cast);
    const now = new Date();
    const r = await advancePhase(db, userIds[0], g, "r1i", now);
    // 토론 끝 시각은 토론에 들어간 순간부터 라운드 시간 (#184)
    expect(r).toMatchObject({ ok: true, advanced: true, phase: "r1" });
    expect(r).toHaveProperty("endsAt", endsAtFor("r1", now)!.toISOString());
    const { data } = await db.from("revealed_clues").select("clue_id, round").eq("game_id", g);
    expect(r1Always.length).toBeGreaterThan(0);
    expect((data ?? []).map((c) => c.clue_id).sort()).toEqual([...r1Always, ...extra].sort());
    expect((data ?? []).every((c) => c.round === 1)).toBe(true);
  });

  // 범인이 누구든 같은 4개 (D-034)
  it.each([
    [0, "fav"],
    [2, "athlete"],
  ])(
    "r3 에 들어가면 범인과 상관없이 r3 공용 단서 4개가 모두 생긴다: 범인 %s",
    async (seat, character) => {
      const g = await newGame("r3i", past());
      await insert(db, "game_secrets", {
        game_id: g,
        culprit_player_id: players[seat].id,
        victim_player_id: players[1].id,
        culprit_character: character,
        ghost_trait: "t",
      });
      const r = await advancePhase(db, userIds[0], g, "r3i");
      expect(r).toMatchObject({ ok: true, advanced: true, phase: "r3" });
      expect(JSON.stringify(r)).not.toContain(players[seat].id);
      expect(JSON.stringify(r)).not.toContain(character);
      const { data } = await db.from("revealed_clues").select("clue_id").eq("game_id", g);
      const r3Public = scenario.clues
        .filter((c) => c.round === 3 && c.visibility === "public")
        .map((c) => c.id)
        .sort();
      expect(r3Public).toHaveLength(4);
      expect((data ?? []).map((c) => c.clue_id).sort()).toEqual(r3Public);
    },
  );

  it("r2 안내에 들어가면 희생자가 유령이 된다 (#184)", async () => {
    const g = await newGame("r1", past());
    await insert(db, "game_secrets", {
      game_id: g,
      culprit_player_id: players[0].id,
      victim_player_id: players[3].id,
      culprit_character: "fav",
      ghost_trait: "t",
    });
    expect(await advancePhase(db, userIds[0], g, "r1")).toMatchObject({ phase: "r2i" });
    const { data } = await db
      .from("assignments")
      .select("is_ghost")
      .eq("game_id", g)
      .eq("player_id", players[3].id)
      .single();
    expect(data?.is_ghost).toBe(true);
  });

  it("참가자가 아니면 거절한다", async () => {
    const g = await newGame("secret", past());
    const outsider = await guest();
    expect(await advancePhase(db, outsider.userId, g, "secret")).toHaveProperty("error");
  });
});

describe("markReady", () => {
  it("같은 단계는 한 번만 세고, 모두 누르면 secret 이 시간 전에 넘어간다", async () => {
    const g = await newGame("secret", new Date(Date.now() + 60_000).toISOString());
    expect(await advancePhase(db, userIds[0], g, "secret")).toMatchObject({ advanced: false });
    await markReady(db, userIds[0], g, "secret");
    const again = await markReady(db, userIds[0], g, "secret");
    expect(again).toMatchObject({ ok: true, ready: 1, total: 4 });
    for (const id of userIds.slice(1)) await markReady(db, id, g, "secret");
    const { data } = await db.from("games").select("phase").eq("id", g).single();
    expect(data?.phase).toBe("r1i");
  });

  it("intro 에서 모두 ready 하면 시간 전에 secret 으로 넘어간다 (마지막 두 명 동시)", async () => {
    const g = await newGame("intro", new Date(Date.now() + 60_000).toISOString());
    for (const id of userIds.slice(0, 2)) await markReady(db, id, g, "intro");
    await Promise.all(userIds.slice(2).map((id) => markReady(db, id, g, "intro")));
    const { data } = await db.from("games").select("phase").eq("id", g).single();
    expect(data?.phase).toBe("secret");
  });

  it("마지막 사람이 눌러 넘어가면 count 신호 없이 phase 신호만 보낸다 (#135)", async () => {
    const g = await newGame("intro", new Date(Date.now() + 60_000).toISOString());
    for (const id of userIds.slice(0, 3)) await markReady(db, id, g, "intro");
    sent.length = 0;
    await markReady(db, userIds[3], g, "intro");
    expect(sent.map((x) => (x.signal as RoomSignal).type)).toEqual(["phase"]);
  });

  it("r1 은 모두 눌러도 시간 전엔 안 넘어간다 (OQ-007)", async () => {
    const g = await newGame("r1", new Date(Date.now() + 60_000).toISOString());
    for (const id of userIds.slice(0, 3)) await markReady(db, id, g, "r1");
    sent.length = 0;
    await markReady(db, userIds[3], g, "r1");
    const { data } = await db.from("games").select("phase").eq("id", g).single();
    expect(data?.phase).toBe("r1");
    // 넘기지 못했으면 count 신호는 그대로 보낸다
    expect(sent.map((x) => x.signal)).toEqual([
      { type: "count", gameId: g, phase: "r1", ready: 4 },
    ]);
  });

  it("r2 안내에서 유령을 빼고 산 사람이 모두 누르면 시간 전에 토론으로 (#53, #184)", async () => {
    const g = await newGame("r2i", new Date(Date.now() + 60_000).toISOString());
    const ghost = players[3].id;
    await db.from("assignments").update({ is_ghost: true }).eq("game_id", g).eq("player_id", ghost);
    // 유령이 되기 전에 누른 것이 남아 있어도 세지 않는다
    await insert(db, "readies", { game_id: g, player_id: ghost, phase: "r2i" });
    let last;
    for (const id of userIds.slice(0, 3)) last = await markReady(db, id, g, "r2i");
    expect(last).toMatchObject({ ok: true, ready: 3, total: 3 });
    const { data } = await db.from("games").select("phase").eq("id", g).single();
    expect(data?.phase).toBe("r2");
  });
});
