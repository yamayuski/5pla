import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガラス温室の水やり当番」の演出データ。
 * 台帳 hachi → jaguchi → ondokei → ookii の interact 連鎖、zone 発火の霧、人影 ue / tsuta、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukai-mokuyou-aj54",
  title: "ガラス温室の水やり当番",
  intro: [
    "夜の大学の温室。",
    "遠くで、水の、滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.06, 0.03], density: 0.04 },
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
        { type: "subtitle", text: "大学の温室。夜間の水やり当番を、始める。", duration: 5 },
        { type: "objective", text: "鉢の台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hachi", label: "鉢の台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hachi" }, volume: 0.6 },
        { type: "subtitle", text: "台帳。今日の鉢は、四十。数え直すと、四十一。増えた鉢には、あなたの名札。", duration: 5 },
        { type: "objective", text: "蛇口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jaguchi", label: "蛇口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jaguchi" }, volume: 0.6 },
        { type: "subtitle", text: "蛇口から出る水が、生温かい。湯気の中に、鉄の匂い。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondokei", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ondokei" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、三十六度。葉が、あなたの方へ、一斉に、向きを変える。", duration: 5 },
        { type: "objective", text: "大きな鉢を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ookii", label: "大きな鉢を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ookii" }, volume: 0.6 },
        { type: "subtitle", text: "一番大きな鉢。土が、人の形に、盛り上がり、根が、足元へ、伸びてくる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "温室の霧が、濃くなる。蔓という蔓が、ガラスの天井から、垂れ下がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ue", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鉢の間に、人の形の、蔓の塊。葉が、呼吸のように、上下している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ue", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ue", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuta", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "温室の奥の蔓から、人の形が、剥がれ落ちる。蔓の腕で、あなたを、絡め取りに来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuta", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuta", visible: false },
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
        { type: "lights", group: "ko", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "蔓の擦れる音が、四方から、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ko", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuta", visible: true },
        { type: "move", target: "tsuta", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuta", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuta" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuta" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガラス温室の水やり当番",
          text: "「よく、育ちました」\n翌朝、温室の一番大きな鉢に、新しい花が、一輪。花びらの下に、あなたの瞳が、咲いていた。",
        },
      ],
    })),
  ],
};
