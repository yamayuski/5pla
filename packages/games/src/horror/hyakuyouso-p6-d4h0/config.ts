import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「百葉箱の気象観測」の演出データ。
 * interact 連鎖、zone 発火、人影 hy-hito / hy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hyakuyouso-p6-d4h0",
  title: "百葉箱の気象観測",
  intro: [
    "廃校の校庭。",
    "風の音、遠い霜柱の軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "深夜の校庭で、百葉箱の定時観測をする。", duration: 5 },
        { type: "objective", text: "百葉箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyakuyou", label: "百葉箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hyakuyou" }, volume: 0.6 },
        { type: "subtitle", text: "雨量計に、赤い水が、溜まっている。", duration: 5 },
        { type: "objective", text: "雨量計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uryou", label: "雨量計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "uryou" }, volume: 0.6 },
        { type: "subtitle", text: "風向計が、風もないのに、あなたを指す。", duration: 5 },
        { type: "objective", text: "風向計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kazamuki", label: "風向計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kazamuki" }, volume: 0.6 },
        { type: "subtitle", text: "朝礼台に、霜の足跡が、並ぶ。", duration: 5 },
        { type: "objective", text: "朝礼台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chourei", label: "朝礼台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chourei" }, volume: 0.6 },
        { type: "subtitle", text: "百葉箱の中から、小さな、ノックの音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "温度計の目盛りが、読み取るたびに、下がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "校門の前、霜に覆われた制服の人影。温度計を、片手に、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "百葉箱の扉が破裂するように開き、凍った腕が伸びる。校門の人影が、一直線に走る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hy-hito2", visible: false },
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
        { type: "lights", group: "hy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "校門が、霜で凍りつく。校庭の外灯が、一本ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "move", target: "hy-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "百葉箱の気象観測",
          text: "「観測、終了」\n翌朝、百葉箱の温度計は、マイナス四十度を示し、箱の中に、あなたの観測野帳が、凍って挟まっている。",
        },
      ],
    })),
  ],
};
