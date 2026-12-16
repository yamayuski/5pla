import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「囲碁会所の対局」の演出データ。
 * interact 連鎖、zone 発火、人影 ig-hito / ig-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "igo-kaisho-3056",
  title: "囲碁会所の対局",
  intro: [
    "深夜の会所。",
    "碁石を置く、乾いた音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "深夜の囲碁会所。誰もいない盤に、座る。", duration: 5 },
        { type: "objective", text: "碁盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "goban", label: "碁盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "goban" }, volume: 0.6 },
        { type: "subtitle", text: "碁笥の石が、ひとつ、減っている。盤の上は、ひとつ、増えた。", duration: 5 },
        { type: "objective", text: "碁笥を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "goke", label: "碁笥を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "goke" }, volume: 0.6 },
        { type: "subtitle", text: "座布団の向かいが、ぬるく、へこんでいる。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の文字。「負ければ、席を、譲れ」", duration: 5 },
        { type: "objective", text: "掛け軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛け軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "盤の上の石が、人の顔の、形に、並んでいる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "白石が、ひとつ、勝手に、置かれた。ぱちん、と音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ig-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の奥、羽織の人影。碁盤の向こうで、じっと、あなたを待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ig-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ig-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ig-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "羽織の人影が、碁石を握りしめ、這い寄る。顔は、白い、碁石のように、のっぺり。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ig-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ig-hito2", visible: false },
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
        { type: "lights", group: "ig", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "会所の引き戸が、碁石で、塞がる。白石の影が、あなたの、足に、絡む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ig", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ig-hito2", visible: true },
        { type: "move", target: "ig-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ig-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ig-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ig-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "囲碁会所の対局",
          text: "「ありません」\n翌朝、碁盤の前に、座ったまま動かない人。盤の上は、黒石だけ。",
        },
      ],
    })),
  ],
};
