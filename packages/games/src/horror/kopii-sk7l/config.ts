import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コピー機の排紙」の演出データ。
 * 照明 group copy/office、複合機 copier、紙 sheet-1〜3、人影 staff / shade、扉 copy-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kopii-sk7l",
  title: "コピー機の排紙",
  intro: [
    "残業の夜、フロアの電気を一人で消して回る。",
    "コピー室から、機械の動く音がする。",
  ],
  spawn: { position: [0, 1.6, 19], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "残業の夜。コピー室の複合機が、ウォームアップの音を立てている。", duration: 5 },
        { type: "objective", text: "複合機を確認して退勤する" },
      ],
    },
    {
      id: "c",
      when: { type: "interact", target: "count", label: "表示を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "コピー枚数　０。待機中。……電源を入れた覚えはない。", duration: 5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 0.6 },
        { type: "visible", target: "sheet-1", visible: true },
        { type: "subtitle", text: "ウィーン。紙が、一枚、排出された。黒い、頭の影。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "p1-read",
      when: { type: "interact", target: "tray", label: "排紙トレイを見る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "一枚目：頭の影だけ。……少し、斜めに傾いている。", duration: 4 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "p2",
      when: { type: "time", at: 85 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 0.7 },
        { type: "visible", target: "sheet-1", visible: false },
        { type: "visible", target: "sheet-2", visible: true },
        { type: "subtitle", text: "二枚目。肩まで写っている。さっきより、紙いっぱいに大きい。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "staff",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "staff", visible: true },
        { type: "subtitle", text: "執務室の席に、誰かが座っている。パソコンの光もつけずに。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "staff-gone",
      when: { type: "lookAway", target: "staff", minAngleDeg: 65 },
      requires: ["staff"],
      actions: [
        { type: "visible", target: "staff", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "p3",
      when: { type: "time", at: 160 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 0.9 },
        { type: "visible", target: "sheet-2", visible: false },
        { type: "visible", target: "sheet-3", visible: true },
        { type: "lights", group: "copy", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "三枚目。全身の影が、こちらを向いている。コピー室の電気が消えた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p3-on",
      when: { type: "after", trigger: "p3", delay: 4 },
      actions: [
        { type: "lights", group: "copy", on: true },
        { type: "door", door: "copy-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "copy-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "shade", visible: true },
        { type: "subtitle", text: "扉が閉まり、複合機の裏に、紙と同じ形の影が立っている。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "電源を切る" },
      ],
    },
    {
      id: "off",
      when: { type: "interact", target: "copier", label: "電源を切る", maxDistance: 3 },
      requires: ["p3-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 1.0 },
        { type: "move", target: "shade", to: [-1.4, 0, 2.0], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "電源を切った。……トレイから、もう一枚、紙が、すっと出てきた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "p3-on", delay: 34 },
      unless: ["off", "scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "copier" }, volume: 1.0 },
        { type: "move", target: "shade", to: [-1.4, 0, 2.0], duration: 1.5 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["off", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コピー機の排紙",
          text: "翌朝、複合機の印刷履歴は「0枚」だった。\n排紙トレイには、一枚の紙。あなたの顔のサイズに、真っ黒な、あなたの影が、焼き付けられていた。",
        },
      ],
    })),
  ],
};
