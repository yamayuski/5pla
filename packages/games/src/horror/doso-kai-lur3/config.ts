import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「同窓会の幹事席」の演出データ。
 * 名札台 tags / 出席簿 list の interact 連鎖、人影 guest / classmate、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doso-kai-lur3",
  title: "同窓会の幹事席",
  intro: [
    "二十年ぶりの同窓会、開場前の宴会場。",
    "円卓の白いクロスだけが、薄暗く光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "二十年ぶりの同窓会。幹事のあなたは、一番に会場に着いた。受付の準備を。", duration: 5 },
        { type: "objective", text: "名札台を確かめる" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tags", label: "名札を並べる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tags" }, volume: 0.5 },
        { type: "subtitle", text: "名札は、四十二枚。一枚だけ、名前が、読めない。", duration: 5 },
        { type: "objective", text: "出席簿を確認する" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "list", label: "出席簿を確認する", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "list" }, volume: 0.5 },
        { type: "subtitle", text: "「出席」に丸の付いた人数は、四十二。来る予定は、四十一。……あなたを入れて。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "円卓に、名札のない人。みんなに、混ざって、笑っているように見える。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "l2",
      when: { type: "interact", target: "list", label: "もう一度、出席簿を見る", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "list" }, volume: 0.6 },
        { type: "subtitle", text: "欠席の欄に、あなたの名前。……誰かが、さっき、書き換えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "classmate", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁際に、見覚えのない同級生。「久しぶり」と、口だけが動く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "classmate", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "classmate", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "banquet", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「乾杯の、時間です」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "banquet", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guest", visible: true },
        { type: "move", target: "guest", to: [0, 0, 4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guest", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "同窓会の幹事席",
          text: "「やっと、全員、揃ったね」\n翌朝、卒業アルバムの集合写真に、顔を伏せた四十三人目が、写り込んでいた。",
        },
      ],
    })),
  ],
};
