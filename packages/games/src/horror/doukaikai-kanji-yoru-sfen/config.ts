import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「同窓会の幹事席」の演出データ。
 * interact 連鎖、zone 発火、人影 dokai-hito / dokai-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doukaikai-kanji-yoru-sfen",
  title: "同窓会の幹事席",
  intro: [
    "同窓会の前夜。",
    "遠くで、拍手。",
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
        { type: "subtitle", text: "同窓会の前夜。会場を、準備する。", duration: 5 },
        { type: "objective", text: "受付台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "uketsuke", label: "受付台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の「欠席」の欄の名前が、一人ずつ、「出席」に、書き換わっていく。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "集合写真の、後ろの列が、一人、増えている。あなたの隣で、顔だけが、にじむ。", duration: 5 },
        { type: "objective", text: "集合写真を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shashin", label: "集合写真を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shashin" }, volume: 0.6 },
        { type: "subtitle", text: "席次表。あなたの席の両隣が、すでに、埋まっている。名は、知らない。", duration: 5 },
        { type: "objective", text: "席次表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sekiji", label: "席次表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sekiji" }, volume: 0.6 },
        { type: "subtitle", text: "受付台の記帳に、「会費　二十年分　未払い」。署名は、あなたの筆跡。", duration: 5 },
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
        { type: "subtitle", text: "会場の入口で、ざわめき。まだ、誰も、来ないはずの、時間に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dokai-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "丸テーブルの奥に、制服姿の人影。二十年前の姿のまま、笑っている。笑ったまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dokai-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dokai-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dokai-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "会場の灯りが、すべて、消える。制服の影が、全員、あなたの席を、囲む。「幹事、ありがとう」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dokai-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dokai-hito2", visible: false },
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
        { type: "lights", group: "dk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "会場の扉が、閉まる。丸テーブルの全員が、立ち上がり、拍手をする。拍手の音が、一つに、揃っていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dokai-hito2", visible: true },
        { type: "move", target: "dokai-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dokai-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dokai-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dokai-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "同窓会の幹事席",
          text: "「幹事さん、そろそろ、乾杯を」\n翌朝、会場の集合写真の、中央に、あなたが、写っていた。全員が、あなたの方を、見ていた。",
        },
      ],
    })),
  ],
};
