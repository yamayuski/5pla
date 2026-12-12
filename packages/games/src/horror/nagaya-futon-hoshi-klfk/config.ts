import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「布団乾燥機の中」の演出データ。
 * interact 連鎖、zone 発火、人影 nebou / nebou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nagaya-futon-hoshi-klfk",
  title: "布団乾燥機の中",
  intro: [
    "夜の和室。",
    "遠くで、風の音。",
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
        { type: "subtitle", text: "夜の和室。布団乾燥機を、かける。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon2", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon2" }, volume: 0.6 },
        { type: "subtitle", text: "布団の膨らみが、人の形。ホースの風は、止まっているのに、動いている。", duration: 5 },
        { type: "objective", text: "布団乾燥機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kansouki", label: "布団乾燥機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kansouki" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥機の吹き出し口から、温かい、息。あなたの首に、かかる。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oshiire2", label: "押入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "oshiire2" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの布団が、全て、取り出されている。畳に、人の、跡。", duration: 5 },
        { type: "objective", text: "障子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouji3", label: "障子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "shouji3" }, volume: 0.6 },
        { type: "subtitle", text: "障子に、影。寝返りを打つ、形で、障子を、撫でる。", duration: 5 },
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
        { type: "subtitle", text: "布団が、ゆっくり、膨らんだ。呼吸するように、上下した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nebou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "障子の前に、寝巻きの人影。乾燥機の風に、髪を、揺らし、あなたの布団を、じっと、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nebou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nebou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nebou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "布団が、一斉に、跳ね上がる。中から、寝巻きの腕が、無数に、伸び、あなたを、包み込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nebou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nebou2", visible: false },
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
        { type: "lights", group: "fh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の戸が、閉まる。布団の中から、手が、あなたの足首を、そっと、掴む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nebou2", visible: true },
        { type: "move", target: "nebou2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nebou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nebou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nebou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "布団乾燥機の中",
          text: "「おやすみ、なさい」\n翌朝、布団は、きれいに、畳まれていた。中に、人の形の、温もりだけが、残っていた。",
        },
      ],
    })),
  ],
};
