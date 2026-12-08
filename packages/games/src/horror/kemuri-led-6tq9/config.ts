import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「赤い点滅は七つ」の演出データ。
 * 感知器 det-1〜4 の look、掲示 count の差し替え、押入れ oshiire、人影 shade、布団 futon の move。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kemuri-led-6tq9",
  title: "赤い点滅は七つ",
  intro: [
    "木造アパートの寝室。電気を消しても、天井で赤い点が光る。",
    "感知器の数を数えよう。",
  ],
  spawn: { position: [0, 1.4, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "眠れない。天井の煙感知器が、一定の間隔で赤く光っている。", duration: 5 },
        { type: "objective", text: "感知器の数を数える" },
      ],
    },
    {
      id: "c1",
      when: { type: "look", target: "det-3", maxAngleDeg: 35, maxDistance: 9 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "四つ。天井には四つ。……いま、五つ目が点いた。", duration: 5 },
        { type: "visible", target: "count", visible: false },
        { type: "visible", target: "count5", visible: true },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c2",
      when: { type: "time", at: 90 },
      actions: [
        { type: "sound", sound: "static", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "点滅が、足音のようなリズムに変わった。七つ。部屋にないはずの七つ。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "futon",
      when: { type: "time", at: 130 },
      actions: [
        { type: "move", target: "futon", to: [-1.6, 0.1, 6.0], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団の端が、誰かに引っ張られたように動いた。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 175 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "rm", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "暗闇の中、赤い光だけが七つ。三つ目が、ゆっくり瞬きをした。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "det",
      when: { type: "after", trigger: "lock", delay: 5 },
      actions: [
        { type: "lights", group: "rm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "押入れが、内側から少しずつ開いている。", duration: 5 },
      ],
    },
    {
      id: "shade",
      when: { type: "after", trigger: "lock", delay: 14 },
      actions: [
        { type: "visible", target: "shade", visible: true },
        { type: "move", target: "shade", to: [0.6, 0, 6.4], duration: 4 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shade" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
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
          title: "赤い点滅は七つ",
          text: "「また、数えてくれたね」\n翌朝、管理人は寝室の感知器が七つに増えているのを見つけた。\n業者は、四つしか設置していない。",
        },
      ],
    })),
  ],
};
