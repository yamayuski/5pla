import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牧場の見張り櫓」の演出データ。
 * interact 連鎖、zone 発火、人影 bokuya / bokuya2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sougen-kanshi-yagura-ak0i",
  title: "牧場の見張り櫓",
  intro: [
    "夜の牧場の見張り櫓。",
    "遠くで、牛の低い鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜の牧場。見張り櫓から、牛舎を見る。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sougan", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡で見る牛舎。牛が、全て、立ったまま、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "牛舎の図面を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zumen", label: "牛舎の図面を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zumen" }, volume: 0.6 },
        { type: "subtitle", text: "図面の牛舎に、数が書いてある。三十。余白に、「三十一頭目は、あなた」。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen12", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen12" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、「牛舎に、人の足音」。声は、先ほどの、牧場主。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの灯りが、揺れる。牛舎の方へ、影が、伸びて、手招き。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牛舎から、牛の鳴き声。全て、同じ、調子。人の声のような。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bokuya", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "櫓の下に、牧場主。柵に寄りかかり、顔を上げて、あなたを、ずっと、見上げている。口が、横に、裂けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bokuya", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bokuya", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bokuya2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "櫓の梯子が、轟音と共に、揺れる。無数の、牛の頭をした人影が、梯子を、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bokuya2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bokuya2", visible: false },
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
        { type: "lights", group: "sg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "牛の鳴き声が、人の声で、あなたの名前を、呼ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bokuya2", visible: true },
        { type: "move", target: "bokuya2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bokuya2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bokuya2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bokuya2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牧場の見張り櫓",
          text: "「三十一頭目、だ」\n翌朝、牛舎の牛は、三十一頭になっていた。最後の一頭は、あなたの靴を、履いていた。",
        },
      ],
    })),
  ],
};
