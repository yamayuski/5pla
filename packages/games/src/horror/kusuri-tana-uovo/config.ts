import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「調剤薬局の夜間窓口」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja / kanja2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kusuri-tana-uovo",
  title: "調剤薬局の夜間窓口",
  intro: [
    "深夜の調剤薬局。",
    "遠くで、冷蔵庫の唸り。",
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
        { type: "subtitle", text: "深夜の薬局。夜間窓口で、受付を、する。", duration: 5 },
        { type: "objective", text: "受付カウンターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "uketsuke3", label: "受付カウンターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke3" }, volume: 0.6 },
        { type: "subtitle", text: "処方箋の患者名が、あなた。処方日は、明日。薬の欄は、空白のまま。", duration: 5 },
        { type: "objective", text: "薬棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kusuri", label: "薬棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kusuri" }, volume: 0.6 },
        { type: "subtitle", text: "呼び鈴が、押される。窓の外に、誰もいない。もう一度、押される。", duration: 5 },
        { type: "objective", text: "処方箋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shohou", label: "処方箋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shohou" }, volume: 0.6 },
        { type: "subtitle", text: "薬棚の引き出しの全てに、同じ薬。名前は、「眠らないための薬」。", duration: 5 },
        { type: "objective", text: "呼び鈴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yobirin", label: "呼び鈴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yobirin" }, volume: 0.6 },
        { type: "subtitle", text: "待合の診察券の山に、あなたの名前。順番は、一番。", duration: 5 },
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
        { type: "subtitle", text: "待合の椅子が、一つ、きしむ。誰も、座っていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合の椅子に、患者。診察券を、握り締めて、ずっと、受付窓口を、見ている。名前を、呼ばれるのを、待って。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "薬棚の引き出しが、全て、一斉に開く。待合に、無数の患者が現れる。全員、同じ診察券を、掲げている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja2", visible: false },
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
        { type: "lights", group: "ks3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "受付窓口の外から、診察券を、カウンターに、置く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja2", visible: true },
        { type: "move", target: "kanja2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "調剤薬局の夜間窓口",
          text: "「お薬、出ましたよ」\n翌朝、薬局の受付に、新しい処方箋が一枚、残されていた。薬の欄に、あなたの、名前。用法は、「一生、飲み続ける」。",
        },
      ],
    })),
  ],
};
