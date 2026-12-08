import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビニールテープ」の演出データ。
 * 灯り group path、出口の灯り group end、テープの看板 tape1〜5（interact）、人影 f1〜f3 / hanger。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jukai-d6zr",
  title: "ビニールテープ",
  intro: [
    "樹海の遊歩道で、道を外れてしまった。",
    "幹に、ビニールテープが巻かれている。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 14] },
  fog: { color: [0.02, 0.04, 0.03], density: 0.028 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.15 },
        { type: "subtitle", text: "樹海の遊歩道で、道を外れた。幹に、ビニールテープが、巻かれている。", duration: 5 },
        { type: "objective", text: "テープを辿って、遊歩道へ戻る" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tape1", label: "テープを見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "黄色のテープ。……結び目が、まだ、新しい。誰かが、さっき、巻いたばかり。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tape2", label: "テープを見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "赤いテープ。根元に、片方の靴。……靴の色が、さっき着ていた、自分の服と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
        { type: "visible", target: "f1", visible: true },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "f1", minAngleDeg: 65 },
      requires: ["t2"],
      actions: [
        { type: "visible", target: "f1", visible: false },
        { type: "visible", target: "f2", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "木陰の人影が、一本ぶん、近づいた。", duration: 5 },
      ],
    },
    {
      id: "auto-t",
      when: { type: "time", at: 75 },
      unless: ["t2"],
      actions: [
        { type: "visible", target: "f1", visible: true },
        { type: "subtitle", text: "木陰に、誰かが立っている。テープの色の、服を着て。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tape3", label: "テープを見る", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "lights", group: "path", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "青いテープ。巻き方が、少しずつ、乱れて、急いで巻いた手つきに、変わっていく。灯りが、落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 130 },
      unless: ["t3"],
      actions: [
        { type: "lights", group: "path", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "遊歩道の灯りが、一本ずつ、消えていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "t4",
      when: { type: "interact", target: "tape4", label: "テープを見る", maxDistance: 3 },
      requiresAny: ["t3", "auto-dark"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "visible", target: "f3", visible: true },
        { type: "subtitle", text: "白いテープ。……自分の名前が、油性ペンで、書かれている。筆跡は、あなたのもの。", duration: 5 },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "出口の道標へ" },
      ],
    },
    {
      id: "exit",
      when: { type: "time", at: 185 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "hanger", visible: true },
        { type: "face", target: "hanger" },
        { type: "sound", sound: "creak", at: "player", volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "道標の灯りが点いた。木の枝から、人が、下がっている。ゆっくり、こちらを向く。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanger", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["exit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビニールテープ",
          text: "翌朝の捜索隊は、最後のテープの結び目から、白骨化した遺体を発見した。\n身元は、半年前から行方不明の、あなたの、名前だった。",
        },
      ],
    })),
  ],
};
