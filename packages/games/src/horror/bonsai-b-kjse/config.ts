import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「盆栽園の水やり当番」の演出データ。
 * interact 連鎖、zone 発火、人影 bs-hito / bs-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bonsai-b-kjse",
  title: "盆栽園の水やり当番",
  intro: [
    "夜の盆栽園。",
    "水の滴る音、虫の声。",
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
        { type: "subtitle", text: "盆栽園の当番。夜の庭に、如雨露を持って、出る。", duration: 5 },
        { type: "objective", text: "如雨露を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "joro", label: "如雨露を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "joro" }, volume: 0.6 },
        { type: "subtitle", text: "松の枝が、ひとつ、あなたの背を、撫でる。", duration: 5 },
        { type: "objective", text: "黒松を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "matsu", label: "黒松を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "matsu" }, volume: 0.6 },
        { type: "subtitle", text: "水桶の水面に、顔が、浮かぶ。", duration: 5 },
        { type: "objective", text: "水桶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oke", label: "水桶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "棚の鉢が、一鉢ずつ、向きを、変える。", duration: 5 },
        { type: "objective", text: "盆栽の棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tana", label: "盆栽の棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "枝がぽきりと、指を折る音。", duration: 5 },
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
        { type: "subtitle", text: "水をかけた黒松の枝が、人の腕の形に、少し、曲がった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bs-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥。枝のように細く曲がった人影が、水をかけられるのを、待つように、両腕を、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bs-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bs-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bs-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "盆栽が全て、人の形にねじれ、枝の腕が、あなたの首に、巻きついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bs-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bs-hito2", visible: false },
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
        { type: "lights", group: "bs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "門の鍵が、根のように、絡みつき、動かなくなる。庭の灯籠の火が、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bs-hito2", visible: true },
        { type: "move", target: "bs-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bs-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bs-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bs-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "盆栽園の水やり当番",
          text: "「もっと、水を」\n翌朝、盆栽園の棚に、新しい鉢。根元に、あなたの靴が、植わっている。",
        },
      ],
    })),
  ],
};
