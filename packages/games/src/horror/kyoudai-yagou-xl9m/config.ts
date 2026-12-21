import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビルの窓拭きゴンドラ」の演出データ。
 * interact 連鎖、zone 発火、人影 shain / shain2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoudai-yagou-xl9m",
  title: "ビルの窓拭きゴンドラ",
  intro: [
    "夜の高層ビルの屋上。",
    "遠くで、風の唸り。",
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
        { type: "subtitle", text: "夜の高層ビル。窓拭きのゴンドラに、乗る。", duration: 5 },
        { type: "objective", text: "ゴンドラ操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gondolakan", label: "ゴンドラ操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gondolakan" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤の階数表示。「四十九階」。ビルは、四十八階建て。", duration: 5 },
        { type: "objective", text: "命綱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "inochi", label: "命綱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "inochi" }, volume: 0.6 },
        { type: "subtitle", text: "命綱を、引く。誰かが、反対側から、引き返してくる。", duration: 5 },
        { type: "objective", text: "窓拭き道具を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado7", label: "窓拭き道具を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mado7" }, volume: 0.6 },
        { type: "subtitle", text: "窓拭き道具の布に、赤い手形。拭いても、拭いても、広がる。", duration: 5 },
        { type: "objective", text: "点検窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenkenmado", label: "点検窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenkenmado" }, volume: 0.6 },
        { type: "subtitle", text: "点検窓の中の、オフィスの人影が、全員、あなたの方を、向いた。", duration: 5 },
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
        { type: "subtitle", text: "ゴンドラが、がくん、と、揺れる。風が、一際、強くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shain", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "点検窓の向こうに、スーツの人影。窓に、片手を当てて、あなたの手の高さに、合わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shain", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shain", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shain2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "点検窓が、全て、割れる。無数のスーツの人影が、一斉に、窓から、這い出して、ゴンドラに、群がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shain2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shain2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ゴンドラが、ひとりでに、ゆっくり、下降を、始める。窓の中の人影が、並走する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shain2", visible: true },
        { type: "move", target: "shain2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shain2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shain2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shain2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビルの窓拭きゴンドラ",
          text: "「お疲れ様です」\n翌朝、ビルの四十九階の窓に、手形がびっしり、残っていた。ゴンドラは、空で、命綱だけが、窓の中へ、続いていた。",
        },
      ],
    })),
  ],
};
