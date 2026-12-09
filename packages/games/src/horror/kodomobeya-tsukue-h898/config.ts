import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「子供部屋の学習机」の演出データ。
 * 引き出し drawer-a/b/c の interact 連鎖、人影 kid / shadow、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kodomobeya-tsukue-h898",
  title: "子供部屋の学習机",
  intro: [
    "引っ越し前夜の、子供部屋。",
    "机の上の電気スタンドだけが、明るい。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.01 },
  ambient: { intensity: 0.24, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "引っ越し前夜の、自分が育った子供部屋。学習机の引き出しを、一段ずつ空にして、箱に詰める。", duration: 5 },
        { type: "objective", text: "引き出しを開ける" },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "drawer-a", label: "一段目を空にする", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "drawer-a" }, volume: 0.5 },
        { type: "subtitle", text: "色鉛筆と、消しゴム。底に、日記帳。最後のページに、昨日の日付の書き込み。", duration: 5 },
        { type: "objective", text: "次の引き出しへ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "d2",
      when: { type: "interact", target: "drawer-b", label: "二段目を空にする", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "drawer-b" }, volume: 0.6 },
        { type: "subtitle", text: "日記の続きが、一ページぶん、増えている。「あしたは　ひっこし。でも　わたしは　ここに　のこる」。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "机の椅子に、子供。背中を向けて、日記の続きを、書いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "d3",
      when: { type: "interact", target: "drawer-c", label: "三段目を空にする", maxDistance: 3 },
      requires: ["d2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "drawer-c" }, volume: 0.7 },
        { type: "subtitle", text: "日記の増えたページ。「となりの　おにいちゃんは　わらってる」。あなたの背中の、すぐ後ろを指している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "shadow", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "二段ベッドの上段に、影が、膝を抱えて、座っている。いつから、いたのか。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "shadow", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "shadow", visible: false },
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
        { type: "lights", group: "kids", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の戸が、内側から、閉まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kids", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kid", visible: true },
        { type: "move", target: "kid", to: [1.5, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kid", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "子供部屋の学習机",
          text: "「いっしょに、のこって」\n翌朝、空になった子供部屋の机には、日記が一冊だけ、残されていた。最後の行は、あなたの字で、書かれていた。",
        },
      ],
    })),
  ],
};
