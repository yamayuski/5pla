import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洗艦の甲板当番」の演出データ。
 * interact 連鎖、zone 発火、人影 kanpan-hito / kanpan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senkan-jokou-bui4",
  title: "洗艦の甲板当番",
  intro: [
    "夜の洋上。",
    "波が、船体を、叩く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の巡視艇。甲板の点呼を、行う。", duration: 5 },
        { type: "objective", text: "点呼板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenko", label: "点呼板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenko" }, volume: 0.6 },
        { type: "subtitle", text: "点呼板の人数、十四名。返事は、十五人分。", duration: 5 },
        { type: "objective", text: "救命浮環を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fukan", label: "救命浮環を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fukan" }, volume: 0.6 },
        { type: "subtitle", text: "浮環が、一つ、足りない。濡れた手形が、甲板の縁へ、続く。", duration: 5 },
        { type: "objective", text: "艦橋の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyoukyo", label: "艦橋の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyoukyo" }, volume: 0.6 },
        { type: "subtitle", text: "艦橋の扉の内側から、舵輪を、回す音。艦橋は、無人だ。", duration: 5 },
        { type: "objective", text: "錨巻き機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ikari", label: "錨巻き機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "ikari" }, volume: 0.6 },
        { type: "subtitle", text: "錨巻き機が、勝手に、回る。鎖の先に、何かが、重い。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "点呼の声が、一つ、多い。波の下から、返ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanpan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "甲板の先端、全身びしょ濡れの水兵が、直立している。点呼のたびに、一歩、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanpan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanpan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanpan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "点呼の声が、闇から、一斉に、返る。濡れた水兵たちが、甲板の縁から、這い上がり、取り囲む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanpan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanpan-hito2", visible: false },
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
        { type: "lights", group: "sj2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "甲板の縁の鎖が、全て、張り詰める。船内への扉が、重く、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sj2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanpan-hito2", visible: true },
        { type: "move", target: "kanpan-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanpan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanpan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanpan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洗艦の甲板当番",
          text: "「ぜんいん、そろいました」\n翌朝、点呼板に、十五人目の名前が、濡れた指で、書かれていた。あなたの、名前だった。",
        },
      ],
    })),
  ],
};
