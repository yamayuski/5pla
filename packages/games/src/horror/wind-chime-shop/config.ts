import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「風鈴の音」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 chime-big、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["touch-chime", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "wind-chime-shop",
  title: "風鈴の音",
  intro: ["夏の夜、風鈴屋で閉店前の片付けを手伝っている。", "天井から無数の風鈴が下がり、ガラスが灯りを返す。"],
  spawn: { position: [0, 1.6, 2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.85, 0.88, 0.95] },
  flashlight: { enabled: false, intensity: 0.7, angleDeg: 42, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "遠くの花火の音。風鈴が静かに揺れている。", duration: 5 },
        { type: "objective", text: "風鈴の短冊を整える" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥の風鈴が、風もないのにちりんと鳴った。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。吊るした風鈴の短冊が、全部こちらを向いていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "風鈴の列の奥に、浴衣の人影が立っていた。", duration: 4 },
      ],
    },
    {
      id: "glimpse-gone",
      when: { type: "after", trigger: "glimpse", delay: 1.2 },
      actions: [{ type: "visible", target: "behind", visible: false }],
    },
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "entry-door", state: "slam" },
        { type: "door", door: "entry-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "subtitle", text: "店の戸が閉まり、風鈴が一斉に鳴り止んだ。", duration: 5 },
      ],
    },
    {
      id: "blackout",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "flicker", duration: 1.5 },
        { type: "lights", group: "front", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 104 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "objective", text: "一番大きな風鈴を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。暗闇で一つだけ大きな風鈴が鳴り、音が近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "touch-chime",
      when: { type: "interact", target: "chime-big", label: "大きな風鈴に触れる", maxDistance: 2.6 },
      requires: ["blackout"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "風鈴の音",
          text: "翌朝、店主は一番大きな風鈴の短冊に、見覚えのない字を見つけた。\n書かれていたのは、あなたの名前だった。",
        },
      ],
    })),
  ],
};
