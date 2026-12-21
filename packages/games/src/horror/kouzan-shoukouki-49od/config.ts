import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉱山の昇降機」の演出データ。
 * interact 連鎖、zone 発火、人影 kofu-k / kofu-k2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouzan-shoukouki-49od",
  title: "鉱山の昇降機",
  intro: [
    "夜の廃鉱山。",
    "縦坑の、風の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の廃鉱山。昇降機を、点検する。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage2", label: "ケージを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "cage2" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの扉が、閉まっている。中から、ごつごつ、と、叩く音。重さで、軋んでいる。", duration: 5 },
        { type: "objective", text: "巻上機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "makiage", label: "巻上機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "makiage" }, volume: 0.6 },
        { type: "subtitle", text: "巻上機が、動き出す。ワイヤーが、ぎりぎり、と、巻かれる。何かが、上がってくる。", duration: 5 },
        { type: "objective", text: "安全灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lamp2", label: "安全灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "lamp2" }, volume: 0.6 },
        { type: "subtitle", text: "安全灯が、一つだけ、点いている。今朝、壊れたはずの、あなたの灯り。", duration: 5 },
        { type: "objective", text: "入坑札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nyukou", label: "入坑札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nyukou" }, volume: 0.6 },
        { type: "subtitle", text: "入坑札の数が、一枚、多い。裏に、あなたの名前が、書かれている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "縦坑の底から、ごとん、と、重い音が、上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kofu-k", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの闇に、煤だらけの坑夫の人影。ヘルメットの灯りが、あなたの顔を、まっすぐ、照らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kofu-k", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kofu-k", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kofu-k2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ケージの扉が、開く。無数の坑夫が、うつろな目で、一斉に、歩み出る。灯りが、全て、あなたを、貫く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kofu-k2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kofu-k2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "kz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ケージが、ごとん、と、止まる。扉が、開き、坑夫たちが、列になって、出口を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kofu-k2", visible: true },
        { type: "move", target: "kofu-k2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kofu-k2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kofu-k2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kofu-k2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉱山の昇降機",
          text: "「いっしょに、おりよう」\n翌朝、入坑札の掛け板から、あなたの札が、消えていた。ケージの底に、あなたの安全灯が、置かれていた。",
        },
      ],
    })),
  ],
};
