import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「選果場の夜間検品」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin3 / sagyoin4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senkajo-yoru-r-xlhy",
  title: "選果場の夜間検品",
  intro: [
    "みかん選果場。",
    "遠くで、コンベアの規則的な音。",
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
        { type: "subtitle", text: "夜の選果場。コンベアの果実を、検品する。", duration: 5 },
        { type: "objective", text: "ベルトコンベアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "belt2", label: "ベルトコンベアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "belt2" }, volume: 0.6 },
        { type: "subtitle", text: "流れる果実に、一つ、濡れた目玉。こちらを、追っている。", duration: 5 },
        { type: "objective", text: "検品台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenpin2", label: "検品台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenpin2" }, volume: 0.6 },
        { type: "subtitle", text: "検品台の不良品箱に、昨日までの検品員の、名札。全員、行方不明。", duration: 5 },
        { type: "objective", text: "コンテナを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kontena", label: "コンテナを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kontena" }, volume: 0.6 },
        { type: "subtitle", text: "コンテナの底から、小さな、囁き。「見ているのは、そっち」。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sousa3", label: "操作盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sousa3" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤の停止ボタンが、押せない。ボタンが、瞼のように、閉じている。", duration: 5 },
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
        { type: "subtitle", text: "コンベアの速度が、上がる。流れてくる果実の数が、増え続ける。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンベアの向こうで、作業員が、手を止めている。手の中の果実が、瞬きをした。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのコンテナの果実が、一斉にこちらを向く。コンベアの上を、目玉の波が、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin4", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "目玉が、あなたを、不良品として、選別し始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin4", visible: true },
        { type: "move", target: "sagyoin4", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "選果場の夜間検品",
          text: "「不良品、一つ」\n翌朝、選果場の出荷箱に、一つだけ、人の目を模した果実が混ざっていた。選別した検品員は、あなたの名で記録された。",
        },
      ],
    })),
  ],
};
