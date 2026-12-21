import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「クリーニング工場の仕上げ場」の演出データ。
 * interact 連鎖、zone 発火、人影 fuku / fuku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seihin-sentaku-ya-m9k1",
  title: "クリーニング工場の仕上げ場",
  intro: [
    "夜の工場。",
    "蒸気の抜ける音。",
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
        { type: "subtitle", text: "深夜のクリーニング工場。仕上がりを、検品する。", duration: 5 },
        { type: "objective", text: "ハンガーコンベアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "conveyor", label: "ハンガーコンベアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "conveyor" }, volume: 0.6 },
        { type: "subtitle", text: "プレス機の熱が、まだ、残っている。挟まれていたのは、人の形の、湿ったシルエット。", duration: 5 },
        { type: "objective", text: "プレス機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "press", label: "プレス機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "press" }, volume: 0.6 },
        { type: "subtitle", text: "預かり票の持ち主の欄が、全部、同じ。「受け取りに来ません」。", duration: 5 },
        { type: "objective", text: "預かり票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "azukari", label: "預かり票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "azukari" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機の窓に、手形。回転が止まっても、中から、水が、滴る。", duration: 5 },
        { type: "objective", text: "業務用洗濯機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sentaku", label: "業務用洗濯機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sentaku" }, volume: 0.6 },
        { type: "subtitle", text: "コンベアの服の一着が、あなたの上着。タグに、今夜の日付。", duration: 5 },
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
        { type: "subtitle", text: "コンベアが、がたり、と一コマ、進む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fuku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "吊るされた服の列の奥に、コートを着た人影。袖から、手が、出ていない。袖が、ゆっくり、あなたを、指す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fuku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fuku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fuku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての吊るし服が、一斉に、袖を広げる。コートの中身が、あなたを、包み込もうと、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fuku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fuku2", visible: false },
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
        { type: "subtitle", text: "コンベアが、猛烈に、動き出す。服の列が、出口の前を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fuku2", visible: true },
        { type: "move", target: "fuku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fuku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fuku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fuku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "クリーニング工場の仕上げ場",
          text: "「お預かりします」\n翌朝、あなたの上着が、受け取り棚に並んでいた。袖が、人の腕の形に、膨らんでいた。",
        },
      ],
    })),
  ],
};
