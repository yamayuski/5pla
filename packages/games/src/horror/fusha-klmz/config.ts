import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「風力発電所」の演出データ。
 * ナセル内灯 group nac、ハブ室灯 group hub、ブレーキレバー看板 brk1〜3（interact）、扉 hub-door、人影 worker / hub-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fusha-klmz",
  title: "風力発電所",
  intro: [
    "山の尾根に並ぶ風力発電機。保守員として、夜間のブレーキ点検に塔へ上った。",
    "風は止んでいる。それなのに、軸は回っている。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 10] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.45 },
        { type: "subtitle", text: "風はないはずなのに、軸が回っている。ブレーキを三つ、かけなければ。", duration: 5 },
        { type: "objective", text: "ブレーキを①②③の順にかける（壁のレバー）" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "brk1", label: "ブレーキをかける", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "drone", level: 0.12 },
        { type: "subtitle", text: "一つ目。回転音が、少しだけ遅くなった。……その分、足音が聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "brk2", label: "ブレーキをかける", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "drone", level: 0.08 },
        { type: "visible", target: "worker", visible: true },
        { type: "subtitle", text: "二つ目。回転音がほとんど止まる。奥の通路に、作業服の背中。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "brk3", label: "ブレーキをかける", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "drone", level: 0.02 },
        { type: "lights", group: "nac", on: false },
        { type: "visible", target: "worker", visible: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "三つ目。完全な静寂。蛍光灯が落ち、足音だけが、近づいてくる。", duration: 5 },
        { type: "heartbeat", bpm: 118 },
        { type: "flashlight", state: "on" },
        { type: "objective", text: "ハブ室の扉を開けて、手動で固定する" },
      ],
    },
    {
      id: "auto-b",
      when: { type: "time", at: 75 },
      unless: ["b1"],
      actions: [
        { type: "subtitle", text: "遠くで、金属が軋む音。ブレーキの警告灯が、勝手に点いている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "worker-1",
      when: { type: "time", at: 120 },
      unless: ["b2"],
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "step", at: { node: "worker" }, volume: 0.4 },
        { type: "subtitle", text: "通路の先に、誰か立っている。さっきまで、その位置には何もなかった。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "worker-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 65 },
      requires: ["worker-1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      unless: ["b3"],
      actions: [
        { type: "lights", group: "nac", on: false },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "警告灯が赤く点滅し、塔全体が揺れた。", duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 115 },
        { type: "objective", text: "ハブ室へ急ぐ" },
      ],
    },
    {
      id: "hub-open",
      when: { type: "interact", target: "brk3", label: "ハブ室の扉を開ける", maxDistance: 6 },
      requiresAny: ["b3", "dark"],
      unless: SCARES,
      actions: [
        { type: "door", door: "hub-door", state: "unlock" },
        { type: "door", door: "hub-door", state: "open" },
        { type: "lights", group: "hub", on: true },
        { type: "visible", target: "hub-fig", visible: true },
        { type: "sound", sound: "creak", at: { node: "hub-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉の向こうは、赤く光る小部屋。人が、羽根の根元にぶら下がっている。", duration: 5 },
      ],
    },
    {
      id: "hub-auto",
      when: { type: "time", at: 210 },
      unless: ["hub-open", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "hub-door", state: "unlock" },
        { type: "door", door: "hub-door", state: "open" },
        { type: "lights", group: "hub", on: true },
        { type: "visible", target: "hub-fig", visible: true },
        { type: "sound", sound: "creak", at: { node: "hub-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ハブ室の扉が、ひとりでに開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hub-fig", maxAngleDeg: 24, maxDistance: 18 },
      requiresAny: ["hub-open", "hub-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hub-fig" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hub-fig" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "風力発電所",
          text: "翌朝、点検員が回収した風車は、停止したまま二日間も発電を続けていたと記録された。\n点検口の梯子は、内側から外されていた。",
        },
      ],
    })),
  ],
};
