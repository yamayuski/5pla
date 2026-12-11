import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回転寿司の止まらないレーン」の演出データ。
 * interact 連鎖、zone 発火、人影 itamae3 / itamae4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaitenzushi-kyoten-79c0",
  title: "回転寿司の止まらないレーン",
  intro: [
    "閉店後の回転寿司。",
    "遠くで、水の流れる音。",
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
        { type: "subtitle", text: "閉店後の回転寿司。レーンを、掃除する。", duration: 5 },
        { type: "objective", text: "レーンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lane", label: "レーンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lane" }, volume: 0.6 },
        { type: "subtitle", text: "流れてくる皿に、昨夜の夕食が、そのまま、載っている。皿の縁に、あなたの歯形。", duration: 5 },
        { type: "objective", text: "醤油の補充台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shouyu", label: "醤油の補充台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shouyu" }, volume: 0.6 },
        { type: "subtitle", text: "醤油の補充台。ボトルの中身が、全て、赤黒く濁っている。", duration: 5 },
        { type: "objective", text: "皿のタワーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sara", label: "皿のタワーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sara" }, volume: 0.6 },
        { type: "subtitle", text: "注文タッチパネルが、点灯。「ご注文　あなた　一名」。履歴は、百件以上。", duration: 5 },
        { type: "objective", text: "注文タッチパネルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "panel3", label: "注文タッチパネルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "panel3" }, volume: 0.6 },
        { type: "subtitle", text: "皿のタワーが、崩れる。割れた皿の下に、白い指が、数本。", duration: 5 },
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
        { type: "subtitle", text: "レーンが、ゴトン、と動いた。電源は、落としたはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "itamae3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "レーンの内側に、板前の人影。真っ白な手で、握っている。握る度、皿の数が、増える。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "itamae3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "itamae3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "itamae4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "レーンの全ての皿が、一斉に、こちらを向く。蓋が、跳ね、中から、人の手が、飛び出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "itamae4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "itamae4", visible: false },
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
        { type: "lights", group: "kz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レーンが、加速する。皿が、出口の前に、積み上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "itamae4", visible: true },
        { type: "move", target: "itamae4", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "itamae4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回転寿司の止まらないレーン",
          text: "「へい、お待ち」\n翌朝、回転寿司のレーンに、皿が一枚、残っていた。載っていたのは、あなたの腕時計と、小さな、メモ。「新鮮」。",
        },
      ],
    })),
  ],
};
