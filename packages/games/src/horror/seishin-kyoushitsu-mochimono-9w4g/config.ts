import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「持ち物検査の朝礼台」の演出データ。
 * interact 連鎖、zone 発火、人影 kouchou / kouchou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seishin-kyoushitsu-mochimono-9w4g",
  title: "持ち物検査の朝礼台",
  intro: [
    "夜の中学校。",
    "遠くで、校内放送。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の中学校。校庭の朝礼台の周りを、掃除する。", duration: 5 },
        { type: "objective", text: "朝礼台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chourei", label: "朝礼台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "chourei" }, volume: 0.6 },
        { type: "subtitle", text: "朝礼台の上に、上履きが、一列。つま先が、全て、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "校旗の柱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hashira2", label: "校旗の柱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hashira2" }, volume: 0.6 },
        { type: "subtitle", text: "校旗の柱の旗が、降りている。影だけが、翻っている。", duration: 5 },
        { type: "objective", text: "体育倉庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "souko2", label: "体育倉庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "souko2" }, volume: 0.6 },
        { type: "subtitle", text: "体育倉庫の中から、点呼の声。「出席番号、二十三番」。", duration: 5 },
        { type: "objective", text: "水飲み場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suidou2", label: "水飲み場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suidou2" }, volume: 0.6 },
        { type: "subtitle", text: "水道が、勝手に出る。排水口に、名札が、詰まっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スピーカーから、ざ、とノイズ。「全校、整列」と、聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kouchou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "整列した上履きの先に、校長。マイクを握り、無言で、全校生徒の名を、呼び続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kouchou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kouchou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kouchou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "体育倉庫の戸が、全て吹き飛び、生徒の影が、整列したまま、一斉に走り出す。校長が、点呼、と、叫ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kouchou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kouchou2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "校庭の門が、鎖で、閉まる。整列した影が、あなたを、中心に、輪になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kouchou2", visible: true },
        { type: "move", target: "kouchou2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kouchou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouchou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouchou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "持ち物検査の朝礼台",
          text: "「二十三番、欠席」\n翌朝、校庭の朝礼台に、あなたの上履きが、一足、増えていた。",
        },
      ],
    })),
  ],
};
