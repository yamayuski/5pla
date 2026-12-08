import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「シャッター街」の演出データ。
 * アーケード灯 group arc、出口の赤灯 group exitlamp、張り紙 poster1〜3、出口の扉 gate、人影 s1 / s2 / keeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuttergai-v2mn",
  title: "シャッター街",
  intro: [
    "終電を降りた後の帰り道。商店街のアーケードを、抜けて帰る。",
    "どの店も、シャッターが閉まっている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 20] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.3 },
        { type: "subtitle", text: "終電後の商店街。シャッターの閉まったアーケードを、抜けて帰る。", duration: 5 },
        { type: "objective", text: "アーケードの出口まで歩く" },
      ],
    },
    {
      id: "p1",
      when: { type: "look", target: "poster1", maxAngleDeg: 30, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "尋ね人の張り紙。顔写真の部分が、白く、抜け落ちている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "rattle1",
      when: { type: "zone", center: [0, 1.5, 10], radius: 3.0 },
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "ガタン。……歩いてきた方の、シャッターが一枚、内側から叩かれた。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "s1-on",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "店先に、人が立っている。シャッターは、閉まっているのに。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1-on"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.9 },
        { type: "subtitle", text: "背後のシャッターが、半分、開いている。", duration: 5 },
      ],
    },
    {
      id: "rattle2",
      when: { type: "zone", center: [0, 1.5, 26], radius: 3.0 },
      requires: ["rattle1"],
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.9 },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "ガタン、ガタン。通り過ぎた順番に、一枚ずつ、叩かれている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "poster3",
      when: { type: "look", target: "poster3", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["rattle2"],
      actions: [
        { type: "subtitle", text: "張り紙：この先、行き止まり。戻れません。……出口は、見えているのに。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "arc", on: false },
        { type: "lights", group: "exitlamp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "subtitle", text: "アーケードの灯りが、手前から順に、消えていく。シャッターが、一斉に、鳴った。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "出口へ走る" },
      ],
    },
    {
      id: "keeper",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "keeper", visible: true },
        { type: "face", target: "keeper" },
        { type: "door", door: "gate", state: "unlock" },
        { type: "door", door: "gate", state: "open" },
        { type: "sound", sound: "creak", at: { node: "gate" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "出口の扉が開いた。外の街灯を背に、シャッターを閉める係の人が、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 22, maxDistance: 24 },
      requiresAny: ["keeper"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "シャッター街",
          text: "翌朝、商店街の組合は言った。昨夜は、全店舗、シャッターを、半分だけ、閉めていた、と。\n防犯カメラには、あなたの背後だけが、毎晩、シャッターが一枚ずつ上がる映像が、映っていた。",
        },
      ],
    })),
  ],
};
