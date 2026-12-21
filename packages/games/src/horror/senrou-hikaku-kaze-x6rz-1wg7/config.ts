import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜行列車の食堂車」の演出データ。
 * interact 連鎖、zone 発火、人影 shokudo-hito / shokudo-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senrou-hikaku-kaze-x6rz-1wg7",
  title: "夜行列車の食堂車",
  intro: [
    "走る夜行列車。",
    "車輪のリズム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜行列車の食堂車。席に着く。", duration: 5 },
        { type: "objective", text: "テーブルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "table", label: "テーブルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "テーブルの皿が、ひとつ、あなたの席に、置かれている。覆いの下は、温かい。", duration: 5 },
        { type: "objective", text: "メニューを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "menu", label: "メニューを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "menu" }, volume: 0.6 },
        { type: "subtitle", text: "メニューの品名が、全部、あなたの名前に、変わっている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、駅のホームに、同じ車両。窓越しに、こちらを見る、あなた。", duration: 5 },
        { type: "objective", text: "連結扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "renketsu", label: "連結扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "renketsu" }, volume: 0.6 },
        { type: "subtitle", text: "連結扉の向こうから、ノックが、三回。次の車両に、誰も、いないはず。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車輪の音が、規則正しい。その合間に、皿が、擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shokudo-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最後尾のテーブル、背を向けて座る乗客。皿は、空。ナイフを、舐めるように、動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shokudo-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shokudo-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shokudo-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車内灯が、消える。乗客が、一斉に、こちらへ振り返る。首だけが、ありえない角度で。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shokudo-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shokudo-hito2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "食堂車の灯りが、落ちる。連結扉が、内側から、錠を、かけられる。乗客が、立ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shokudo-hito2", visible: true },
        { type: "move", target: "shokudo-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shokudo-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokudo-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokudo-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜行列車の食堂車",
          text: "「本日の、メインでございます」\n翌朝、終着駅の食堂車の、窓際の席に、あなたの手荷物だけが、手つかずで、残っていた。",
        },
      ],
    })),
  ],
};
