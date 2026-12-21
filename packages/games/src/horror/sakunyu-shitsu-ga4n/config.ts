import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牧場の搾乳室」の演出データ。
 * 頭数表 atama → sakunyu → tank → kaiba の interact 連鎖、zone 発火の牛の声、人影 ushikai / ushioto、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakunyu-shitsu-ga4n",
  title: "牧場の搾乳室",
  intro: [
    "早朝の牧場。",
    "遠くで、牛の、低い鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.055, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "早朝の牧場。搾乳の準備を、始める。", duration: 5 },
        { type: "objective", text: "頭数表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "atama", label: "頭数表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "atama" }, volume: 0.6 },
        { type: "subtitle", text: "頭数表。「乳牛：二十頭」の横に、「人：一」。今朝は、「人：二」。", duration: 5 },
        { type: "objective", text: "搾乳機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sakunyu", label: "搾乳機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "sakunyu" }, volume: 0.6 },
        { type: "subtitle", text: "搾乳機が、勝手に、動く。吸い口が、人の指の形に、伸びる。", duration: 5 },
        { type: "objective", text: "牛乳タンクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tank", label: "牛乳タンクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの牛乳が、薄く、ピンクに染まっている。底から、泡が、浮かぶ。", duration: 5 },
        { type: "objective", text: "飼い葉桶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaiba", label: "飼い葉桶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kaiba" }, volume: 0.6 },
        { type: "subtitle", text: "飼い葉桶の草の中に、人の髪。牛の鳴き声が、あなたの声に、変わる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牛舎全体から、牛が、一斉に鳴く。声は、あなたの、声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ushikai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牛舎の入口に、牛飼い。牛の鳴き声に合わせ、人の声で、「もう、おう」と、呟いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ushikai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ushikai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ushioto", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "牛舎の暗闇から、四つん這いの人影。乳房のように、腕を、垂らして、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ushioto", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ushioto", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "闇の奥から、四つん這いで、這う音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ushioto", visible: true },
        { type: "move", target: "ushioto", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ushioto", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ushioto" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ushioto" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牧場の搾乳室",
          text: "「搾乳、開始」\n翌朝、牧場の頭数表に、「人：一」の欄が、新しく、増えていた。牛たちは、搾乳室の前で、一列に、並んでいた。",
        },
      ],
    })),
  ],
};
