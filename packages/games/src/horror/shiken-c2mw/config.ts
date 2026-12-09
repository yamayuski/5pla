import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「試験終了まで」の演出データ。
 * 教室灯 group hall、黒板 tm0〜tm3（切り替え）、答案の看板 paper（interact）、人影 s1〜s4 / proctor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiken-c2mw",
  title: "試験終了まで",
  intro: [
    "大学の入学試験。受験会場は、広い大教室。",
    "試験開始のチャイムが、鳴った。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.4, 12] },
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
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "試験開始のチャイム。会場にいる受験生は、あなた一人。", duration: 5 },
        { type: "objective", text: "答案を書き続ける" },
      ],
    },
    {
      id: "paper",
      when: { type: "interact", target: "paper", label: "答案を見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "問題用紙は、白紙。裏返すと、解答欄に、あなたの筆跡の、答えが、既に書かれている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "pen",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "static", at: "behind", volume: 0.3 },
        { type: "subtitle", text: "カリカリ、カリカリ。ペンの走る音。……自分の手は、止まっているのに。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "tm0", visible: false },
        { type: "visible", target: "tm1", visible: true },
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "subtitle", text: "残り12分。さっきまで空席だった席に、受験生が、座っている。みな、うつむいたまま。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "カリカリ。背後の席から、ペンの音が、増えた。", duration: 5 },
      ],
    },
    {
      id: "tm2",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "tm1", visible: false },
        { type: "visible", target: "tm2", visible: true },
        { type: "visible", target: "s4", visible: true },
        { type: "lights", group: "hall", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "残り3分。照明が落ち、黒板が、光る。「全員 こちらを見てください」", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 110 },
        { type: "face", target: "s2" },
        { type: "face", target: "s3" },
        { type: "face", target: "s4" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "tm2", delay: 5 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "明かりが戻った。受験生は、全員、あなたの方を向いて、ペンを、置いている。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "tm3",
      when: { type: "time", at: 175 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "tm2", visible: false },
        { type: "visible", target: "tm3", visible: true },
        { type: "sound", sound: "bell", at: "player", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "face", target: "proctor" },
        { type: "subtitle", text: "終了のチャイム。「ペンを置いて。答案を、前へ」……試験監督が、ゆっくり、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
        { type: "move", target: "proctor", to: [0, 0, 8], duration: 18 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "proctor", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["tm3"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "proctor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "proctor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "試験終了まで",
          text: "試験会場の記録に、受験者は、あなた一人と書かれていた。\n回収された答案は、六十二枚。全員の筆跡が、同じだった。",
        },
      ],
    })),
  ],
};
