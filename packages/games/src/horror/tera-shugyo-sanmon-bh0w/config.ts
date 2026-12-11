import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山寺の石段を数える」の演出データ。
 * interact 連鎖、zone 発火、人影 souryo / souryo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tera-shugyo-sanmon-bh0w",
  title: "山寺の石段を数える",
  intro: [
    "夜明け前の山寺。",
    "遠くで、鐘の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜明け前の山寺。千段の石段を、数えながら、登る。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tourou", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "灯籠が一つ消える。数えた段数より、足元の石段が、一段、多い。", duration: 5 },
        { type: "objective", text: "地蔵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jizoK", label: "地蔵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jizoK" }, volume: 0.6 },
        { type: "subtitle", text: "地蔵が、一体、増えている。どれも、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "山門の札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fuda", label: "山門の札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "山門の札の数字が、書き換わる。「千一段」。", duration: 5 },
        { type: "objective", text: "手水舎を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chozu", label: "手水舎を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chozu" }, volume: 0.6 },
        { type: "subtitle", text: "手水舎の水が、赤く濁る。柄杓が、勝手に、揺れる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "数えた数が、わからなくなる。誰かの声が、先に、次の数を、言った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "souryo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石段の上に、墨染めの僧の人影。笠を深く被り、あなたが、数を数える声に、合わせて、頷いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "souryo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "souryo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "souryo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "山門の扉が、一気に開く。闇の中から、無数の僧の人影が、念仏を唱えながら、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "souryo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "souryo2", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "下の石段が、闇に、呑まれていく。登るしか、道がない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "souryo2", visible: true },
        { type: "move", target: "souryo2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "souryo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "souryo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "souryo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山寺の石段を数える",
          text: "「千一」\n翌朝、山寺の石段は、千一段あった。最後の一段に、小さな地蔵が、置かれていた。顔は、あなたに、似ていた。",
        },
      ],
    })),
  ],
};
