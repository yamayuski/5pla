import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「閉店後の猫」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 cat-tower、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["check-tower", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "cat-cafe",
  title: "閉店後の猫",
  intro: ["閉店後の猫カフェで、最後の見回りをしている。", "キャットタワーと、丸くなって眠る猫たち。"],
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
        { type: "subtitle", text: "猫の寝息。空調の低い音が続く。", duration: 5 },
        { type: "objective", text: "猫の数を数えて記録する" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥で、猫の鈴がちりんと一度鳴った。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。猫が全部、同じ方向を見つめていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "キャットタワーの上に、背を丸めた人影が座っていた。", duration: 4 },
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
        { type: "subtitle", text: "店の戸が閉まり、猫の鈴の音が止まった。", duration: 5 },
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
        { type: "objective", text: "奥のキャットタワーを確かめる" },
        { type: "subtitle", text: "電灯が落ちた。暗闇で無数の目が光り、奥から爪で床を引っ掻く音が近づく。", duration: 7 },
      ],
    },
    {
      id: "check-tower",
      when: { type: "interact", target: "cat-tower", label: "奥のキャットタワーを確かめる", maxDistance: 2.6 },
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
          title: "閉店後の猫",
          text: "翌朝、店長は監視カメラに、数えられない猫が一匹映っているのを見つけた。\n首輪の鈴には、あなたの名前が彫られていた。",
        },
      ],
    })),
  ],
};
