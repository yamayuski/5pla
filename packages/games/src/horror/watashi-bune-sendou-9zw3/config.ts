import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「渡し船の最終便」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku-w / kyaku-w2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "watashi-bune-sendou-9zw3",
  title: "渡し船の最終便",
  intro: [
    "夜の渡し場。",
    "櫂の、水を切る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の渡し場。最終便の客を、待つ。", duration: 5 },
        { type: "objective", text: "渡し船を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bune", label: "渡し船を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bune" }, volume: 0.6 },
        { type: "subtitle", text: "船が、重い。客は、いない。船底に、水が、たまり、人の足跡が、並んでいる。", duration: 5 },
        { type: "objective", text: "桟橋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sanbashi", label: "桟橋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "sanbashi" }, volume: 0.6 },
        { type: "subtitle", text: "桟橋の板に、濡れた足跡。船から、降りた者が、いる。", duration: 5 },
        { type: "objective", text: "料金箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ryoukin", label: "料金箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ryoukin" }, volume: 0.6 },
        { type: "subtitle", text: "料金箱の小銭が、全て、六文銭。数えると、客の数ぶんだけ、ある。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chouchin3", label: "提灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chouchin3" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、向こう岸の灯りと、揃って、揺れる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "向こう岸で、提灯が、一つ、振られる。さっきまで、なかった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku-w", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋の先に、笠の客。傘もなく、全身から、水が、滴る。乗り込む順番を、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku-w", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku-w", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku-w2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船が、傾く。船縁に、無数の濡れた手が、かかり、水の中から、客の群れが、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku-w2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku-w2", visible: false },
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
        { type: "lights", group: "wb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "向こう岸の灯りが、全て、こちらへ、近づく。桟橋が、軋み、小屋の戸が、波に、押される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku-w2", visible: true },
        { type: "move", target: "kyaku-w2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku-w2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku-w2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku-w2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "渡し船の最終便",
          text: "「向こうまで、頼む」\n翌朝、渡し船は、向こう岸に、繋がれていた。船底に、あなたの草履が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
