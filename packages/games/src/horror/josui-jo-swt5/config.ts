import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「浄水場の濾過池」の演出データ。
 * 水質計 suishitsu → bin → haisui → roka の interact 連鎖、zone 発火の浸水、人影 kanshi4 / mizuman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "josui-jo-swt5",
  title: "浄水場の濾過池",
  intro: [
    "深夜の浄水場。",
    "遠くで、水の、流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.045, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "深夜の浄水場。水質検査の採水に、向かう。", duration: 5 },
        { type: "objective", text: "水質計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suishitsu", label: "水質計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suishitsu" }, volume: 0.6 },
        { type: "subtitle", text: "水質計。「たんぱく質、検出」「体温、三十六度」。基準値は、あなたの数値。", duration: 5 },
        { type: "objective", text: "採水ビンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bin", label: "採水ビンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bin" }, volume: 0.6 },
        { type: "subtitle", text: "採水ビンの水が、うっすら、赤い。底に、爪が、一枚、沈んでいる。", duration: 5 },
        { type: "objective", text: "配水盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "haisui", label: "配水盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haisui" }, volume: 0.6 },
        { type: "subtitle", text: "配水盤。全ての配水先が、「あなたの家」。蛇口から、同じ水が、出ている。", duration: 5 },
        { type: "objective", text: "濾過池の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "roka", label: "濾過池の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "roka" }, volume: 0.6 },
        { type: "subtitle", text: "濾過池の水面に、人の顔が、無数に、浮かぶ。全員、目を、閉じている。", duration: 5 },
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
        { type: "subtitle", text: "濾過池の水音が、大きくなる。管理棟の床に、水が、染み出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanshi4", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "濾過池の窓の外の足場に、作業着の人影。水面を、見つめたまま、微動だにしない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanshi4", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanshi4", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizuman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "濾過池の水面から、水を滴らせた人影が、這い上がる。体から、塩素の匂い。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizuman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizuman", visible: false },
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
        { type: "lights", group: "jj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水面から、這い上がる、ぬるい水音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizuman", visible: true },
        { type: "move", target: "mizuman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizuman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "浄水場の濾過池",
          text: "「水質、良好」\n翌朝、街の水道水から、微量の、あなたのDNAが、検出された。原因は、不明とされた。",
        },
      ],
    })),
  ],
};
