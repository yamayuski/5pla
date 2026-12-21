import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「映写室のフィルム缶」の演出データ。
 * interact 連鎖、zone 発火、人影 kankyaku / kankyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yobouseki-sagyou-x7zo",
  title: "映写室のフィルム缶",
  intro: [
    "閉館した映画館。",
    "遠くで、拍手の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "閉館した映画館。映写室で、フィルム缶を整理する。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "eishaki", label: "映写機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "eishaki" }, volume: 0.6 },
        { type: "subtitle", text: "映写機が、勝手に、回っている。壁に、小さな明かり。映っているのは、この部屋。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kan", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kan" }, volume: 0.6 },
        { type: "subtitle", text: "フィルム缶のラベル。日付は、今夜。題名は、「あなたの最期」。", duration: 5 },
        { type: "objective", text: "巻取機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "maki", label: "巻取機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "maki" }, volume: 0.6 },
        { type: "subtitle", text: "巻取機に、巻かれたフィルム。一コマ一コマ、あなたが、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nozoki", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nozoki" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓の向こうの客席から、ぱち、ぱち、と、拍手が、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "かたかたと、映写機の回る音。フィルムは、入っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kankyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "覗き窓の向こう、客席に、ぽつんと座る人影。スクリーンではなく、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kankyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kankyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kankyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スクリーンの光が、一斉に消える。覗き窓から、無数の白い顔が、一度に、こちらへ、振り向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kankyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kankyaku2", visible: false },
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
        { type: "subtitle", text: "映写室の扉に、フィルムが、蔦のように、絡みつく。出口が、塞がれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ey", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kankyaku2", visible: true },
        { type: "move", target: "kankyaku2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kankyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kankyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kankyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "映写室のフィルム缶",
          text: "「上映、終了です」\n翌朝、映写室のフィルム缶が、一つ、増えていた。ラベルには、今朝の日付と、あなたの名前。",
        },
      ],
    })),
  ],
};
