import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「火の用心」の演出データ。
 * 辻の灯り group lane、木戸の灯り group gate、拍子木の看板 hyoshigi と札 fire1〜4（interact）、人影 far1〜3 / caller。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinoyojin-p9se",
  title: "火の用心",
  intro: [
    "年末の夜回り。拍子木を打って、火の用心を呼びかける当番になった。",
    "古い町並みは、静まり返っている。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.5 },
        { type: "subtitle", text: "年末の夜回り。拍子木を打って、「火の用心」と、町を一回りする。", duration: 5 },
        { type: "objective", text: "拍子木を打ちながら、辻ごとの札を確かめる" },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hyoshigi", label: "拍子木を打つ", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.7 },
        { type: "subtitle", text: "カン、カン。……遠くで、カン、カン、と返ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "fire1", label: "札を確かめる", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.6 },
        { type: "subtitle", text: "拍子木を打つ。返事が、さっきより、近い。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
        { type: "sound", sound: "knock", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "far1-on",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "far1", visible: true },
        { type: "subtitle", text: "辻の奥に、人が立っている。提灯も、持たずに。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "far1-gone",
      when: { type: "lookAway", target: "far1", minAngleDeg: 65 },
      requires: ["far1-on"],
      actions: [
        { type: "visible", target: "far1", visible: false },
        { type: "visible", target: "far2", visible: true },
        { type: "sound", sound: "knock", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "カン、カン。背後から。すぐ近くで。", duration: 5 },
      ],
    },
    {
      id: "f2",
      when: { type: "interact", target: "fire2", label: "札を確かめる", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.6 },
        { type: "sound", sound: "knock", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "カン、カン。……返事の拍子が、ぴたりと、重なっている。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "f3",
      when: { type: "interact", target: "fire3", label: "札を確かめる", maxDistance: 3 },
      requires: ["f2"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.6 },
        { type: "lights", group: "lane", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "far3", visible: true },
        { type: "subtitle", text: "拍子木を打った瞬間、辻の灯りが、すべて落ちた。返事は、もう、一つではない。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 130 },
      unless: ["f3"],
      actions: [
        { type: "lights", group: "lane", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、順に、落ちていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 100 },
        { type: "sound", sound: "knock", at: "behind", volume: 0.8 },
      ],
    },
    {
      id: "gate",
      when: { type: "time", at: 180 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "gate", on: true },
        { type: "visible", target: "caller", visible: true },
        { type: "face", target: "caller" },
        { type: "sound", sound: "knock", at: { node: "caller" }, volume: 0.9 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "木戸の前に、灯りが点いた。拍子木を持った人が、こちらを向いて、立っている。カン、カン。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "caller", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["gate"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caller" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caller" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "火の用心",
          text: "翌朝、町内の火の用心の当番表には、あなたの名前がなかった。\n拍子木は、三年前から、倉庫に、しまわれたままだった。",
        },
      ],
    })),
  ],
};
