import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洋館の晩餐室」の演出データ。
 * テーブル table / 燭台 candle-a / 時計 clock の interact 連鎖、人影 maid / master、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yokan-bansan-4ar9",
  title: "洋館の晩餐室",
  intro: [
    "観光公開後の洋館の晩餐室。",
    "長いテーブルのクロスが、ぼんやり白い。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.06, 0.04, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "観光公開が終わった洋館の晩餐室。閉館前に、長いテーブルの食器の数を確かめる。", duration: 5 },
        { type: "objective", text: "テーブルを確かめる" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "table", label: "食器を数える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "table" }, volume: 0.5 },
        { type: "subtitle", text: "皿は十二枚。数え直すと、十三。一枚だけ、あなたの席の前に、近い。", duration: 5 },
        { type: "objective", text: "燭台を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "candle-a", label: "燭台を確かめる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "candle-a" }, volume: 0.5 },
        { type: "subtitle", text: "ろうそくは、消えているのに、溶けた蝋が、温かい。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "maid", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壁際に、給仕。お皿を持って、無言で、あなたの方を向いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "maid", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "maid", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "clock", label: "振り子時計を確かめる", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "clock" }, volume: 0.7 },
        { type: "subtitle", text: "針は十二時を指したまま。ゴーン、ゴーン。十三回、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "ma1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "master", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "主人席に、肖像画と同じ顔。ナイフとフォークを、持って、笑っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "ma1-gone",
      when: { type: "lookAway", target: "master", minAngleDeg: 70 },
      requires: ["ma1"],
      actions: [
        { type: "visible", target: "master", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "dining", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "燭台の炎が、一斉に、灯った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dining", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "master", visible: true },
        { type: "move", target: "master", to: [0, 0, 6], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "master", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "master" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "master" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洋館の晩餐室",
          text: "「十三人目の、お客様」\n翌朝、洋館の晩餐室のテーブルには、十三組の食器が並べられ、一組だけ、使われた跡があった。",
        },
      ],
    })),
  ],
};
