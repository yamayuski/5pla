import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「窓拭き」の演出データ。
 * ゴンドラ灯 group lift、オフィスの灯り group in、窓拭きの看板 squeegee（interact）、人影 in1〜in4 / hand。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "madofuki-h5sc",
  title: "窓拭き",
  intro: [
    "高層ビルの外壁清掃、最終日。夜勤でゴンドラに乗っている。",
    "地上は、遠い。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.4, 4] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.008 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "高層ビルの外壁清掃、最終日。ゴンドラで、窓を拭いていく。", duration: 5 },
        { type: "objective", text: "窓を拭いて、下の階へ降りる" },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "squeegee", label: "窓を拭く", maxDistance: 3 },
      unless: ["w2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "一枚目。拭き終えると、ガラスに映る自分の後ろに、窓の中の、誰かが重なって見えた。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
        { type: "visible", target: "in1", visible: true },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 40 },
      unless: ["w1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "in1", visible: true },
        { type: "subtitle", text: "拭いた窓の内側に、誰かが立っている。夜の無人のオフィスのはず。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "in1-gone",
      when: { type: "lookAway", target: "in1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "in1", visible: false },
        { type: "visible", target: "in2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "拭き終えた窓の、別の窓に、人影が、移っている。", duration: 5 },
      ],
    },
    {
      id: "w2",
      when: { type: "interact", target: "squeegee", label: "窓を拭く", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "in3", visible: true },
        { type: "subtitle", text: "二枚目。窓の内側から、手のひらが、ガラスに、押し当てられた。……こちらの手と、同じ位置に。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "down",
      when: { type: "time", at: 110 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "subtitle", text: "ゴンドラが、ゆっくり、降りていく。階数表示が、33、32、……31、に、戻っていく。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "stop",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lift", on: false },
        { type: "lights", group: "in", on: true },
        { type: "visible", target: "in4", visible: true },
        { type: "face", target: "in1" },
        { type: "face", target: "in2" },
        { type: "face", target: "in3" },
        { type: "face", target: "in4" },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "subtitle", text: "ゴンドラが、急停止した。窓の内側のオフィスに、灯りが点いている。全員が、こちらを向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "窓の中を、確かめる" },
      ],
    },
    {
      id: "hand",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "hand", visible: true },
        { type: "face", target: "hand" },
        { type: "sound", sound: "knock", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "コン。コン。ゴンドラの手すりの外側から、窓拭きの、同じ作業服の人が、乗り込んでくる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hand", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["hand"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hand" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hand" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "窓拭き",
          text: "翌朝、ビルの清掃会社には、昨夜の作業の記録は残っていなかった。\nただ、三十一階の窓の内側に、あなたの手形が、くっきり、ついていた。",
        },
      ],
    })),
  ],
};
