import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古い映画館の映写室」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku5 / kyaku6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kokuritsu-shiryo-57jy",
  title: "古い映画館の映写室",
  intro: [
    "閉館した映画館の映写室。",
    "遠くで、フィルムの回る音。",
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
        { type: "subtitle", text: "閉館した映画館。フィルムを、整理する。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "eishaki", label: "映写機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "eishaki" }, volume: 0.6 },
        { type: "subtitle", text: "フィルムの缶の全てに、同じ題名。「あなたの最期」。上映日は、今夜。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "film", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "film" }, volume: 0.6 },
        { type: "subtitle", text: "映写機の光の中に、舞う、塵。人の顔の形に、見える。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nozoki", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "nozoki" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓から見える、スクリーンに、この映写室の、あなたの背中。その後ろに、影。", duration: 5 },
        { type: "objective", text: "整理棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "seiri", label: "整理棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "seiri" }, volume: 0.6 },
        { type: "subtitle", text: "整理棚のフィルムが、一巻、落ちる。転がって、あなたの足元で、止まる。", duration: 5 },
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
        { type: "subtitle", text: "映写機が、勝手に回り出す。カタカタと、フィルムの走る音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "覗き窓の下の客席に、座る、無数の人影。全員が、同じ方向、あなたの方を、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "映写窓から、スクリーンの光が、一気に溢れる。映っていた客席の人影が、窓を割って、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku6", visible: false },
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
        { type: "lights", group: "ke", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客席から、一斉に、拍手のような、手を叩く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ke", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku6", visible: true },
        { type: "move", target: "kyaku6", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古い映画館の映写室",
          text: "「本日の上映は、以上です」\n翌朝、映画館の映写機に、一巻のフィルムが残っていた。最後の一コマに、あなたが、振り向く瞬間だけが、焼き付いていた。",
        },
      ],
    })),
  ],
};
