import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鰻の養殖池の夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 shinobi-un / shinobi-un2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "unagi-youshoku-ike-73by",
  title: "鰻の養殖池の夜番",
  intro: [
    "夜の鰻の養殖場。",
    "水の、ぬめった音。",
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
        { type: "subtitle", text: "夜の鰻の養殖場。池の水温を、確認する。", duration: 5 },
        { type: "objective", text: "池を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ike", label: "池を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ike" }, volume: 0.6 },
        { type: "subtitle", text: "池の鰻が、一斉に、水面に、顔を出している。全員が、こちらを、見ている。", duration: 5 },
        { type: "objective", text: "水温計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suion", label: "水温計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suion" }, volume: 0.6 },
        { type: "subtitle", text: "水温計の数値が、上がる。三十六度。人肌の、温度。", duration: 5 },
        { type: "objective", text: "餌槽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "esaso", label: "餌槽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esaso" }, volume: 0.6 },
        { type: "subtitle", text: "餌槽が、空。餌が、全部、食われ、人の髪が、一束、浮いている。", duration: 5 },
        { type: "objective", text: "収穫網を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ami2", label: "収穫網を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ami2" }, volume: 0.6 },
        { type: "subtitle", text: "収穫網が、重い。引き上げると、網の中で、何かが、蠢く。", duration: 5 },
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
        { type: "subtitle", text: "池の水面が、ぬるり、と、波打つ。鰻の影が、水の中を、一方向に、流れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinobi-un", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "池の暗闇から、ぬるり、と、這い出す、長い人影。ぬめった体で、こちらへ、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinobi-un", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinobi-un", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinobi-un2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "池の水が、一斉に、盛り上がる。無数の鰻が、人の腕のように、絡み合い、あなたを、池へ、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinobi-un2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinobi-un2", visible: false },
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
        { type: "lights", group: "un", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "池の水が、床まで溢れる。足元の水の中を、長い影が、無数に、這う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "un", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinobi-un2", visible: true },
        { type: "move", target: "shinobi-un2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinobi-un2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinobi-un2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinobi-un2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鰻の養殖池の夜番",
          text: "「かば焼き、いかが」\n翌朝、池の水位が、下がっていた。底には、あなたの靴が、揃えて、沈んでいた。",
        },
      ],
    })),
  ],
};
