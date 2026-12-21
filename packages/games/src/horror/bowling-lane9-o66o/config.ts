import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ボウリング場、九番レーン」の演出データ。
 * ボール棚 balls / ピンセッター pins / スコア score の interact 連鎖、人影 clerk / bowler、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bowling-lane9-o66o",
  title: "ボウリング場、九番レーン",
  intro: [
    "閉店後のボウリング場。",
    "九番レーンの先で、ピンが、カタカタと立ち上がっている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.05, 0.04, 0.08], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉店後のボウリング場。清掃当番のモップが、重い。九番レーンのピンセッターだけが、動いている。", duration: 5 },
        { type: "objective", text: "ボール棚を確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "balls", label: "ボール棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "balls" }, volume: 0.5 },
        { type: "subtitle", text: "九番のボールだけ、棚に、ない。ボールの穴の跡が、湿ったまま、棚に残っている。", duration: 5 },
        { type: "objective", text: "ピンを確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "pins", label: "ピンを数える", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "pins" }, volume: 0.6 },
        { type: "subtitle", text: "ピンは、十一本。数え直すたび、一本ずつ、増えている。", duration: 5 },
        { type: "objective", text: "スコアを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "score", label: "スコアを見る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "score" }, volume: 0.6 },
        { type: "subtitle", text: "スコアの欄に、あなたの年齢。ストライクの音。年齢が、ひとつ、減った。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "受付に、赤いベストの店員。ずっと、こちらに、背を向けたまま、手だけ、振っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 145 },
      actions: [
        { type: "visible", target: "bowler", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "レーンの端に、投球姿勢の人影。ボールを持つ手は、あなたの手と、同じ傷。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "bowler", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "bowler", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "alley", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全レーンの照明が落ちた。九番だけ、ピンが、立ち上がる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "alley", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bowler", visible: true },
        { type: "move", target: "bowler", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bowler", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bowler" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bowler" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ボウリング場、九番レーン",
          text: "「スペア」\n翌朝、九番レーンのスコア表には、あなたの名前と、「0歳」の文字が点灯していた。",
        },
      ],
    })),
  ],
};
