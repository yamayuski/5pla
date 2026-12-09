import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「歩道橋の段数」の演出データ。
 * 照明 group a/b/c、数字札 n-1〜6 / n-4b、人影 umbrella / back。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hodokyo-lenp",
  title: "歩道橋の段数",
  intro: [
    "国道をまたぐ歩道橋を、徒歩で渡る。",
    "手すりの数字を数えながら歩く、癖がある。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 16] },
  fog: { color: [0.02, 0.03, 0.04], density: 0.015 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "下を、トラックが通る。手すりの数字札は、四歩ごとに並んでいる。", duration: 5 },
        { type: "objective", text: "端まで数えながら渡る" },
      ],
    },
    {
      id: "rule",
      when: { type: "interact", target: "rule", label: "注意書きを読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『全長三十四歩』。数えるのは、渡る人の自由だ。", duration: 5 },
      ],
    },
    {
      id: "p1",
      when: { type: "zone", center: [0, 1.5, 10], radius: 2.5 },
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "十二。……さっき、十二の次は十六だった。いや、あれは十二のはず。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "umb",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "umbrella", visible: true },
        { type: "subtitle", text: "橋の先に、傘をさした人が立っている。雨は降っていない。", duration: 4 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "umb-gone",
      when: { type: "lookAway", target: "umbrella", minAngleDeg: 70 },
      requires: ["umb"],
      actions: [
        { type: "visible", target: "umbrella", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "swap",
      when: { type: "zone", center: [0, 1.5, 18], radius: 2.5 },
      actions: [
        { type: "visible", target: "n-4", visible: false },
        { type: "visible", target: "n-4b", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "十四。……そんな数字は、なかった。四の倍数の列に、割り込んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "light",
      when: { type: "time", at: 120 },
      actions: [
        { type: "lights", group: "b", on: false },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "drone", level: 0.25 },
        { type: "shake", intensity: 0.02, duration: 2 },
        { type: "subtitle", text: "トラックが真下を通る。橋が、揺れた。真ん中の灯りが落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "restore",
      when: { type: "after", trigger: "light", delay: 4 },
      actions: [
        { type: "lights", group: "b", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "umbrella", visible: true },
        { type: "subtitle", text: "傘の人が、さっきより手前に立っている。数字札は、すべて同じ「４」になっている。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "n-6", label: "数字札を見る", maxDistance: 3 },
      requires: ["restore"],
      actions: [
        { type: "subtitle", text: "全部、４。どこまで歩いても、四歩目の札。", duration: 5 },
      ],
    },
    {
      id: "back",
      when: { type: "time", at: 190 },
      actions: [
        { type: "visible", target: "back", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "後ろの端に、もう一人。同じ歩幅で、こちらへ。", duration: 4 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "橋を渡りきる" },
      ],
    },
    {
      id: "back-gone",
      when: { type: "lookAway", target: "back", minAngleDeg: 70 },
      requires: ["back"],
      actions: [
        { type: "visible", target: "back", visible: false },
        { type: "move", target: "umbrella", to: [0, 0, 18], duration: 3 },
      ],
    },
    {
      id: "end-front",
      when: { type: "zone", center: [0, 1.5, 30], radius: 2.5 },
      requires: ["restore"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "umbrella", visible: true },
        { type: "move", target: "umbrella", to: [0, 0, 32.5], duration: 2 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "heartbeat", bpm: 135 },
        { type: "subtitle", text: "階段の入口を、傘の人が塞いでいる。傘をたたむ音。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "umbrella", maxAngleDeg: 25, maxDistance: 16 },
      requiresAny: ["end-front"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "umbrella" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "umbrella" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "歩道橋の段数",
          text: "翌朝、歩道橋は点検中の札とともに立入禁止になっていた。\n数字の札は、一枚残らず「４」に付け替えられていた。",
        },
      ],
    })),
  ],
};
