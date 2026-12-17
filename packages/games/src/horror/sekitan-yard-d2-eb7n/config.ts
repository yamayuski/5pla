import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物ヤードの入換」の演出データ。
 * interact 連鎖、zone 発火、人影 sy-hito / sy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekitan-yard-d2-eb7n",
  title: "貨物ヤードの入換",
  intro: [
    "夜の貨物ヤード。",
    "レールの軋み、遠い汽笛。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 10.0] },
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
        { type: "subtitle", text: "夜の貨物ヤードで、貨車を一両ずつ確認する。", duration: 5 },
        { type: "objective", text: "貨車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasha", label: "貨車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kasha" }, volume: 0.6 },
        { type: "subtitle", text: "信号機が、赤から、青に、勝手に変わる。", duration: 5 },
        { type: "objective", text: "信号機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shingou", label: "信号機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shingou" }, volume: 0.6 },
        { type: "subtitle", text: "転轍機が、ひとりでに、切り替わる。", duration: 5 },
        { type: "objective", text: "転轍機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tentetsu", label: "転轍機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tentetsu" }, volume: 0.6 },
        { type: "subtitle", text: "詰所の中から、誰かが、鼻歌を歌う。", duration: 5 },
        { type: "objective", text: "詰所を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsumesho", label: "詰所を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "tsumesho" }, volume: 0.6 },
        { type: "subtitle", text: "遠くで、貨車が、ゆっくり、連結される。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 10.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "扉が開いた貨車が、点呼のたびに、一両、増える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "線路の先、貨車の連結部に、しがみつく人影。ランタンを、顔の前に、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貨車の扉が全て開き、中から無数の腕が伸びる。連結部の人影が、線路を、疾走してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sy-hito2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の踏切が下り、ヤード中の貨車が、あなたの周りに、動き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sy-hito2", visible: true },
        { type: "move", target: "sy-hito2", to: [0.0, 0.0, 9.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物ヤードの入換",
          text: "「入換、完了」\n翌朝、貨車の最後尾に、あなたの安全靴と、誰かが書いた、点呼の記録。",
        },
      ],
    })),
  ],
};
