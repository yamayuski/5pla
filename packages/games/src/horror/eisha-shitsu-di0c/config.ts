import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「映写室のフィルム缶」の演出データ。
 * 缶 reel → projector → window2 → rewind の interact 連鎖、zone 発火の光、人影 kyaku / hanshi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eisha-shitsu-di0c",
  title: "映写室のフィルム缶",
  intro: [
    "閉館した名画座。",
    "回るフィルムの、乾いた音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.035, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "閉館後の映写室。最終回のフィルムを、巻き取る。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reel", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reel" }, volume: 0.6 },
        { type: "subtitle", text: "缶のラベル。タイトルは、今日の日付と、あなたの名前。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "projector", label: "映写機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "projector" }, volume: 0.6 },
        { type: "subtitle", text: "映写機が、勝手に、回り出す。カタカタと、あなたの鼓動と、同じ速さで。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "window2", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "window2" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓の向こうの客席に、満員の観客。全員が、こちらを振り向いている。", duration: 5 },
        { type: "objective", text: "巻き戻し台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rewind", label: "巻き戻し台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rewind" }, volume: 0.6 },
        { type: "subtitle", text: "巻き戻し台のコマ。映る映写室には、あなたの後ろに、もう一人。", duration: 5 },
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
        { type: "subtitle", text: "映写機の光が、スクリーンでなく、こちらへ、向く。フィルムが、床を這う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "覗き窓の前に、観客が一人、立っている。スクリーンではなく、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanshi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "映写機の光の中から、フィルムの帯を引いた人影が、ゆらゆらと、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanshi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanshi", visible: false },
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
        { type: "lights", group: "ey", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客席から、拍手が、始まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ey", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanshi", visible: true },
        { type: "move", target: "hanshi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanshi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanshi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanshi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "映写室のフィルム缶",
          text: "「本日の上映は終了いたしました」\n翌朝、名画座の最終回のフィルムには、映写室で立ち尽くす映写技師が、映っていた。観客席の誰も、その顔を、見ていない。",
        },
      ],
    })),
  ],
};
