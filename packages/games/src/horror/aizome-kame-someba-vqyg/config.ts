import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「藍染の甕のぞき」の演出データ。
 * interact 連鎖、zone 発火、人影 aizome-hito / aizome-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "aizome-kame-someba-vqyg",
  title: "藍染の甕のぞき",
  intro: [
    "夜の染め場。",
    "藍の匂いが、鼻を、刺す。",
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
        { type: "subtitle", text: "夜の染め場。藍甕を、かき混ぜる。", duration: 5 },
        { type: "objective", text: "藍甕を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kame", label: "藍甕を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kame" }, volume: 0.6 },
        { type: "subtitle", text: "干し場の布の染まり方が、人の背丈。肩と、腕の、形が、できている。", duration: 5 },
        { type: "objective", text: "干し場の布を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nuno", label: "干し場の布を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nuno" }, volume: 0.6 },
        { type: "subtitle", text: "染め棒の先に、髪が、絡みついている。藍に染まって、真っ青。", duration: 5 },
        { type: "objective", text: "染め棒を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bou2", label: "染め棒を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bou2" }, volume: 0.6 },
        { type: "subtitle", text: "染め見本の色が、全部、同じ、黒に近い藍。", duration: 5 },
        { type: "objective", text: "染め見本を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mihon", label: "染め見本を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mihon" }, volume: 0.6 },
        { type: "subtitle", text: "甕の泡が、ぷくぷくと、人の声に、なる。「もっと、そめて」。", duration: 5 },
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
        { type: "subtitle", text: "棒を回す。甕の底で、何かに、当たった。ゆっくり、浮かんでくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "aizome-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "干し場の布の間に、藍色に、染まりきった人影。布と、同じように、垂れ下がって、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "aizome-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "aizome-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "aizome-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "干し場の全ての布が、人の形に、膨らむ。藍に染まった、無数の人影が、甕から、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "aizome-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "aizome-hito2", visible: false },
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
        { type: "lights", group: "az", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "染め場の戸が、藍で、固まって、開かない。布の人影が、一斉に、風もなく、こちらを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "az", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "aizome-hito2", visible: true },
        { type: "move", target: "aizome-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "aizome-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "aizome-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "aizome-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "藍染の甕のぞき",
          text: "「あなたも、そまる」\n翌朝、干し場の布の中に、あなたの形をした、藍染の布が、一枚、干されていた。",
        },
      ],
    })),
  ],
};
