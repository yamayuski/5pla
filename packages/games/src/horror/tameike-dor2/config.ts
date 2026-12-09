import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ため池の水門」の演出データ。
 * 照明 group dike/hut、水位計 gauge、ハンドル handle、人影 w1〜w3 / shore。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tameike-dor2",
  title: "ため池の水門",
  intro: [
    "大雨の前夜。ため池の水門を開ける当番だ。",
    "堤の先の操作小屋まで、細い堤防を渡る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.025 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "大雨の予報。水門を開けて、ため池の水位を下げる。", duration: 5 },
        { type: "objective", text: "堤を渡って、水門のハンドルを回す" },
      ],
    },
    {
      id: "g",
      when: { type: "interact", target: "gauge", label: "水位計を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "水位 2.4m。……針が、少しずつ上がっている。", duration: 4 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 45 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "sound", sound: "drip", at: { node: "w1" }, volume: 0.5 },
        { type: "subtitle", text: "水面に、頭が一つ浮かんでいる。流木に見えなくもない。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "handle", label: "ハンドルを回す", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "handle" }, volume: 0.6 },
        { type: "visible", target: "w2", visible: true },
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "ギ、ギ、ギ……。水位計が、逆に上がった。水面の人影が、二つ。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "h2-auto",
      when: { type: "time", at: 120 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
        { type: "visible", target: "w3", visible: true },
        { type: "subtitle", text: "岸から、濡れた足音。堤の上に、三つ目の人影。", duration: 4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "shore",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shore", visible: true },
        { type: "lights", group: "dike", on: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.05, duration: 4 },
        { type: "subtitle", text: "堤の入口に、人が立っている。戻る道が、塞がれた。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "handle", label: "もう一度回す", maxDistance: 3 },
      requires: ["shore", "h1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "handle" }, volume: 0.8 },
        { type: "move", target: "shore", to: [0, 0, 18], duration: 5 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "heartbeat", bpm: 125 },
        { type: "subtitle", text: "水位計 3.0m。堤の上の人影が、一歩ずつ、近づいてくる。", duration: 5 },
        { type: "objective", text: "水門を回しきる" },
      ],
    },
    {
      id: "h3",
      when: { type: "interact", target: "handle", label: "力いっぱい回す", maxDistance: 3 },
      requires: ["h2"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "slam", at: { node: "handle" }, volume: 0.9 },
        { type: "move", target: "shore", to: [0, 0, 21.5], duration: 1.2 },
        { type: "visible", target: "w1", visible: true },
        { type: "visible", target: "w2", visible: true },
        { type: "visible", target: "w3", visible: true },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ハンドルが、手の中で、誰かに押し返された。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 250 },
      unless: ["h3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "shore", to: [0, 0, 21.5], duration: 2 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shore", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["h3", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shore" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shore" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ため池の水門",
          text: "翌朝、ため池は何事もなく空になっていた。\n水底の泥には、岸へ向かって一人分ずつ、這い上がった跡が、びっしり残っていた。",
        },
      ],
    })),
  ],
};
