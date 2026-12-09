import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防災無線」の演出データ。
 * 防犯灯 group s1〜s4（z=8,18,28,38）、民家の窓 win-0〜7（フック windowsHalf / windowsOff で消える）、スピーカー speaker-1〜3、
 * 町の人影 g1 / g2 / g3（目を逸らすと通りの中央へ出る）、通りの奥の chief、入口の門 town-gate、自宅の戸 home-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bosai-town-g8kv",
  title: "防災無線",
  intro: [
    "帰省した海沿いの町。最終バスを降りると、すでに町じゅうの家が寝静まっていた。",
    "電柱のスピーカーが、ピンポンパンポン、と鳴った。こんな時間に、放送？",
  ],
  spawn: { position: [0, 1.6, 2.5], lookAt: [0, 1.5, 20] },
  fog: { color: [0.025, 0.03, 0.035], density: 0.02 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 14, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "speaker-1" }, volume: 0.8 },
        { type: "subtitle", text: "遠い潮騒と、スピーカーのハウリング。実家は、この通りの突き当たりだ。", duration: 5 },
        { type: "objective", text: "通りの突き当たりの実家まで歩く" },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "bc-1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "sound", sound: "static", at: { node: "speaker-1" }, volume: 0.7 },
        { type: "sound", sound: "chime", at: { node: "speaker-2" }, volume: 0.6 },
        { type: "subtitle", text: "放送「こちらは、防災○○町です。これから、町内の灯りを、順にお消しします。ご協力を、お願いします」", duration: 7 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "lamp-s1",
      when: { type: "after", trigger: "bc-1", delay: 12 },
      actions: [
        { type: "lights", group: "s1", on: false },
        { type: "custom", name: "windowsHalf" },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "g1-show",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "g1", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "民家の門前に、人が立っている。寝間着のまま、通りの真ん中を、じっと見ている。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "g1-seen",
      when: { type: "look", target: "g1", maxAngleDeg: 20, maxDistance: 16 },
      requires: ["g1-show"],
      actions: [{ type: "sound", sound: "whisper", at: { node: "g1" }, volume: 0.4 }],
    },
    {
      id: "g1-out",
      when: { type: "lookAway", target: "g1", minAngleDeg: 60 },
      requires: ["g1-seen"],
      actions: [
        { type: "move", target: "g1", to: [0, 0, 14], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離すたびに、門前の人が、通りの中央へ一歩ずつ出てくる。", duration: 4 },
      ],
    },
    {
      id: "bc-2",
      when: { type: "time", at: 125 },
      actions: [
        { type: "sound", sound: "static", at: { node: "speaker-2" }, volume: 0.8 },
        { type: "sound", sound: "whisper", at: { node: "speaker-2" }, volume: 0.8 },
        { type: "lights", group: "s2", on: false },
        { type: "visible", target: "g2", visible: true },
        { type: "subtitle", text: "放送「迷子のお知らせです。○○町の、帰省中の、お客様。お迎えの方が、お待ちです。お名前は……」", duration: 7 },
        { type: "heartbeat", bpm: 88 },
        { type: "drone", level: 0.2 },
      ],
    },
    {
      id: "bc-3",
      when: { type: "time", at: 170 },
      actions: [
        { type: "lights", group: "s3", on: false },
        { type: "custom", name: "windowsOff" },
        { type: "visible", target: "g3", visible: true },
        { type: "sound", sound: "bell", at: { node: "speaker-3" }, volume: 0.8 },
        { type: "subtitle", text: "窓の明かりが、一斉に消えた。三人の町の人が、通りの両側から、こちらを向いている。", duration: 6 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "seal",
      when: { type: "time", at: 210 },
      actions: [
        { type: "door", door: "town-gate", state: "slam" },
        { type: "door", door: "town-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 1], volume: 1 },
        { type: "lights", group: "s4", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "sound", sound: "static", at: { node: "speaker-1" }, volume: 0.9 },
        { type: "sound", sound: "whisper", at: { node: "speaker-3" }, volume: 0.9 },
        { type: "subtitle", text: "町の入口の門が閉まった。三本のスピーカーが、同時に囁く。「おかえりなさい。おかえりなさい」", duration: 7 },
      ],
    },
    {
      id: "chief-show",
      when: { type: "after", trigger: "seal", delay: 8 },
      actions: [
        { type: "visible", target: "chief", visible: true },
        { type: "sound", sound: "breath", at: { node: "chief" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "実家の戸の前に、法被を着た老人が、まっすぐこちらを向いて立っている。町内会長だ。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "chief", maxAngleDeg: 22, maxDistance: 20 },
      requires: ["chief-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "chief" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "chief", visible: true }, { type: "jumpscare", figure: "chief" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防災無線",
          text: "翌朝、役場の放送記録に、深夜零時の「帰省中のお客様のお迎え」の放送が一件残っていた。\n放送を流した職員は、その夜、役場に誰もいなかったと証言した。",
        },
      ],
    })),
  ],
};
