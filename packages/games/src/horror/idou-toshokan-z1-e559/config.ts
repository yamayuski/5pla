import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「移動図書館の返却口」の演出データ。
 * interact 連鎖、zone 発火、人影 id-hito / id-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "idou-toshokan-z1-e559",
  title: "移動図書館の返却口",
  intro: [
    "夜の駐車場。",
    "エンジンの余韻、紙の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "最終運行の夜、返却を整理する。", duration: 5 },
        { type: "objective", text: "本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hondana", label: "本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "本棚の背表紙が、すべて、あなたの名前に、入れ替わっている。", duration: 5 },
        { type: "objective", text: "返却ボックスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "henkyaku", label: "返却ボックスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却ボックスから、本が落ちる音。ひとつ、またひとつ。", duration: 5 },
        { type: "objective", text: "貸出機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kashidashi", label: "貸出機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kashidashi" }, volume: 0.6 },
        { type: "subtitle", text: "貸出機が、誰も触れていないのに、ピッと鳴る。", duration: 5 },
        { type: "objective", text: "読書灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dokusho", label: "読書灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "dokusho" }, volume: 0.6 },
        { type: "subtitle", text: "読書灯の下、開いたままの本。栞の位置が、今、ずれた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "返却ボックスの貸出票。日付は、明日。借りた人の欄が、すべて、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "id-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "バスの最奥、背表紙を向けて立つ人影。本を、一冊、胸に抱えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "id-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "id-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "id-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書架が崩れ、人影が貸出票を握りしめて駆け寄る。「期限、過ぎてます」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "id-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "id-hito2", visible: false },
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
        { type: "lights", group: "id", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "後部扉が閉まり、バスが、ゆっくり走り出す。窓の外は、闇。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "id", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "id-hito2", visible: true },
        { type: "move", target: "id-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "id-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "id-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "id-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "移動図書館の返却口",
          text: "「延滞料金が、発生しております」\n翌朝、廃車場のバスから、貸出カード一枚。最後の貸出は、あなた。返却期限は、永遠に、今日。",
        },
      ],
    })),
  ],
};
