import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ごみピット」の演出データ。
 * 操作室灯 group cab、ピット灯 group pit、クレーンの看板 crane（interact）、人影 pit1〜4 / outside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomishori-z1nt",
  title: "ごみピット",
  intro: [
    "夜間のごみ処理場。クレーン操作室で、ごみピットを均す当番。",
    "ガラスの向こうは、巨大な暗闇。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.04, 0.03], density: 0.012 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.35 },
        { type: "subtitle", text: "夜間のごみ処理場。クレーン操作室から、ピットのごみを均す当番。", duration: 5 },
        { type: "objective", text: "クレーンを操作して、ごみを均す" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "crane", label: "クレーンで掴む", maxDistance: 3 },
      unless: ["g2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "visible", target: "pit1", visible: true },
        { type: "subtitle", text: "巨大な爪が、ごみを掴んだ。……山の中に、袖の見えた、腕が、一本。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 45 },
      unless: ["g1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "visible", target: "pit1", visible: true },
        { type: "subtitle", text: "誰も操作していないのに、クレーンが、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "pit1-gone",
      when: { type: "lookAway", target: "pit1", minAngleDeg: 65 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "pit1", visible: false },
        { type: "visible", target: "pit2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "ごみの山の中の人の形が、別の場所に、移っている。", duration: 5 },
      ],
    },
    {
      id: "g2",
      when: { type: "interact", target: "crane", label: "クレーンで掴む", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "visible", target: "pit3", visible: true },
        { type: "visible", target: "pit4", visible: true },
        { type: "subtitle", text: "二度目。一人ぶん、二人ぶん。掴むたびに、人の形が、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "weight",
      when: { type: "look", target: "weight", maxAngleDeg: 35, maxDistance: 8 },
      requires: ["g1"],
      actions: [
        { type: "subtitle", text: "ピット残量：あなた、62キロ。……これは、あなたの体重だ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "cab", on: false },
        { type: "lights", group: "pit", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "face", target: "pit1" },
        { type: "face", target: "pit2" },
        { type: "face", target: "pit3" },
        { type: "face", target: "pit4" },
        { type: "subtitle", text: "操作室の灯りが消え、ピットだけが橙色に、照らされる。ごみの山の人影が、全員、こちらを向いた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "窓の外を見る" },
      ],
    },
    {
      id: "outside",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "outside", visible: true },
        { type: "face", target: "outside" },
        { type: "sound", sound: "knock", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "コン、コン。窓の外の足場に、ごみの山から這い上がった人が、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "outside", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["outside"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ごみピット",
          text: "翌朝、ピットの清掃記録に、人体の一部が、六十二キログラム分、記録されていた。\nクレーンの操作ログは、昨夜、あなたのIDだった。",
        },
      ],
    })),
  ],
};
