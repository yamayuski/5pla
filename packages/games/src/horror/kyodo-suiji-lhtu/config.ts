import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「四つのコンロ」の演出データ。
 * 炎 flame-1〜4 の visible、元栓 valve の interact、入口 exit-door、人影 cook。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyodo-suiji-lhtu",
  title: "四つのコンロ",
  intro: [
    "古い下宿の共同炊事場。夜食を作りに降りてきた。",
    "ガスの匂いが少し、気になる。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 7] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜の共同炊事場。ガスの匂いが、わずかにする。", duration: 5 },
        { type: "objective", text: "コンロを確認する" },
      ],
    },
    {
      id: "f1",
      when: { type: "look", target: "stove-1", maxAngleDeg: 35, maxDistance: 8 },
      requires: ["intro"],
      actions: [
        { type: "visible", target: "flame-1", visible: true },
        { type: "sound", sound: "buzz", at: { node: "stove-1" }, volume: 0.4 },
        { type: "subtitle", text: "一番の火が点いている。誰も使っていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "f2",
      when: { type: "time", at: 85 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "flame-2", visible: true },
        { type: "sound", sound: "buzz", at: { node: "stove-2" }, volume: 0.4 },
        { type: "subtitle", text: "二番にも火が点いた。ガスの元栓は、閉まっているはず。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "f3",
      when: { type: "time", at: 125 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "flame-3", visible: true },
        { type: "sound", sound: "buzz", at: { node: "stove-3" }, volume: 0.4 },
        { type: "flicker", duration: 0.5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "valve",
      when: { type: "interact", target: "valve", label: "元栓を閉める", maxDistance: 3 },
      requires: ["f2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "valve" }, volume: 0.7 },
        { type: "visible", target: "flame-1", visible: false },
        { type: "visible", target: "flame-2", visible: false },
        { type: "visible", target: "flame-3", visible: false },
        { type: "subtitle", text: "火が消えた。――背後で、同じ元栓がもう一度、回された。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 180 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "kit", on: false },
        { type: "drone", level: 0.25 },
        { type: "visible", target: "flame-4", visible: true },
        { type: "visible", target: "flame-1", visible: true },
        { type: "visible", target: "flame-2", visible: true },
        { type: "visible", target: "flame-3", visible: true },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "四つの青い火だけが、暗闇に並ぶ。四番目は、当番表の空欄。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "cook",
      when: { type: "after", trigger: "lock", delay: 6 },
      actions: [
        { type: "lights", group: "kit", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cook", visible: true },
        { type: "move", target: "cook", to: [0, 0, 5.0], duration: 4 },
        { type: "heartbeat", bpm: 125 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cook", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "四つのコンロ",
          text: "「四番、あなたの当番ですよ」\n翌朝、炊事場のコンロは四つとも火が点いたままだった。\n当番表の四番目の欄に、新しい名前が書き込まれていた。",
        },
      ],
    })),
  ],
};
