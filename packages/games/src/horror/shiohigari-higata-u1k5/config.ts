import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「潮干狩りの取り残し」の演出データ。
 * interact 連鎖、zone 発火、人影 higata-hito / higata-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiohigari-higata-u1k5",
  title: "潮干狩りの取り残し",
  intro: [
    "夜の干潟。",
    "潮が、じわじわと、満ちる。",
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
        { type: "subtitle", text: "夜の干潟。忘れ物を、取りに戻る。", duration: 5 },
        { type: "objective", text: "熊手を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kumade", label: "熊手を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kumade" }, volume: 0.6 },
        { type: "subtitle", text: "潮見表の満潮時刻に、赤い丸。その下に、小さな文字。「迎えにくる」。", duration: 5 },
        { type: "objective", text: "バケツを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "baketsu", label: "バケツを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "baketsu" }, volume: 0.6 },
        { type: "subtitle", text: "バケツの砂の中から、小さな、指が、一本ずつ、出てくる。", duration: 5 },
        { type: "objective", text: "潮見表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shiomi", label: "潮見表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shiomi" }, volume: 0.6 },
        { type: "subtitle", text: "熊手の爪に、髪の毛が、絡んでいる。濡れて、長い。", duration: 5 },
        { type: "objective", text: "浮き桟橋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sanbashi", label: "浮き桟橋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sanbashi" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の潮が、予定より、早く、満ちる。足元の砂が、泡立つ。", duration: 5 },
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
        { type: "subtitle", text: "バケツの中の砂が、ざらり、と、動く。貝の舌のような、何かが、のぞいた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "higata-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の干潟、遠くの水際に、腰まで浸かって、貝を掘る人影。掘り返す動きが、速い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "higata-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "higata-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "higata-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "干潟の砂が、一斉に、盛り上がる。砂の中から、無数の濡れた腕と顔が、這い出し、小屋へ、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "higata-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "higata-hito2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、潮で、押し開けられない。足元から、冷たい水が、這い上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "higata-hito2", visible: true },
        { type: "move", target: "higata-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "higata-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "higata-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "higata-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "潮干狩りの取り残し",
          text: "「ほりだして」\n翌朝、干潟には、バケツと熊手だけが、残されていた。砂の下には、小さな、手形が、無数に、並んでいた。",
        },
      ],
    })),
  ],
};
