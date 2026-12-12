import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「謄写版の印刷室」の演出データ。
 * interact 連鎖、zone 発火、人影 tousha-hito / tousha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tousha-fukan-m3ic",
  title: "謄写版の印刷室",
  intro: [
    "夜の地下室。",
    "紙の、擦れる音。",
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
        { type: "subtitle", text: "夜の地下印刷室。原紙を、刷る。", duration: 5 },
        { type: "objective", text: "謄写版を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tousha", label: "謄写版を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tousha" }, volume: 0.6 },
        { type: "subtitle", text: "刷り上がりの紙に、文面が、ない。黒く、塗り潰された、顔だけ。", duration: 5 },
        { type: "objective", text: "原紙を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "genshi", label: "原紙を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "genshi" }, volume: 0.6 },
        { type: "subtitle", text: "原紙の文字が、少しずつ、書き換わる。「あなたの住所」。", duration: 5 },
        { type: "objective", text: "インク缶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "inku", label: "インク缶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "inku" }, volume: 0.6 },
        { type: "subtitle", text: "インク缶の黒が、渦を巻く。底に、目が、あった気がした。", duration: 5 },
        { type: "objective", text: "乾燥棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kansou", label: "乾燥棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kansou" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥棚の紙が、全て、同じ顔を、向けている。", duration: 5 },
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
        { type: "subtitle", text: "ローラーを回す。刷れた紙に、見覚えのない、小さな、手の影。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tousha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥棚の紙の間に、黒く滲んだ人影が、挟まっている。刷るたび、紙の中で、目が、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tousha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tousha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tousha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "乾燥棚の紙が、一斉に、はためく。全ての紙面から、黒インクの腕が、湧き出し、顔を、覆う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tousha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tousha-hito2", visible: false },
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
        { type: "lights", group: "tf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "地下室の戸が、閉まる。乾燥棚の紙が、風もなく、一斉に、ざわめく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tousha-hito2", visible: true },
        { type: "move", target: "tousha-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tousha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tousha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tousha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "謄写版の印刷室",
          text: "「ぜんこに、くばって」\n翌朝、役場の全戸配布の文書が、一枚、真っ黒に、刷られていた。端に、手形が、一つ。",
        },
      ],
    })),
  ],
};
