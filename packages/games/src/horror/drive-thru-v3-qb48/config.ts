import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ドライブスルーの注文口」の演出データ。
 * interact 連鎖、zone 発火、人影 dt-hito / dt-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drive-thru-v3-qb48",
  title: "ドライブスルーの注文口",
  intro: [
    "深夜の店舗。",
    "スピーカーのノイズ、遠い道路。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "深夜、ドライブスルーの注文口まで、車を降りて歩く。", duration: 5 },
        { type: "objective", text: "注文スピーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "supika", label: "注文スピーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "supika" }, volume: 0.6 },
        { type: "subtitle", text: "メニュー看板の商品名が、全部、あなたの名前の一部に、なっていく。", duration: 5 },
        { type: "objective", text: "メニュー看板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "menu", label: "メニュー看板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "menu" }, volume: 0.6 },
        { type: "subtitle", text: "受取窓が、ひとりでに、開く。袋が、置かれている。中は、まだ温かい。", duration: 5 },
        { type: "objective", text: "受取窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado", label: "受取窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "路面の矢印が、全部、あなたの方向を、向く。", duration: 5 },
        { type: "objective", text: "路面の矢印を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yajirushi", label: "路面の矢印を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yajirushi" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーから、咀嚼音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スピーカー「ご注文を、繰り返します。あなたを、一名様」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dt-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "受取窓の前、制服とキャップの人影。窓の向こうから、顔だけを、こちらへ突き出している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dt-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dt-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dt-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が割れ、制服の人影が、上半身を車線に乗り出して、あなたの顔を、掴む。「お待たせしました」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dt-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dt-hito2", visible: false },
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
        { type: "lights", group: "dt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車線の照明が消え、背後の道が、一台分の暗闇で、塞がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dt-hito2", visible: true },
        { type: "move", target: "dt-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dt-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dt-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dt-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ドライブスルーの注文口",
          text: "「お会計は、あなたです」\n翌朝、店員が、ドライブスルーの車線の真ん中に、あなたの車のキーと、冷めた紙袋を、一つ見つける。",
        },
      ],
    })),
  ],
};
