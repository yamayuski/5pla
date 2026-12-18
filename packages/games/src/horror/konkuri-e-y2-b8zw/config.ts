import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「打設前夜の型枠」の演出データ。
 * interact 連鎖、zone 発火、人影 ke-hito / ke-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "konkuri-e-y2-b8zw",
  title: "打設前夜の型枠",
  intro: [
    "夜の建設現場。",
    "金属の軋み、遠いエンジン。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "前夜の確認。型枠エリアの工程表を、見る。", duration: 5 },
        { type: "objective", text: "型枠の壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "katawaku", label: "型枠の壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "katawaku" }, volume: 0.6 },
        { type: "subtitle", text: "型枠の壁の内側から、ノックが、一回。", duration: 5 },
        { type: "objective", text: "配筋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haikin", label: "配筋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "haikin" }, volume: 0.6 },
        { type: "subtitle", text: "配筋の鉄筋が、軋んで、曲がる。", duration: 5 },
        { type: "objective", text: "工程表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kouteihyou", label: "工程表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kouteihyou" }, volume: 0.6 },
        { type: "subtitle", text: "投光器が、勝手に、型枠の隙間を、照らす。", duration: 5 },
        { type: "objective", text: "投光器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toukouki", label: "投光器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "toukouki" }, volume: 0.6 },
        { type: "subtitle", text: "工程表の鉛筆の字が、書き換わる音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "明日の打設予定は、一件。立会者の欄に、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ke-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "型枠の隙間の暗闇に、作業服の人影が、壁の中から、こちらを向いて、はめ込まれている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ke-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ke-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ke-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "型枠が、バキリ、と割れ、壁の中の人影が、泥を撒き散らし、覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ke-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ke-hito2", visible: false },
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
        { type: "subtitle", text: "搬出口に、ミキサー車の、エンジン音。型枠エリアの灯りが、一つずつ、落とされる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ke", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ke-hito2", visible: true },
        { type: "move", target: "ke-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ke-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ke-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ke-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "打設前夜の型枠",
          text: "「流して、いいよ」\n翌朝、打設を終えた壁の、ちょうど目の高さに、手形が、一つ。内側から、押した形で。",
        },
      ],
    })),
  ],
};
