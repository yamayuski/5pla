import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「リハーサル式場」の演出データ。
 * チャペル灯 group chapel、祭壇の赤灯 group altar、誓いのベル bell（interact）、参列者 g1〜6、花嫁 bride。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shikijo-6u62",
  title: "リハーサル式場",
  intro: [
    "無人の結婚式場のチャペル。",
    "バージンロードの歩き方を確認する。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.012 },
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
        { type: "subtitle", text: "無人の結婚式場。バージンロードの歩き方を、確認しておくよう頼まれた。", duration: 5 },
        { type: "objective", text: "祭壇まで歩く" },
      ],
    },
    {
      id: "pg",
      when: { type: "look", target: "program", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "新郎：あなた。新婦の欄は、黒く塗りつぶされている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "g1",
      when: { type: "zone", center: [0, 1.6, 8], radius: 3 },
      actions: [
        { type: "visible", target: "g1", visible: true },
        { type: "visible", target: "g2", visible: true },
        { type: "visible", target: "g3", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "参列席に、人が座っている。全員、こちらを向いて。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "g2",
      when: { type: "zone", center: [0, 1.6, 13], radius: 3 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "g4", visible: true },
        { type: "visible", target: "g5", visible: true },
        { type: "visible", target: "g6", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "人数が、増えている。みんな、同じ角度に、首を傾げている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "gone",
      when: { type: "lookAway", target: "g1", minAngleDeg: 75 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "g1", visible: false },
        { type: "visible", target: "g3", visible: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "背後で、席を立つ音。何人かが、いなくなっている。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["g1"],
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "どこかで、結婚行進曲のオルゴールが、小さく鳴りはじめた。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "chapel", on: false },
        { type: "lights", group: "altar", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "bride", visible: true },
        { type: "face", target: "bride" },
        { type: "subtitle", text: "照明が落ち、祭壇だけが赤く照らされた。花嫁衣装の誰かが、背を向けて立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "誓いのベルを鳴らす" },
      ],
    },
    {
      id: "ring",
      when: { type: "interact", target: "bell", label: "誓いのベルを鳴らす", maxDistance: 3 },
      requires: ["dark"],
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 1.0 },
        { type: "face", target: "bride" },
        { type: "shake", intensity: 0.06, duration: 1.5 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "カラン、と鳴った。花嫁が、ゆっくりと、振り向きはじめる。", duration: 5 },
      ],
    },
    {
      id: "auto2",
      when: { type: "time", at: 215 },
      unless: ["ring", "scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "bride" },
        { type: "sound", sound: "bell", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "誰も鳴らしていないベルが、鳴った。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bride", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["ring", "auto2"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bride" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bride" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "リハーサル式場",
          text: "翌朝、式場のスタッフは言った。「今日の予約は、ありません。新婦様は、十年前から、お待ちです」。\n控室の鏡台には、あなたの名前の、指輪が置かれていた。",
        },
      ],
    })),
  ],
};
