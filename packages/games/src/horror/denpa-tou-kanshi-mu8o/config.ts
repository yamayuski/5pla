import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電波塔の足元」の演出データ。
 * interact 連鎖、zone 発火、人影 hoshu-h / hoshu-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "denpa-tou-kanshi-mu8o",
  title: "電波塔の足元",
  intro: [
    "夜の山頂の電波塔。",
    "風の、塔を鳴らす音。",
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
        { type: "subtitle", text: "夜の山頂。電波塔の保守点検を、する。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "radio2", label: "無線機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio2" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、定時連絡。「こちら、塔の上。異常なし」。声は、あなたと、同じ。", duration: 5 },
        { type: "objective", text: "配電盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haiden", label: "配電盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "配電盤のランプが、全て、点灯。表示は、「塔上　人員　二名」。", duration: 5 },
        { type: "objective", text: "非常階段を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaidan2", label: "非常階段を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kaidan2" }, volume: 0.6 },
        { type: "subtitle", text: "非常階段に、足音。塔の上から、一段ずつ、降りてくる。", duration: 5 },
        { type: "objective", text: "赤色灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "akaro", label: "赤色灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "akaro" }, volume: 0.6 },
        { type: "subtitle", text: "赤色灯が、点滅を、止める。常時、点灯。塔の上から、こちらを、照らす。", duration: 5 },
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
        { type: "subtitle", text: "無線機が、ざざ、と、鳴る。雑音の奥に、人の、息づかい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hoshu-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "非常階段の影に、作業服の人影。塔の上から、降りてきた。ヘルメットの下が、真っ暗。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hoshu-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hoshu-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hoshu-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "非常階段から、無数の足音。ヘルメットの影が、階段を、埋め尽くし、一斉に、あなたに、殺到する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hoshu-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hoshu-h2", visible: false },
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
        { type: "lights", group: "dp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機械室の電源が、落ちる。非常階段の足音が、止まる。扉の向こうで、息をひそめている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hoshu-h2", visible: true },
        { type: "move", target: "hoshu-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hoshu-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshu-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshu-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電波塔の足元",
          text: "「交代の、時間です」\n翌朝、電波塔の保守記録には、あなたの名前の、作業員が、塔の上で、点検中と、記載されていた。",
        },
      ],
    })),
  ],
};
