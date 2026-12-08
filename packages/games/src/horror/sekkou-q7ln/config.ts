import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石膏デッサン」の演出データ。
 * 教室灯 group room、スポット group spot、イーゼルの看板 easel（interact）、石膏像 bust1〜5、人影 model。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekkou-q7ln",
  title: "石膏デッサン",
  intro: [
    "美術予備校の夜間自習室。石膏像のデッサンの宿題が、まだ終わらない。",
    "講師は、先に帰った。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.006 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.15 },
        { type: "subtitle", text: "美術予備校の夜間自習。石膏像のデッサンを、一枚、仕上げる。", duration: 5 },
        { type: "objective", text: "自分のイーゼルで、デッサンを描く" },
      ],
    },
    {
      id: "draw1",
      when: { type: "interact", target: "easel", label: "描く", maxDistance: 3 },
      unless: ["draw2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "輪郭を取る。……石膏像が、こちらを向いている。さっきは、横を向いていた。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "b3",
      when: { type: "time", at: 55 },
      actions: [
        { type: "visible", target: "bust3", visible: true },
        { type: "subtitle", text: "石膏像が、増えている。台は、五つ。さっきは、二つしか、置かれていなかった。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "b-away",
      when: { type: "lookAway", target: "bust1", minAngleDeg: 70 },
      requires: ["b3"],
      actions: [
        { type: "face", target: "bust1" },
        { type: "face", target: "bust2" },
        { type: "visible", target: "bust4", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "視線を外した隙に、全部の石膏像が、こちらを向いた。", duration: 5 },
      ],
    },
    {
      id: "draw2",
      when: { type: "interact", target: "easel", label: "描く", maxDistance: 3 },
      requires: ["draw1"],
      unless: ["dark"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "影をつける。紙の上の顔が、あなたの顔になっていく。……描いた覚えのない、目が、ある。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "auto-d",
      when: { type: "time", at: 110 },
      unless: ["draw1"],
      actions: [
        { type: "subtitle", text: "画用紙の上に、描いた覚えのない線が、ひとりでに、足されていく。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "visible", target: "bust5", visible: true },
        { type: "face", target: "bust3" },
        { type: "face", target: "bust4" },
        { type: "face", target: "bust5" },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.8 },
        { type: "flicker", duration: 0.6 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "照明が落ち、すべての石膏像が、あなたの方を向いている。台の数が、さらに増えた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "モデルの様子を見る" },
      ],
    },
    {
      id: "spot",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "spot", on: true },
        { type: "visible", target: "model", visible: true },
        { type: "face", target: "model" },
        { type: "sound", sound: "whisper", at: { node: "model" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "奥のスポットが点き、白い石膏のような肌の人が、立っている。……モデルの予約は、なかった。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "model", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["spot"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "model" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "model" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石膏デッサン",
          text: "翌朝、デッサン室の石膏像は、すべて、教室の入口の方を向いていた。\n最後に描かれた一枚の絵は、あなたの顔で、目だけが、塗り残されていた。",
        },
      ],
    })),
  ],
};
