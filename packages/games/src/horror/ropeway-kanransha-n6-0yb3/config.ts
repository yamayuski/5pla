import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃業ロープウェイのゴンドラ」の演出データ。
 * interact 連鎖、zone 発火、人影 rw-hito / rw-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ropeway-kanransha-n6-0yb3",
  title: "廃業ロープウェイのゴンドラ",
  intro: [
    "夕闇の山麓駅。",
    "ワイヤーの、きしみ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "廃墟探索。止まったゴンドラに座ってみる。", duration: 5 },
        { type: "objective", text: "ゴンドラを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gondora", label: "ゴンドラを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gondora" }, volume: 0.6 },
        { type: "subtitle", text: "運行表の最終便が、今夜の日付に、書き換わっている。", duration: 5 },
        { type: "objective", text: "切符売り場を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kippu", label: "切符売り場を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kippu" }, volume: 0.6 },
        { type: "subtitle", text: "制御レバーが、ひとりでに、下がる。", duration: 5 },
        { type: "objective", text: "運行表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "unkou", label: "運行表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "unkou" }, volume: 0.6 },
        { type: "subtitle", text: "切符売り場に、切符が、一枚。「片道のみ」", duration: 5 },
        { type: "objective", text: "制御レバーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lever", label: "制御レバーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lever" }, volume: 0.6 },
        { type: "subtitle", text: "前のゴンドラの人影が、少し、近づいた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ワイヤーが、きしむ。ゴンドラが、一歩、前へ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rw-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "駅舎の奥、前のゴンドラに、人影。窓越しに、こちらを向いて、手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rw-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rw-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rw-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゴンドラの窓が割れ、人影が、乗り込んでくる。隣に、座る。顔を、近づけて。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rw-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rw-hito2", visible: false },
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
        { type: "lights", group: "rw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ゴンドラの扉が、外から、ロックされる。ワイヤーが、ゆっくり、巻き上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rw-hito2", visible: true },
        { type: "move", target: "rw-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rw-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rw-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rw-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃業ロープウェイのゴンドラ",
          text: "「本日、最終便です」\n翌朝、山頂駅。止まったゴンドラの窓に、手形が、内側から、びっしり。座席は、空。",
        },
      ],
    })),
  ],
};
