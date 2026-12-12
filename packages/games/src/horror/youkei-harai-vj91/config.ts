import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養鶏場の夜明け前」の演出データ。
 * interact 連鎖、zone 発火、人影 tori-hito / tori-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "youkei-harai-vj91",
  title: "養鶏場の夜明け前",
  intro: [
    "夜明け前の鶏舎。",
    "鶏が、全羽、黙っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜明け前の鶏舎。卵を、回収する。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage1", label: "ケージを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cage1" }, volume: 0.6 },
        { type: "subtitle", text: "卵の中身が、黄身ではなく、小さな、目玉。まばたきを、している。", duration: 5 },
        { type: "objective", text: "集卵ベルトを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "beruto", label: "集卵ベルトを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "beruto" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、四十度を、超えている。鶏舎の窓が、白く、曇っている。", duration: 5 },
        { type: "objective", text: "餌箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "esabako", label: "餌箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "esabako" }, volume: 0.6 },
        { type: "subtitle", text: "餌箱の中に、穀物ではなく、爪と、歯。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ondokei", label: "温度計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ondokei" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの鶏が、全羽、後ろを、向いて、座っている。顔は、人のそれ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鶏が、一斉に、鳴きやむ。ベルトの上の卵が、かつん、と、割れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tori-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鶏舎の奥、鶏の群れの真ん中に、頭の位置に、鶏の首を生やした人影。ケージの前で、ゆっくり、首を、回す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tori-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tori-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tori-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージが、一斉に、開く。無数の鶏の頭の人影が、嘴を、打ち鳴らして、なだれ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tori-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tori-hito2", visible: false },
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
        { type: "lights", group: "yh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鶏舎の戸が、閉まる。羽音が、天井で、渦を巻く。夜明けは、まだ、来ない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tori-hito2", visible: true },
        { type: "move", target: "tori-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tori-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tori-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tori-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養鶏場の夜明け前",
          text: "「こけこっこ」\n翌朝、鶏舎の卵は、一つ残らず、割れていた。殻の破片が、人の足跡の形に、並んでいた。",
        },
      ],
    })),
  ],
};
