import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「冷凍倉庫の霜」の演出データ。
 * interact 連鎖、zone 発火、人影 tojita / tojita2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "reito-souko-yoru-nffl",
  title: "冷凍倉庫の霜",
  intro: [
    "夜の冷凍倉庫。",
    "冷凍機の低い唸り。",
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
        { type: "subtitle", text: "深夜の冷凍倉庫。在庫を、確認する。", duration: 5 },
        { type: "objective", text: "段ボールの山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "danbo2", label: "段ボールの山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "danbo2" }, volume: 0.6 },
        { type: "subtitle", text: "足跡の先。段ボールの陰に、霜をかぶった、作業靴。まだ、湯気が、立つ。", duration: 5 },
        { type: "objective", text: "温度表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ondo4", label: "温度表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ondo4" }, volume: 0.6 },
        { type: "subtitle", text: "温度表示が、マイナス四十度に、下がっていく。息が、白く、固まる。", duration: 5 },
        { type: "objective", text: "冷凍機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "reitoki", label: "冷凍機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "reitoki" }, volume: 0.6 },
        { type: "subtitle", text: "冷凍機の霜の中に、手形。内側から、押された、跡。", duration: 5 },
        { type: "objective", text: "防寒着を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bokan", label: "防寒着を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bokan" }, volume: 0.6 },
        { type: "subtitle", text: "防寒着のポケットに、凍った社員証。写真の顔は、あなた。", duration: 5 },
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
        { type: "subtitle", text: "冷凍機の音の下で、ぱき、と氷の割れる音。誰かの、一歩目。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tojita", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "段ボールの山の間に、霜で真っ白な、人影。凍った目が、あなたを追い、ひび割れた口が、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tojita", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tojita", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tojita2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "庫内の全ての段ボールから、凍った手が、突き出す。冷凍機が止まり、扉が、凍りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tojita2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tojita2", visible: false },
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
        { type: "lights", group: "rs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "庫内の灯りが、一つずつ、消える。出口の扉に、霜が、張り付く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tojita2", visible: true },
        { type: "move", target: "tojita2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tojita2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tojita2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tojita2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "冷凍倉庫の霜",
          text: "「さむい、ね」\n翌朝、冷凍倉庫の隅に、凍った段ボールが、一つ。中に、あなたの防寒着と、白い息が、閉じ込められていた。",
        },
      ],
    })),
  ],
};
