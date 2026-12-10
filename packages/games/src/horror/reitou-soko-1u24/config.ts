import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「冷凍倉庫の霜取り」の演出データ。
 * 棚卸し tanaoroshi → ondo → shimo → reito-door の interact 連鎖、zone 発火の冷気、人影 kori / kori2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "reitou-soko-1u24",
  title: "冷凍倉庫の霜取り",
  intro: [
    "零下二十度の冷凍倉庫。",
    "遠くで、冷凍機の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.07, 0.08], density: 0.03 },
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
        { type: "subtitle", text: "冷凍倉庫の前室。霜取りの最終確認を、始める。", duration: 5 },
        { type: "objective", text: "棚卸し表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tanaoroshi", label: "棚卸し表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tanaoroshi" }, volume: 0.6 },
        { type: "subtitle", text: "棚卸し表の最終行。「人間・一」。数量欄が、あなたの体重で、埋まっている。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、-20℃から、-40℃へ。吐く息が、白く、凍りつく。", duration: 5 },
        { type: "objective", text: "霜取りスイッチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shimo", label: "霜取りスイッチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shimo" }, volume: 0.6 },
        { type: "subtitle", text: "スイッチは、入っている。霜が溶けているのは、扉の内側、人の形だけ。", duration: 5 },
        { type: "objective", text: "冷凍扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reito-door", label: "冷凍扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "reito-door" }, volume: 0.6 },
        { type: "subtitle", text: "冷凍扉を、内側から、叩く。小さな手の跡が、霜の上に、一つずつ、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "照明が弱まり、庫内から、冷気が、足元を、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kori", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "積まれた箱の間に、凍った作業員。口を開いたまま、霜に覆われ、目だけが、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kori", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kori", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kori2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "冷凍扉から、霜まみれの人影。割れた指で、扉を、内側から、這い開ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kori2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kori2", visible: false },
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
        { type: "lights", group: "rs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷凍扉が、軋んで、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kori2", visible: true },
        { type: "move", target: "kori2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kori2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kori2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kori2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "冷凍倉庫の霜取り",
          text: "「在庫、一点」\n翌朝、冷凍倉庫の棚に、氷漬けの箱が、一つ増えていた。ラベルには、あなたの名前と、賞味期限が、記されていた。",
        },
      ],
    })),
  ],
};
