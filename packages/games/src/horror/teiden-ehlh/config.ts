import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ブレーカー」の演出データ。
 * 灯り group kitchen / living / washitsu、ブレーカーの看板 brk1〜3（interact）、人影 sitter-l / sitter-w / stand-h。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "teiden-ehlh",
  title: "ブレーカー",
  intro: [
    "雷が鳴った直後、家じゅうの電気が消えた。",
    "懐中電灯を手に、廊下の突き当たりの分電盤へ向かう。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.02, 0.02, 0.03], density: 0.02 },
  ambient: { intensity: 0.04, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "遠くで雷。懐中電灯だけが頼りだ。", duration: 5 },
        { type: "objective", text: "廊下の突き当たりの分電盤で、ブレーカーを上げる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "brk1", label: "ブレーカーを上げる（台所）", maxDistance: 3 },
      actions: [
        { type: "lights", group: "kitchen", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "廊下の電気が戻った。……台所の方で、椅子を引く音。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "brk2", label: "ブレーカーを上げる（居間）", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "lights", group: "living", on: true },
        { type: "visible", target: "sitter-l", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "居間に灯りが戻る。ソファの向こうに、さっきまでいなかった人の後頭部。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "brk3", label: "ブレーカーを上げる（和室）", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "lights", group: "washitsu", on: true },
        { type: "visible", target: "sitter-w", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "和室の灯りも点いた。ちゃぶ台に、背中が見える。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 70 },
      unless: ["b1"],
      actions: [
        { type: "subtitle", text: "廊下の奥の分電盤が、赤く小さな光を点滅させている。", duration: 5 },
        { type: "heartbeat", bpm: 66 },
      ],
    },
    {
      id: "auto2",
      when: { type: "time", at: 125 },
      unless: ["b1"],
      actions: [
        { type: "lights", group: "kitchen", on: true },
        { type: "subtitle", text: "誰も触れていないのに、台所の灯りが点いた。", duration: 5 },
      ],
    },
    {
      id: "cut",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "kitchen", on: false },
        { type: "lights", group: "living", on: false },
        { type: "lights", group: "washitsu", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "すべての灯りが、一斉に落ちた。分電盤のスイッチが、全部下がっている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "heartbeat", bpm: 112 },
        { type: "flashlight", state: "on" },
        { type: "objective", text: "分電盤をもう一度上げる" },
      ],
    },
    {
      id: "dark-walk",
      when: { type: "after", trigger: "cut", delay: 9 },
      actions: [
        { type: "sound", sound: "step", at: "behind", volume: 0.7 },
        { type: "visible", target: "sitter-l", visible: false },
        { type: "visible", target: "sitter-w", visible: false },
        { type: "visible", target: "stand-h", visible: true },
        { type: "subtitle", text: "廊下の入口の暗がりに、人が立っている。居間と和室の二人が、いない。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
      ],
    },
    {
      id: "reset",
      when: { type: "interact", target: "brk1", label: "ブレーカーを上げる", maxDistance: 3 },
      requires: ["cut"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "kitchen", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "明かりが点く。立っていた人が、ずっと近い。", duration: 5 },
        { type: "heartbeat", bpm: 145 },
        { type: "face", target: "stand-h" },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "reset-auto",
      when: { type: "after", trigger: "dark-walk", delay: 22 },
      unless: ["reset", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "kitchen", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "face", target: "stand-h" },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "灯りが点いた。立っていた人が、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stand-h", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["reset", "reset-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand-h" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand-h" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ブレーカー",
          text: "電力会社の記録では、その夜、この家は一度も停電していなかった。\n分電盤のスイッチは、四つあった。",
        },
      ],
    })),
  ],
};
