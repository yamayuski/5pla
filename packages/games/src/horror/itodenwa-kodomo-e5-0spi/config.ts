import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「糸電話の向こう」の演出データ。
 * interact 連鎖、zone 発火、人影 id-hito / id-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "itodenwa-kodomo-e5-0spi",
  title: "糸電話の向こう",
  intro: [
    "夜の子ども部屋。",
    "壁の中の、かすかな、音。",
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
        { type: "subtitle", text: "実家の子ども部屋を、片づける。押入れから、糸電話。", duration: 5 },
        { type: "objective", text: "糸電話を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "itodenwa", label: "糸電話を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "itodenwa" }, volume: 0.6 },
        { type: "subtitle", text: "糸は、壁の穴に、続いている。引くと、向こうから、引き返される。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "勉強机の落書き。「ずっと、むかえに、きて」。子どもの筆跡。あなたの、昔の字。", duration: 5 },
        { type: "objective", text: "勉強机を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsukue", label: "勉強机を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "壁の穴から、のぞく、目。まばたきを、しない。", duration: 5 },
        { type: "objective", text: "壁の穴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ana", label: "壁の穴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ana" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの中から、糸電話の、音。「こっちに、おいで」", duration: 5 },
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
        { type: "subtitle", text: "糸電話の、紙コップを、耳に当てる。小さな声。「ねえ、まだ、いる？」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "id-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの前、小さな人影。紙コップを、耳に当てて、じっと、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "id-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "id-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "id-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの襖が、バン、と開く。糸が、無数に、のびて、あなたを、巻きつける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "id-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "id-hito2", visible: false },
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
        { type: "lights", group: "id", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段への戸が、閉まる。糸が、あちこちから、のびて、あなたを、押入れへ、引く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "id", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "id-hito2", visible: true },
        { type: "move", target: "id-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "id-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "id-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "id-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "糸電話の向こう",
          text: "「つかまえた。もう、はなさない」\n翌朝、押入れの中に、糸電話がひとつ。紙コップの中から、あなたの笑い声が、かすかに、聞こえる。",
        },
      ],
    })),
  ],
};
