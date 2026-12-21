import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「皆既月食の屋上」の演出データ。
 * interact 連鎖、zone 発火、人影 gessho-hito / gessho-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gesshoku-okujou-ezye",
  title: "皆既月食の屋上",
  intro: [
    "皆既月食の夜。",
    "風が、高い。",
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
        { type: "subtitle", text: "皆既月食の夜。マンションの屋上で、観測する。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "scope", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "scope" }, volume: 0.6 },
        { type: "subtitle", text: "ノートの記録。「午前一時五十分　窓、十三室　消灯」。数が、次々、増えていく。", duration: 5 },
        { type: "objective", text: "貯水槽を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chosuiso", label: "貯水槽を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chosuiso" }, volume: 0.6 },
        { type: "subtitle", text: "貯水槽の中から、誰かが、内側を、叩いている。", duration: 5 },
        { type: "objective", text: "避雷針を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hirai", label: "避雷針を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hirai" }, volume: 0.6 },
        { type: "subtitle", text: "避雷針の根元に、住民の靴が、揃えて、並べられている。", duration: 5 },
        { type: "objective", text: "観測ノートを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "obs", label: "観測ノートを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "obs" }, volume: 0.6 },
        { type: "subtitle", text: "屋上の扉が、ゆっくり、開く。階段から、足音が、続々。", duration: 5 },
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
        { type: "subtitle", text: "月が、欠けた。眼下の街の窓が、一つ、消えた。階段から、扉の音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gessho-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋上の縁に、並んで立つ人影。月の欠けた方向を、じっと、見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gessho-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gessho-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gessho-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "月が、赤く、消える。屋上の縁から、無数の人影が、一斉に、こちらへ、這い寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gessho-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gessho-hito2", visible: false },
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
        { type: "lights", group: "gs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "屋上の扉が、閉まる。月は、真っ赤。縁に、立つ人影が、全員、こちらを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gessho-hito2", visible: true },
        { type: "move", target: "gessho-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gessho-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gessho-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gessho-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "皆既月食の屋上",
          text: "「みんな、きたよ」\n翌朝、屋上には、住民の人数分の、靴と、あなたの望遠鏡が、残されていた。",
        },
      ],
    })),
  ],
};
