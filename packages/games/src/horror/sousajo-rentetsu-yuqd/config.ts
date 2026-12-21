import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「操車場の連結作業」の演出データ。
 * interact 連鎖、zone 発火、人影 sousa-sagyo / sousa-sagyo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sousajo-rentetsu-yuqd",
  title: "操車場の連結作業",
  intro: [
    "深夜の操車場。",
    "遠くで、連結器が、鳴る。",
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
        { type: "subtitle", text: "深夜の操車場。連結の確認を、行う。", duration: 5 },
        { type: "objective", text: "連結表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "renketsu", label: "連結表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "renketsu" }, volume: 0.6 },
        { type: "subtitle", text: "連結表の両数が、二十一両。最後の一両は、番号の欄が、空白。", duration: 5 },
        { type: "objective", text: "転轍機レバーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "lever", label: "転轍機レバーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "lever" }, volume: 0.6 },
        { type: "subtitle", text: "レバーが、勝手に、倒れる。線路の先の貨車が、こちらへ、動き出した。", duration: 5 },
        { type: "objective", text: "信号盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shingou", label: "信号盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shingou" }, volume: 0.6 },
        { type: "subtitle", text: "信号盤の赤いランプが、一つずつ、消えていく。", duration: 5 },
        { type: "objective", text: "手旗を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tebata", label: "手旗を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tebata" }, volume: 0.6 },
        { type: "subtitle", text: "手旗が、風もないのに、小さく、振られている。", duration: 5 },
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
        { type: "subtitle", text: "連結器の音が、がしゃん、と、遠くで鳴った。連結の指示は、出していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sousa-sagyo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の線路、ヘルメットの作業員が、ランタンを振っている。顔は、こちらを向いたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sousa-sagyo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sousa-sagyo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sousa-sagyo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貨車の扉が、一斉に、開く。無数のランタンと、作業服の人影が、詰所を、取り囲む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sousa-sagyo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sousa-sagyo2", visible: false },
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
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "詰所の戸が、歪んで、動かない。外の貨車の扉を、内側から、叩く音が、揃った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sousa-sagyo2", visible: true },
        { type: "move", target: "sousa-sagyo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sousa-sagyo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sousa-sagyo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sousa-sagyo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "操車場の連結作業",
          text: "「ひとり、のこっている」\n翌朝、操車場には、番号のない貨車が、一両、残っていた。扉は、内側から、開いていた。",
        },
      ],
    })),
  ],
};
