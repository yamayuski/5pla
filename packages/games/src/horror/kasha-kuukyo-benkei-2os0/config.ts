import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物ターミナルの荷札」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoC / sagyoC2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasha-kuukyo-benkei-2os0",
  title: "貨物ターミナルの荷札",
  intro: [
    "深夜の貨物ターミナル。",
    "遠くで、クレーンの軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "深夜の貨物ターミナル。荷札を、確認する。", duration: 5 },
        { type: "objective", text: "コンテナを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cont", label: "コンテナを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cont" }, volume: 0.6 },
        { type: "subtitle", text: "荷札の宛先が、全て、あなたの住所。差出人の欄は、空白。", duration: 5 },
        { type: "objective", text: "荷札の束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nifuda", label: "荷札の束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nifuda" }, volume: 0.6 },
        { type: "subtitle", text: "フォークリフトのエンジンが、勝手に、かかる。コンテナへ、向かって、走り出す。", duration: 5 },
        { type: "objective", text: "フォークリフトを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fork", label: "フォークリフトを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fork" }, volume: 0.6 },
        { type: "subtitle", text: "伝票端末の履歴。今夜の入荷、一件。品名は「あなた」。", duration: 5 },
        { type: "objective", text: "伝票端末を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tanmatsu", label: "伝票端末を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "コンテナの壁を、内側から、叩く音。リズムは、あなたの、心臓と、同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンテナの中から、ごとり、と物音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoC", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンテナの陰に、作業員の人影。荷札の束を、一枚ずつ、確認しながら、あなたの方を、指差している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoC", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoC", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoC2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "コンテナの扉が、全て、一斉に開く。中から、無数の「荷物」が、這い出す。全て、あなたの顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoC2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoC2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "コンテナの扉の錠が、外れる。ゆっくり、開く。中から、息が、漏れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoC2", visible: true },
        { type: "move", target: "sagyoC2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoC2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoC2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoC2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物ターミナルの荷札",
          text: "「お荷物、お届けです」\n翌朝、あなたの自宅の玄関に、箱が届いていた。差出人は、貨物ターミナル。箱の中には、あなたの顔が、入っていた。",
        },
      ],
    })),
  ],
};
