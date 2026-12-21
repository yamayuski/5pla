import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「場外車券売り場の最終レース」の演出データ。
 * モニター monitor / 予想紙 stand / 窓口 window-a の interact 連鎖、人影 fan / clerk、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keirin-jo-74hs",
  title: "場外車券売り場の最終レース",
  intro: [
    "閉場後の場外車券売り場。",
    "巨大モニターの映像が、誰もいない客席を照らしている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 10] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉場後の場外車券売り場。忘れ物を取りに戻った。モニターだけが、点いている。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "monitor", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "最終レースの映像。選手の背番号が、七。……あなたの、昔の背番号と、同じ。", duration: 5 },
        { type: "objective", text: "予想紙を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stand", label: "予想紙を見る", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "stand" }, volume: 0.5 },
        { type: "subtitle", text: "全車に、赤線。余白に、手書きで、あなたの名前と、買い目。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "fan", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席に、客。新聞を広げたまま、顔が、あなたの方へ、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "fan", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "fan", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "window-a", label: "窓口を覗く", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "window-a" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の奥から、車券が、一枚、すっと出てきた。購入者は、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口の奥に、売り子。「本日は、受付終了です」と言いながら、車券を、差し出している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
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
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「ゴール、まで、あと、一周」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "clerk", visible: true },
        { type: "move", target: "clerk", to: [-3, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "clerk", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "場外車券売り場の最終レース",
          text: "「ご購入、ありがとうございました」\n翌朝、売り上げ集計には、払い戻しのない車券が、一枚だけ、存在していた。",
        },
      ],
    })),
  ],
};
