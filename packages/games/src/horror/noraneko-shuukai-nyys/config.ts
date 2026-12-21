import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「野良猫の集会所」の演出データ。
 * interact 連鎖、zone 発火、人影 neko-hito / neko-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "noraneko-shuukai-nyys",
  title: "野良猫の集会所",
  intro: [
    "深夜の空き地。",
    "猫の目が、闇に、点々と。",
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
        { type: "subtitle", text: "深夜の空き地。猫の集会を、見かける。", duration: 5 },
        { type: "objective", text: "猫の餌皿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "esa", label: "猫の餌皿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "餌皿の中身が、減っている。皿の縁に、小さな、人の歯形。", duration: 5 },
        { type: "objective", text: "古いソファを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sofa", label: "古いソファを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sofa" }, volume: 0.6 },
        { type: "subtitle", text: "缶詰の山に、爪痕。缶の側面に、「あなたの　家の　鍵」と、猫の爪で、引っかかれている。", duration: 5 },
        { type: "objective", text: "缶詰の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanzume", label: "缶詰の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kanzume" }, volume: 0.6 },
        { type: "subtitle", text: "ソファの上の毛布が、人の形に、へこむ。温かい。", duration: 5 },
        { type: "objective", text: "小さな祠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hokora2", label: "小さな祠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hokora2" }, volume: 0.6 },
        { type: "subtitle", text: "祠の戸が、揺れる。中から、猫の声で、あなたの、名前を、呼ぶ。", duration: 5 },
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
        { type: "subtitle", text: "暗闇の中で、無数の猫の目が、同時に、こちらを、向いた。鳴き声は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "neko-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "猫の輪の中心、猫背の人影が、四つん這いで、こちらを、見ている。目が、猫のように、光る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "neko-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "neko-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "neko-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "猫が、一斉に、鳴く。輪の中心から、無数の光る目が、飛びかかってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "neko-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "neko-hito2", visible: false },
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
        { type: "lights", group: "nn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "空き地の入口が、猫で、びっしり、埋まる。全員が、同じ速度で、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "neko-hito2", visible: true },
        { type: "move", target: "neko-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "neko-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neko-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neko-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "野良猫の集会所",
          text: "「おかえり」\n翌朝、あなたの家の玄関先に、小さな足跡が、無数に、並んでいた。扉は、内側から、開いていた。",
        },
      ],
    })),
  ],
};
