import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ボウリング場の閉店後ピン」の演出データ。
 * スコア score5 → henkyaku → bpin → lane9 の interact 連鎖、zone 発火のピット音、人影 pinboy / pinman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bowling-shimai-w7ho",
  title: "ボウリング場の閉店後ピン",
  intro: [
    "閉店後のボウリング場。",
    "ピットの奥で、機械が、ひとりでに、動く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.04, 0.08], density: 0.03 },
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
        { type: "subtitle", text: "閉店後のボウリング場。レーンの精算をする。", duration: 5 },
        { type: "objective", text: "スコア表示機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "score5", label: "スコア表示機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "score5" }, volume: 0.6 },
        { type: "subtitle", text: "レーン7のスコア。全フレーム、ストライク。名前の欄は、あなたの名前に、書き換わっていく。", duration: 5 },
        { type: "objective", text: "ボール返却口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "henkyaku", label: "ボール返却口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却口から、ボールが、ごろごろと戻ってくる。誰も、投げていない。", duration: 5 },
        { type: "objective", text: "ピンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bpin", label: "ピンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bpin" }, volume: 0.6 },
        { type: "subtitle", text: "床に転がるピンが、一本。十一本目だ。倒れるたび、少し、人の形に近づく。", duration: 5 },
        { type: "objective", text: "レーンの窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lane9", label: "レーンの窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lane9" }, volume: 0.6 },
        { type: "subtitle", text: "窓の向こう、全レーンのピンが一斉に倒れ、また並び直す。並び直すたび、数が、増える。", duration: 5 },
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
        { type: "subtitle", text: "ガーターの溝から、ボールの転がる音が、消えない。ピットの機械が、唸る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "pinboy", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "誰もいないはずのレーン7に、小さな人影。投げる姿勢のまま、ボールを持たず、ずっと、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "pinboy", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "pinboy", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "pinman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "レーンの奥から、ピンの隙間を縫って、手足の長い何かが、這い出してくる。十一本目のピンの形で。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "pinman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "pinman", visible: false },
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
        { type: "lights", group: "bw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "十一本目が、レーンの暗闇から、あなたを数え始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pinman", visible: true },
        { type: "move", target: "pinman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pinman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pinman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pinman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ボウリング場の閉店後ピン",
          text: "「プレイ中」\n翌日の開店前、レーン7の電光掲示板には、あなたの名前が、ストライクで刻まれていた。ピンは、十一本、並んでいた。",
        },
      ],
    })),
  ],
};
