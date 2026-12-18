import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コピー機の夜勤室」の演出データ。
 * interact 連鎖、zone 発火、人影 fk-hito / fk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fukuki-h-ra99",
  title: "コピー機の夜勤室",
  intro: [
    "夜の事務所のコピー室。",
    "機械の唸り、紙の音。",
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
        { type: "subtitle", text: "残業のコピー取り。複合機に、原稿を置く。", duration: 5 },
        { type: "objective", text: "複合機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "copy", label: "複合機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copy" }, volume: 0.6 },
        { type: "subtitle", text: "コピーが、また一枚、吐き出される。", duration: 5 },
        { type: "objective", text: "用紙トレイを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tray", label: "用紙トレイを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray" }, volume: 0.6 },
        { type: "subtitle", text: "シュレッダーが、勝手に、回り始める。", duration: 5 },
        { type: "objective", text: "シュレッダーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shred", label: "シュレッダーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shred" }, volume: 0.6 },
        { type: "subtitle", text: "用紙トレイが、紙で、満杯になる。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の貼り紙が、全部、同じ顔の写真に。", duration: 5 },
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
        { type: "subtitle", text: "出てきた紙に、後ろ姿。写っているのは、コピー室。あなたの背後に、誰か。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コピー機のガラス面。光が走るたび、背後の暗闇に、立つ人影が、浮かぶ。距離は、三歩。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "光が走り、人影が、閃光のたび、一歩ずつ、あなたの背中に、貼りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fk-hito2", visible: false },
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
        { type: "lights", group: "fk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下への出口の扉が、閉まり、複合機が、全ての光を、あなたへ、向ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fk-hito2", visible: true },
        { type: "move", target: "fk-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コピー機の夜勤室",
          text: "「原本は、こちらです」\n翌朝、複合機の読み取りガラスに、あなたの顔の形の、跡。コピー履歴は、数百枚。",
        },
      ],
    })),
  ],
};
