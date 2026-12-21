import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旧街道の関所跡」の演出データ。
 * interact 連鎖、zone 発火、人影 sekisho-ronin / sekisho-ronin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekisho-ato-kaidou-efwt",
  title: "旧街道の関所跡",
  intro: [
    "夜の関所跡。",
    "古い木の、軋む音。",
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
        { type: "subtitle", text: "夜の関所跡。通行手形を、改める。", duration: 5 },
        { type: "objective", text: "通行手形の箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tegata", label: "通行手形の箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tegata" }, volume: 0.6 },
        { type: "subtitle", text: "手形の名前が、全て、同じ。あなたの名前。日付は、どれも、違う年。", duration: 5 },
        { type: "objective", text: "木戸を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kido", label: "木戸を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kido" }, volume: 0.6 },
        { type: "subtitle", text: "木戸が、ひとりでに、軋む。向こう側から、押している。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin3", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "chochin3" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯が、順番に、消えていく。列の人影が、一人ずつ、近づく。", duration: 5 },
        { type: "objective", text: "番所の帳面を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bansho", label: "番所の帳面を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bansho" }, volume: 0.6 },
        { type: "subtitle", text: "帳面の最後の行。「通れた者、なし」。", duration: 5 },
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
        { type: "subtitle", text: "手形を数える。五十枚。箱を閉じると、六十枚。開けるたびに、増える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sekisho-ronin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "木戸の前、編み笠の旅人の列。皆、手形を、差し出したまま、動かない。顔が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sekisho-ronin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sekisho-ronin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sekisho-ronin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "木戸が、破られる。編み笠の旅人が、無数に、番所へ、押し寄せ、あなたに、手形を、突きつける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sekisho-ronin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sekisho-ronin2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "番所の戸が、閉まる。外の列が、一斉に、手形を、戸に、叩きつけて、通せ、と、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sekisho-ronin2", visible: true },
        { type: "move", target: "sekisho-ronin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sekisho-ronin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sekisho-ronin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sekisho-ronin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旧街道の関所跡",
          text: "「とおして、くれ」\n翌朝、関所跡の木戸には、あなたの名前の手形が、一枚、釘で、打ちつけられていた。",
        },
      ],
    })),
  ],
};
