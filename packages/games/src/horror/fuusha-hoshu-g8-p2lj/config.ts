import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「風力発電機の保守」の演出データ。
 * interact 連鎖、zone 発火、人影 fs-hito / fs-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fuusha-hoshu-g8-p2lj",
  title: "風力発電機の保守",
  intro: [
    "夜明け前の風車。",
    "ブレードの、回る低音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜明け前。風力発電機の定期保守に、入る。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seigyo", label: "制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の記録。作業員の入場者数が、一名ぶん、多い。出場の記録が、ない。", duration: 5 },
        { type: "objective", text: "梯子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hashigo", label: "梯子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "梯子が、きしむ。誰も、のぼっていないのに、一段ずつ、沈んでいく。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kogu", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kogu" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱の中に、先に作業した者の、手袋。まだ、温かい。", duration: 5 },
        { type: "objective", text: "警告灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keikoku", label: "警告灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "keikoku" }, volume: 0.6 },
        { type: "subtitle", text: "警告灯が、赤く、点滅。ブレードの音が、遠くから、あなたの鼓動に、同期する。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "制御盤が、「異常なし」。なのに、頭上から、金属の、擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fs-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "塔の奥、梯子の中ほどに、作業員の人影。逆さまに、ぶら下がって、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fs-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fs-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fs-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "梯子の上から、作業員が、ひゅっと、落ちてくる。着地の寸前で、止まる。顔が、目の前。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fs-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fs-hito2", visible: false },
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
        { type: "lights", group: "fs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "地上扉の電子錠が、外れない。風車の回転が、暴走し、塔全体が、うなりを上げて、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fs-hito2", visible: true },
        { type: "move", target: "fs-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fs-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fs-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fs-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "風力発電機の保守",
          text: "「だれも、降りてこない、ね」\n翌朝、保守完了報告。作業員の名前が、二名。あなたの名前が、ふたつ、並んでいた。",
        },
      ],
    })),
  ],
};
