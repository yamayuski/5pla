import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「天文台の観望会」の演出データ。
 * interact 連鎖、zone 発火、人影 kansoku / kansoku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiryou-shitsu-ranpu-58e7",
  title: "天文台の観望会",
  intro: [
    "夜の天文台。",
    "遠くで、ドームの回る音。",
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
        { type: "subtitle", text: "夜の天文台。望遠鏡の当番を、務める。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boenkyo", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "boenkyo" }, volume: 0.6 },
        { type: "subtitle", text: "接眼レンズを覗く。見えたのは、星ではなく、この建物の屋上。人影が、立っている。", duration: 5 },
        { type: "objective", text: "星図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seizu2", label: "星図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seizu2" }, volume: 0.6 },
        { type: "subtitle", text: "星図に、赤い印。印の位置が、あなたの足元。", duration: 5 },
        { type: "objective", text: "赤色灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sekishoku", label: "赤色灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "sekishoku" }, volume: 0.6 },
        { type: "subtitle", text: "赤色灯が、点滅する。点滅の間隔が、誰かの、呼吸と、同じ。", duration: 5 },
        { type: "objective", text: "ドームのハンドルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "handle", label: "ドームのハンドルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "handle" }, volume: 0.6 },
        { type: "subtitle", text: "ドームが、勝手に、回る。回転が、止まった時、天窓の向きが、こちら。", duration: 5 },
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
        { type: "subtitle", text: "望遠鏡が、ゆっくり、勝手に、向きを、変えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kansoku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの隙間に、観測員の人影。望遠鏡を、のぞき、屋上の、何かを、追っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kansoku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kansoku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kansoku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ドームの天窓が、一斉に、開く。観測員が、望遠鏡から、顔を離す。目の部分が、レンズだった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kansoku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kansoku2", visible: false },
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
        { type: "lights", group: "tm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "観測室の扉が、凍りつく。望遠鏡の筒先が、あなたの眉間に、狙いを、定める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kansoku2", visible: true },
        { type: "move", target: "kansoku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kansoku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansoku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansoku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "天文台の観望会",
          text: "「ピントが、あった」\n翌朝、望遠鏡の接眼レンズの奥に、あなたの顔が、写っていた。",
        },
      ],
    })),
  ],
};
