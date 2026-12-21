import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ごみピットのクレーン」の演出データ。
 * interact 連鎖、zone 発火、人影 gomi-hito / gomi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-crane-6b2r",
  title: "ごみピットのクレーン",
  intro: [
    "夜の清掃工場。",
    "ピットの底で、何かが、動く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の清掃工場。クレーンで、ごみを撹拌する。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sousa", label: "操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sousa" }, volume: 0.6 },
        { type: "subtitle", text: "モニターに、見覚えのある、ソファ。先月、粗大ごみに出した、あなたの、ソファ。", duration: 5 },
        { type: "objective", text: "監視モニターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "monita", label: "監視モニターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "monita" }, volume: 0.6 },
        { type: "subtitle", text: "日報の備考欄。「中に、まだ、人がいる」。前任者の筆跡。", duration: 5 },
        { type: "objective", text: "日報を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nippou", label: "日報を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "nippou" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤のランプが、全て、赤。クレーンの爪の先に、白い手が、引っかかっている。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouka", label: "消火器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shouka" }, volume: 0.6 },
        { type: "subtitle", text: "消火器の中から、水ではなく、髪が、ずるりと、出てくる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "クレーンが、一人でに、ピットの奥へ、降りていく。何かを、掴んだ手応え。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gomi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス窓の下、ピットの底から、ごみに埋もれた人が、這い上がっている。腕だけが、窓の枠を、つかんでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gomi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gomi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gomi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスが、内側から、割れる。ごみの山が、雪崩れ込み、無数の腕が、あなたを、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gomi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gomi-hito2", visible: false },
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
        { type: "lights", group: "gc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "操作室の扉が、ごみの重みで、開かなくなる。ピットの底から、呼ぶ声が、這い上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gomi-hito2", visible: true },
        { type: "move", target: "gomi-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gomi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ごみピットのクレーン",
          text: "「ごみは、あなた」\n翌朝、ピットの底から、一足の靴が、見つかった。あなたの、靴に、似ていた。",
        },
      ],
    })),
  ],
};
