import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ロープウェイの最終ゴンドラ」の演出データ。
 * interact 連鎖、zone 発火、人影 rider / rider2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ropeway-yakan-r0i8",
  title: "ロープウェイの最終ゴンドラ",
  intro: [
    "夜の山頂。",
    "強い風が、駅舎を鳴らす。",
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
        { type: "subtitle", text: "夜の山頂駅。最終ゴンドラを、迎える。", duration: 5 },
        { type: "objective", text: "ゴンドラを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gondola", label: "ゴンドラを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gondola" }, volume: 0.6 },
        { type: "subtitle", text: "ゴンドラの座席に、湿った上着。ポケットから、麓の駅の、往復切符。", duration: 5 },
        { type: "objective", text: "運転盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "unten2", label: "運転盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "unten2" }, volume: 0.6 },
        { type: "subtitle", text: "運転盤の、乗車人数。「一名」「二名」と、数字が、勝手に、増える。", duration: 5 },
        { type: "objective", text: "切符箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kippu2", label: "切符箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kippu2" }, volume: 0.6 },
        { type: "subtitle", text: "切符箱の半券。全て、同じ時刻。「午後九時　乗車　降車なし」。", duration: 5 },
        { type: "objective", text: "展望窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenbou", label: "展望窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "tenbou" }, volume: 0.6 },
        { type: "subtitle", text: "展望窓の麓の夜景に、赤い灯が、一つ。ゴンドラが、もう一台、登ってくる。", duration: 5 },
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
        { type: "subtitle", text: "ワイヤーが、きしむ。ゴンドラが、一度、揺れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rider", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ゴンドラの座席に、人影。ずっと、窓の外を見たまま、麓の街灯りに、手を振り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rider", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rider", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rider2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゴンドラの窓に、無数の顔が貼りつく。扉が、勢いよく開き、中から、何かが、飛び出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rider2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rider2", visible: false },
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
        { type: "lights", group: "rw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ワイヤーが、突然、止まる。非常灯だけが、点滅し、出口の扉が、凍りつく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rider2", visible: true },
        { type: "move", target: "rider2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rider2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ロープウェイの最終ゴンドラ",
          text: "「ご乗車、ありがとうございました」\n翌朝、最終ゴンドラの座席で、あなたの傘が、見つかった。",
        },
      ],
    })),
  ],
};
