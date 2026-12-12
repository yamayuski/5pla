import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「吹きガラス工房の炉」の演出データ。
 * interact 連鎖、zone 発火、人影 garasu-k / garasu-k2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "garasu-kouba-fuki-38fl",
  title: "吹きガラス工房の炉",
  intro: [
    "夜の吹きガラス工房。",
    "炉の、ごう、という音。",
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
        { type: "subtitle", text: "夜のガラス工房。炉の火を、落とす。", duration: 5 },
        { type: "objective", text: "炉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ro", label: "炉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "ro" }, volume: 0.6 },
        { type: "subtitle", text: "炉の火が、落ちない。炎の中に、手の形をした、影が、並んでいる。", duration: 5 },
        { type: "objective", text: "吹き竿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sao", label: "吹き竿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "吹き竿の先に、膨らんだ硝子。中に、小さな、目が、一つ。", duration: 5 },
        { type: "objective", text: "ガラス瓶の棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tana3", label: "ガラス瓶の棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana3" }, volume: 0.6 },
        { type: "subtitle", text: "棚の瓶が、全て、こちらを、向いている。瓶の中の人影が、一斉に、口を、開く。", duration: 5 },
        { type: "objective", text: "作業台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daidai", label: "作業台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "daidai" }, volume: 0.6 },
        { type: "subtitle", text: "作業台に、作りかけの硝子像。あなたに、そっくり。胸が、まだ、熱い。", duration: 5 },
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
        { type: "subtitle", text: "炉の中で、ぱち、と、火が爆ぜる。落としたはずの、火が。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "garasu-k", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "炉の明かりの向こうに、透き通った人影。ガラスのような体。中に、小さな泡が、ゆっくり、上がっていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "garasu-k", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "garasu-k", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "garasu-k2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の瓶が、一斉に、爆ぜる。炉から、透明な腕が、溶けた硝子を、引きずって、あなたに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "garasu-k2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "garasu-k2", visible: false },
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
        { type: "lights", group: "gr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "炉の炎が、巨大に、膨らむ。工房の熱で、扉の取っ手が、赤く、焼けていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "garasu-k2", visible: true },
        { type: "move", target: "garasu-k2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "garasu-k2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "garasu-k2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "garasu-k2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "吹きガラス工房の炉",
          text: "「吹いて、吹いて」\n翌朝、工房の棚に、新しい硝子像が、一つ。あなたの背丈で、胸の中に、小さな、泡が、並んでいた。",
        },
      ],
    })),
  ],
};
