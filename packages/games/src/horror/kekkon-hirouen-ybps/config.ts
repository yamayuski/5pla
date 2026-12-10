import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「式場の控室、もう一組」の演出データ。
 * ドレス dress → mirror → plan → telegram の interact 連鎖、zone 発火のオルガン、人影 bride / groom、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kekkon-hirouen-ybps",
  title: "式場の控室、もう一組",
  intro: [
    "静まった結婚式場。",
    "遠くで、オルガンの練習曲。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.06, 0.05, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "閉館後の控室。明日の挙式の準備を、確認する。", duration: 5 },
        { type: "objective", text: "ドレスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dress", label: "ドレスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dress" }, volume: 0.6 },
        { type: "subtitle", text: "二着目のドレスの丈が、あなたの身長に、ぴったり。裾に、泥。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror", label: "鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映る控室には、参列者が、びっしり。全員、こちらを向いて、拍手している。", duration: 5 },
        { type: "objective", text: "予約表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "plan", label: "予約表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "plan" }, volume: 0.6 },
        { type: "subtitle", text: "予約表の新婦欄が、あなたの名前に、書き換わっている。挙式時刻は、今夜。", duration: 5 },
        { type: "objective", text: "祝電を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "telegram", label: "祝電を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "telegram" }, volume: 0.6 },
        { type: "subtitle", text: "祝電。「ご結婚おめでとう。ずっと、お待ちしておりました」。差出人は、故人。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかのチャペルで、オルガンが、鳴り始める。行進曲。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bride", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "二着目のドレスの中に、花嫁。ベールの下の顔が、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bride", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bride", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "groom", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡の中から、黒い礼服の人影。式の列に並ぶ足取りで、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "groom", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "groom", visible: false },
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
        { type: "lights", group: "wed", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "控室の外から、拍手が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wed", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "groom", visible: true },
        { type: "move", target: "groom", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "groom", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "groom" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "groom" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "式場の控室、もう一組",
          text: "「ご成婚、おめでとうございます」\n翌朝、控室の記帳に、あなたの署名があった。誓いの欄の筆跡は、あなたのもの。相手の名前は、読めなかった。",
        },
      ],
    })),
  ],
};
