import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「披露宴会場の控室」の演出データ。
 * ドレス dress → sekiji → kyodai → bouquet の interact 連鎖、zone 発火の行進曲、人影 shinpu / shinpu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kekkon-hiroen-1v0v",
  title: "披露宴会場の控室",
  intro: [
    "結婚式場の控室。",
    "遠くで、チャペルの鐘。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.06, 0.06], density: 0.025 },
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
        { type: "subtitle", text: "結婚式場。新婦控室で、衣装を確認する。", duration: 5 },
        { type: "objective", text: "ドレスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dress", label: "ドレスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dress" }, volume: 0.6 },
        { type: "subtitle", text: "ドレスの内側のタグ。名前の欄が、あなたの名前に、ほとんど、一致している。", duration: 5 },
        { type: "objective", text: "席次表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sekiji", label: "席次表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekiji" }, volume: 0.6 },
        { type: "subtitle", text: "席次表の主役の席。「新婦」の欄に、あなたの名前。新郎の欄は、真っ黒に塗られている。", duration: 5 },
        { type: "objective", text: "鏡台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyodai", label: "鏡台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kyodai" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中のあなたは、白いドレスを着ている。振り向くと、あなたは、着ていない。", duration: 5 },
        { type: "objective", text: "ブーケを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bouquet", label: "ブーケを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "bouquet" }, volume: 0.6 },
        { type: "subtitle", text: "ブーケの花が、一輪ずつ、枯れていく。ベルの音と、拍手が、扉の向こうから、近づく。", duration: 5 },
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
        { type: "subtitle", text: "控室の外から、結婚行進曲。扉の取っ手が、ゆっくり、回る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinpu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡台の前に、白無垢の花嫁。背を向けたまま、いつまでも、髪を、梳いている。鏡には、何も映らない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinpu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinpu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinpu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ドレスの裾を引きずって、花嫁が、這ってくる。ベールの下の顔は、あなたと、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinpu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinpu2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "拍手の音が、扉の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinpu2", visible: true },
        { type: "move", target: "shinpu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinpu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinpu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "披露宴会場の控室",
          text: "「ご結婚、おめでとうございます」\n翌朝、式場の記録に、あなたの挙式が、一件、残っていた。新郎の欄は、空白のままだった。",
        },
      ],
    })),
  ],
};
