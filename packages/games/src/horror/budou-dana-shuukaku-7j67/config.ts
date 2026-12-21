import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「葡萄棚の収穫」の演出データ。
 * interact 連鎖、zone 発火、人影 budou-hito / budou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "budou-dana-shuukaku-7j67",
  title: "葡萄棚の収穫",
  intro: [
    "夜の葡萄園。",
    "甘い匂いが、濃い。",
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
        { type: "subtitle", text: "夜の葡萄園。熟れた房を、収穫する。", duration: 5 },
        { type: "objective", text: "葡萄の房を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "budou", label: "葡萄の房を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "budou" }, volume: 0.6 },
        { type: "subtitle", text: "糖度計の数値が、二十四から、人間の体温へ。ぐんぐん上がる。", duration: 5 },
        { type: "objective", text: "収穫籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kago3", label: "収穫籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago3" }, volume: 0.6 },
        { type: "subtitle", text: "収穫籠の房が、減っている。切った数と、合わない。", duration: 5 },
        { type: "objective", text: "剪定鋏を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hasami", label: "剪定鋏を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hasami" }, volume: 0.6 },
        { type: "subtitle", text: "剪定鋏に、赤紫の汁。葡萄ではない、粘りけ。", duration: 5 },
        { type: "objective", text: "糖度計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toudo", label: "糖度計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "toudo" }, volume: 0.6 },
        { type: "subtitle", text: "棚の影で、誰かが、房を、かじる音。しゃり、しゃり。", duration: 5 },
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
        { type: "subtitle", text: "房を切ると、棚の上で、同じ数だけ、ぼたぼたと、実が、落ちてきた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "budou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の間の通路、立ち尽くす人影。顔の位置に、葡萄の房が、ぶら下がっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "budou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "budou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "budou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚が、天井まで、垂れ下がる。房が、すべて、口を、開く。紫の指が、ぞろぞろ、這い出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "budou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "budou-hito2", visible: false },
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
        { type: "lights", group: "bd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、蔓で、ぐるぐる巻きに、塞がる。棚の房が、あなたの顔の高さまで、降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "budou-hito2", visible: true },
        { type: "move", target: "budou-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "budou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "budou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "budou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "葡萄棚の収穫",
          text: "「うれたね」\n翌朝、棚には、一房だけ、あなたの、髪色の、実がなっていた。",
        },
      ],
    })),
  ],
};
