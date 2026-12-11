import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学校プールの夜間点検」の演出データ。
 * interact 連鎖、zone 発火、人影 seito5 / seito6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakkou-puuru-0e2b",
  title: "学校プールの夜間点検",
  intro: [
    "夜の学校プール。",
    "遠くで、水の跳ねる音。",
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
        { type: "subtitle", text: "夜の学校プール。水質を、点検する。", duration: 5 },
        { type: "objective", text: "ビート板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "beeto", label: "ビート板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "beeto" }, volume: 0.6 },
        { type: "subtitle", text: "ビート板が、勝手に、水面を、進む。誰かが、泳いでいる。", duration: 5 },
        { type: "objective", text: "水質検査キットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suishitsu", label: "水質検査キットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suishitsu" }, volume: 0.6 },
        { type: "subtitle", text: "水質検査の試験紙が、真っ赤。数値は、「人」。", duration: 5 },
        { type: "objective", text: "更衣室ロッカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "locker5", label: "更衣室ロッカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "locker5" }, volume: 0.6 },
        { type: "subtitle", text: "更衣室のロッカーが、順番に、内側から、ノックされる。一つ、また一つ。", duration: 5 },
        { type: "objective", text: "飛び込み台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tobikomi", label: "飛び込み台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tobikomi" }, volume: 0.6 },
        { type: "subtitle", text: "飛び込み台に、濡れた足跡が、続いている。台から、水へ。水から、あなたへ。", duration: 5 },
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
        { type: "subtitle", text: "水面が、ぴたりと、静止する。塩素の匂いが、急に、濃くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "プールの水面に、人の頭。ゆっくり、浮かんでは、沈む。顔だけが、水の中から、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プールの水が、一斉に、持ち上がる。ずぶ濡れの水着姿の人影が、無数、水面から、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito6", visible: false },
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
        { type: "lights", group: "gp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "プールの底から、泡が、ぼこぼこと、あなたの足元に、向かって、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito6", visible: true },
        { type: "move", target: "seito6", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学校プールの夜間点検",
          text: "「あと一周、泳ごう」\n翌朝、プールの底に、あなたの水着が、沈んでいた。ビート板には、「ありがとう」と、水で濡れた指で、書かれていた。",
        },
      ],
    })),
  ],
};
