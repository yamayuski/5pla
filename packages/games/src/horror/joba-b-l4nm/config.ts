import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「乗馬クラブの厩舎」の演出データ。
 * interact 連鎖、zone 発火、人影 jb-hito / jb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "joba-b-l4nm",
  title: "乗馬クラブの厩舎",
  intro: [
    "夜の厩舎。",
    "馬の鼻息、乾草の匂い。",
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
        { type: "subtitle", text: "忘れ物を取りに、閉園後の厩舎へ、一人で入る。", duration: 5 },
        { type: "objective", text: "飼い葉桶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaiba", label: "飼い葉桶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaiba" }, volume: 0.6 },
        { type: "subtitle", text: "馬房の奥で、蹄が、地面を、一度、掻く。", duration: 5 },
        { type: "objective", text: "鞍掛けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kura", label: "鞍掛けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kura" }, volume: 0.6 },
        { type: "subtitle", text: "鞍が、かたりと、落ちる。", duration: 5 },
        { type: "objective", text: "馬房の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bobo", label: "馬房の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bobo" }, volume: 0.6 },
        { type: "subtitle", text: "乾草が、内側から、盛り上がる。", duration: 5 },
        { type: "objective", text: "乾草の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kusa", label: "乾草の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kusa" }, volume: 0.6 },
        { type: "subtitle", text: "馬が、いっせいに、鼻息を、止める。", duration: 5 },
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
        { type: "subtitle", text: "桶の中。餌が、ひとり分、手つかずで、残っている。あなたの靴の大きさの、足跡。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥。乗馬服の人影が、馬房の暗がりで、馬と、同じ向きに、あなたを、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "馬房の扉が、蹴破られ、乗馬服の人影が、四つん這いで、いななきながら、あなたへ、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jb-hito2", visible: false },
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
        { type: "lights", group: "jb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外への戸が、閂ごと、閉まる。通路の灯りが、一つずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "move", target: "jb-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "乗馬クラブの厩舎",
          text: "「乗って、ください」\n翌朝、馬房に、見慣れない一頭。あなたの影が、鞍の上で、揺れている。",
        },
      ],
    })),
  ],
};
