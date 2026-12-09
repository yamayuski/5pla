import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「入院ケージ」の演出データ。
 * 入院室灯 group ward、ケージ灯 group cage、ケージ cage1〜4（interact）、人影 owner / vet。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsu-byoin-ywx3",
  title: "入院ケージ",
  intro: [
    "夜間の動物病院。",
    "入院動物の様子を見て回る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 10] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.014 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.25 },
        { type: "subtitle", text: "夜間の動物病院。当直は、あなた一人。入院している動物たちの様子を見て回る。", duration: 5 },
        { type: "objective", text: "ケージを順に見る" },
      ],
    },
    {
      id: "ch",
      when: { type: "look", target: "chart", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "本日の入院は四頭。……ケージの鳴き声は、聞こえない。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "cage1", label: "様子を見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "一つ目。眠っている。……ケージの奥の毛布が、人の形に、盛り上がっている。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "k2",
      when: { type: "interact", target: "cage2", label: "様子を見る", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "二つ目。空だった。名札には、あなたの名前が、書かれている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "owner",
      when: { type: "zone", center: [0, 1.6, 6], radius: 3 },
      actions: [
        { type: "visible", target: "owner", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "診察台の横に、飼い主らしい人が、立っている。こちらは見ていない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "o-gone",
      when: { type: "lookAway", target: "owner", minAngleDeg: 75 },
      requires: ["owner"],
      actions: [
        { type: "visible", target: "owner", visible: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "振り向くと、誰も、いない。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["k1"],
      actions: [
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "ケージの金網を、爪で、引っかく音。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "ward", on: false },
        { type: "lights", group: "cage", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "vet", visible: true },
        { type: "face", target: "vet" },
        { type: "subtitle", text: "灯りが落ち、ケージの前だけが緑色に光った。白衣の人が、ケージの前に立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "ドアへ向かう" },
      ],
    },
    {
      id: "all",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "vet" },
        { type: "sound", sound: "rattle", at: "player", volume: 1.0 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "すべてのケージが、一斉に、激しく、揺れだした。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "vet", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vet" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vet" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "入院ケージ",
          text: "翌朝、院長は言った。「今夜の入院は、ゼロ頭ですよ」。\n入院台帳の四行目に、あなたの名前と、飼い主欄の「不在」の印があった。",
        },
      ],
    })),
  ],
};
