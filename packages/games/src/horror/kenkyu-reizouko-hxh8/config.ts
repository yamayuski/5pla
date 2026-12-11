import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「研究室の超低温冷凍庫」の演出データ。
 * interact 連鎖、zone 発火、人影 kenkyuin / kenkyuin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenkyu-reizouko-hxh8",
  title: "研究室の超低温冷凍庫",
  intro: [
    "夜の研究室。",
    "遠くで、冷凍庫のコンプレッサー音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の研究室。冷凍庫の試料を、整理する。", duration: 5 },
        { type: "objective", text: "超低温冷凍庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reitou2", label: "超低温冷凍庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "reitou2" }, volume: 0.6 },
        { type: "subtitle", text: "試験管が一本、ラベルなし。中の液体が、あなたの動きを、追っている。", duration: 5 },
        { type: "objective", text: "実験台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jikken", label: "実験台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "jikken" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡を覗く。拡大された細胞が、全て、目の形。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kenbikyo", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenbikyo" }, volume: 0.6 },
        { type: "subtitle", text: "実験台の記録ノート。担当者欄は、全員、あなたの名前。", duration: 5 },
        { type: "objective", text: "試料箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shiryo", label: "試料箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shiryo" }, volume: 0.6 },
        { type: "subtitle", text: "試料箱の中、一つ一つ、人の指。ラベルには、研究員の名前。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "警報が、短く鳴る。庫内温度が、上がり始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenkyuin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "白衣の人影が、冷凍庫の前に立つ。扉を開けたまま。霜に覆われた背中が、ゆっくり、振り向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenkyuin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenkyuin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenkyuin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての冷凍庫の扉が、一斉に開く。冷気の中から、霜だらけの人影が、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenkyuin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenkyuin2", visible: false },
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
        { type: "lights", group: "kr2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷凍庫の中から、かりかりと、爪で内側を掻く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenkyuin2", visible: true },
        { type: "move", target: "kenkyuin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenkyuin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "研究室の超低温冷凍庫",
          text: "「サンプル、解凍」\n翌朝、研究室の冷凍庫から、一体、足りなかった。その代わり、あなたの名前の試料が、一本増えていた。",
        },
      ],
    })),
  ],
};
