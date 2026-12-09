import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「氷の穴」の演出データ。
 * 照明 group tent/shore、穴 hole-1〜3、人影 f1〜f3 / under。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "wakasagi-299o",
  title: "氷の穴",
  intro: [
    "夜明けまで、凍った湖の上のテントで竿を出す。",
    "氷の厚さは、十五センチあるらしい。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 5] },
  fog: { color: [0.05, 0.07, 0.09], density: 0.014 },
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
        { type: "subtitle", text: "凍った湖の上のテント。氷の下は、暗い水だ。", duration: 5 },
        { type: "objective", text: "釣り糸を垂らして、アタリを待つ" },
      ],
    },
    {
      id: "rod",
      when: { type: "interact", target: "rod", label: "竿を上げる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "hole-1" }, volume: 0.5 },
        { type: "subtitle", text: "糸の先に、細い、長い髪の毛が、一本。……魚ではない。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "crack",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "shake", intensity: 0.02, duration: 1.5 },
        { type: "subtitle", text: "ピシッ。氷が、遠くで鳴った。割れる音ではない。足音のようだ。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "f1", visible: true },
        { type: "subtitle", text: "氷の上、少し離れた場所に、釣り人が立っている。竿も、穴もなしで。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "f1", minAngleDeg: 65 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "f1", visible: false },
        { type: "move", target: "f2", to: [2, 0, 14], duration: 0.1 },
        { type: "visible", target: "f2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "hole",
      when: { type: "interact", target: "hole-2", label: "穴を覗く", maxDistance: 3 },
      requires: ["rod"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hole-2" }, volume: 0.6 },
        { type: "subtitle", text: "穴の底に、白い顔が、ぴったり張りついてこちらを見ていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "tent", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.05, duration: 4 },
        { type: "subtitle", text: "ランタンが消えた。氷の下から、爪で、内側を、掻く音。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "tent", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "f2", visible: true },
        { type: "visible", target: "f3", visible: true },
        { type: "subtitle", text: "岸の灯りが、遠い。氷の上の人影が、三つ、こちらを囲んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 124 },
        { type: "objective", text: "テントから出る" },
      ],
    },
    {
      id: "out",
      when: { type: "interact", target: "rule", label: "テントから出る", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "under", visible: true },
        { type: "sound", sound: "rumble", at: { node: "hole-1" }, volume: 1.0 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "足元の穴から、冷たい手が、足首を掴んだ。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["out", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "under", visible: true },
        { type: "sound", sound: "rumble", at: { node: "hole-1" }, volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "under", maxAngleDeg: 25, maxDistance: 10 },
      requiresAny: ["out", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "under" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "under" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "氷の穴",
          text: "夜明け、救助の漁協員は言った。「この湖は、二週間前から、氷が薄くて入れません」\n氷の穴の周りには、釣り人の数だけ、内側から押し上げた手の跡が、残っていた。",
        },
      ],
    })),
  ],
};
