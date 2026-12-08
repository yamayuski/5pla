import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「片側交互通行」の演出データ。
 * 信号灯 group red / green、工事灯 group work、誘導員 guard / g2 / g3 / g4（g2〜g4は後から出現）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-s1e9",
  title: "片側交互通行",
  intro: [
    "夜勤帰りの道。工事で片側交互通行になっている。",
    "赤は止まれ、青は進め。それだけの規則のはずだった。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 30] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.012 },
  ambient: { intensity: 0.06, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "工事区間の歩行者通路。誘導員の赤い灯りが、遠くで揺れている。", duration: 5 },
        { type: "objective", text: "青になったら進む。赤の間は止まる" },
        { type: "lights", group: "red", on: true },
      ],
    },
    {
      id: "move1-red",
      when: { type: "look", target: "guard", maxAngleDeg: 20, maxDistance: 40 },
      requires: [],
      actions: [
        { type: "heartbeat", bpm: 70 },
        { type: "subtitle", text: "誘導員が、赤い棒をゆっくり左右に振っている。", duration: 5 },
      ],
    },
    {
      id: "green1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "lights", group: "red", on: false },
        { type: "lights", group: "green", on: true },
        { type: "visible", target: "g2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "青になった。誘導員の隣に、もう一人立っている。……いつ来た？", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "red2",
      when: { type: "time", at: 80 },
      actions: [
        { type: "lights", group: "green", on: false },
        { type: "lights", group: "red", on: true },
        { type: "visible", target: "g3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "赤。止まれ。……立っている警備員が、さっきより増えた。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "cheat",
      when: { type: "zone", center: [0, 1.5, 22], radius: 3 },
      requires: ["red2"],
      unless: ["green3"],
      actions: [
        { type: "lights", group: "work", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "赤なのに動いた。誘導員の全員が、同時にこちらを向いた。", duration: 5 },
        { type: "face", target: "guard" },
        { type: "face", target: "g2" },
        { type: "face", target: "g3" },
        { type: "heartbeat", bpm: 120 },
      ],
    },
    {
      id: "green3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "red", on: false },
        { type: "lights", group: "green", on: true },
        { type: "visible", target: "g4", visible: true },
        { type: "face", target: "g2" },
        { type: "subtitle", text: "青。全員が、こちらを向いたまま、一斉に手を振っている。「おいで、おいで」", duration: 5 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "block",
      when: { type: "time", at: 185 },
      actions: [
        { type: "lights", group: "green", on: false },
        { type: "lights", group: "red", on: true },
        { type: "lights", group: "work", on: false },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "背後の道が、フェンスで塞がれた。工事灯が、すべて消える。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "赤い灯りの下を、通り抜ける" },
      ],
    },
    {
      id: "guard-walk",
      when: { type: "after", trigger: "block", delay: 8 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "guard", to: [0, 0, 6], duration: 40 },
        { type: "face", target: "guard" },
        { type: "sound", sound: "step", at: { node: "guard" }, volume: 0.8 },
        { type: "subtitle", text: "誘導員が、赤い棒を持ったまま、真っすぐこちらへ歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guard", maxAngleDeg: 22, maxDistance: 40 },
      requiresAny: ["guard-walk"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "片側交互通行",
          text: "翌朝、現場に誘導員の配置記録はなかった。\n工事は先月終わっていて、赤い棒だけが、仮設フェンスに立てかけてあった。",
        },
      ],
    })),
  ],
};
