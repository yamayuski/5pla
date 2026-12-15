import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「圧力鍋の蒸気」の演出データ。
 * interact 連鎖、zone 発火、人影 an-hito / an-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "atsuryoku-nabe-c4-q1e0",
  title: "圧力鍋の蒸気",
  intro: [
    "深夜の台所。",
    "遠くで、小さな、笛の、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "夜食を作ろうと、台所で鍋を火にかける。", duration: 5 },
        { type: "objective", text: "圧力鍋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nabe", label: "圧力鍋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "nabe" }, volume: 0.6 },
        { type: "subtitle", text: "コンロの火が、青から、赤へ。つまみは、OFFのまま。", duration: 5 },
        { type: "objective", text: "ガスコンロを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "konro", label: "ガスコンロを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "konro" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中から、湯気の音。ぐつぐつ、と。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "reizo", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reizo" }, volume: 0.6 },
        { type: "subtitle", text: "食器棚の皿が、一枚ずつ、内側から、叩かれる。", duration: 5 },
        { type: "objective", text: "食器棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tansu", label: "食器棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tansu" }, volume: 0.6 },
        { type: "subtitle", text: "鍋の蓋に、手形が、内側から、浮き出る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "重りが、鳴り出す。火は、つけていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "an-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食器棚の前、割烹着の人影。鍋の蓋を押さえ、ぶつぶつ、数を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "an-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "an-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "an-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "割烹着の人影が、鍋を持って突進する。蓋が弾け、白い蒸気の中から、手が、何本も。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "an-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "an-hito2", visible: false },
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
        { type: "lights", group: "an", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "台所の引き戸が閉まり、換気扇が止まる。蒸気で、前が見えない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "an", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "an-hito2", visible: true },
        { type: "move", target: "an-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "an-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "an-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "an-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "圧力鍋の蒸気",
          text: "「もう、煮えましたよ」\n翌朝の台所。圧力鍋の重りが、まだ、回っている。蓋の裏に、あなたの、名札。",
        },
      ],
    })),
  ],
};
