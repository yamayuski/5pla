import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「冷凍倉庫の一番奥」の演出データ。
 * interact 連鎖、zone 発火、人影 kori / kori2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kofun-ressha-dai-m987",
  title: "冷凍倉庫の一番奥",
  intro: [
    "冷凍倉庫。",
    "冷却機の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "冷凍倉庫の夜間確認。庫内に、入る。", duration: 5 },
        { type: "objective", text: "霜の棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shimo", label: "霜の棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shimo" }, volume: 0.6 },
        { type: "subtitle", text: "霜の棚に、指の跡。凍った表面を、内側から、引っかいた、跡。", duration: 5 },
        { type: "objective", text: "フォークリフトを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fork", label: "フォークリフトを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "fork" }, volume: 0.6 },
        { type: "subtitle", text: "フォークリフトの運転席に、凍った作業着。座ったまま、動かない。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondo3", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ondo3" }, volume: 0.6 },
        { type: "subtitle", text: "温度計の表示が、上がり始める。「マイナス二十五」から、人肌の、温度へ。", duration: 5 },
        { type: "objective", text: "温かい段ボールを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "danboru", label: "温かい段ボールを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "danboru" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールの中から、小さな心音。段ボールが、ゆっくり、膨らむ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "庫内の冷気が、一筋、ふっと、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kori", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥に、霜に覆われた人影。体中が、白く凍り、あなたの息に、合わせて、少しずつ、溶けて、動き出す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kori", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kori", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kori2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "庫内の霜が、一斉に、砕け散る。氷漬けの人影が、割れた顔で、飛びかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kori2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kori2", visible: false },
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
        { type: "lights", group: "rt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "庫内の扉の取っ手が、凍りつく。内側から、開かない。気温が、さらに、下がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kori2", visible: true },
        { type: "move", target: "kori2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kori2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kori2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kori2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "冷凍倉庫の一番奥",
          text: "「出して」\n翌朝、庫内から、出荷品の段ボールが一つ。伝票の宛先は、あなたの家だった。",
        },
      ],
    })),
  ],
};
