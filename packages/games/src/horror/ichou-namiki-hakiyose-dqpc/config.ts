import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銀杏並木の落ち葉掃き」の演出データ。
 * interact 連鎖、zone 発火、人影 ichou-hito / ichou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ichou-namiki-hakiyose-dqpc",
  title: "銀杏並木の落ち葉掃き",
  intro: [
    "夜の銀杏並木。",
    "葉擦れの音。",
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
        { type: "subtitle", text: "銀杏並木。落ち葉を、集める。", duration: 5 },
        { type: "objective", text: "竹箒を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "houki", label: "竹箒を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "houki" }, volume: 0.6 },
        { type: "subtitle", text: "集めた山の下から、靴下の、つま先。落ち葉が、ゆっくり、盛り上がる。", duration: 5 },
        { type: "objective", text: "落ち葉の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ochiba", label: "落ち葉の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ochiba" }, volume: 0.6 },
        { type: "subtitle", text: "竹箒の穂先に、長い、黒髪が、絡んでいる。抜いても、増える。", duration: 5 },
        { type: "objective", text: "一輪車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ichirin", label: "一輪車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ichirin" }, volume: 0.6 },
        { type: "subtitle", text: "一輪車の袋の数が、一枚、多い。袋の中は、重く、温かい。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gaitou", label: "街灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gaitou" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、ちらつく。照らされた並木の影が、一本、人の形をしている。", duration: 5 },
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
        { type: "subtitle", text: "銀杏の実の匂いが、急に、濃くなる。足元で、ぷち、と、何かが、潰れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ichou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "並木の奥、黄色い葉に、全身を、覆われた人影。立っているのに、足元の落ち葉が、減っていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ichou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ichou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ichou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足元の葉が、すべて、舞い上がる。葉の中から、真っ白に腐った、顔が、あなたを、のぞく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ichou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ichou-hito2", visible: false },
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
        { type: "lights", group: "ic", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "並木の道が、落ち葉で、ふさがる。さっき掃いたはずの道に、足跡が、あなたの方へ、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ic", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ichou-hito2", visible: true },
        { type: "move", target: "ichou-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ichou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銀杏並木の落ち葉掃き",
          text: "「あつめて、くれて、ありがとう」\n翌朝、銀杏の根元の落ち葉の山から、あなたの片方の靴だけが、のぞいていた。",
        },
      ],
    })),
  ],
};
