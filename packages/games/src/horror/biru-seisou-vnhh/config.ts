import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間ビル清掃の最終フロア」の演出データ。
 * interact 連鎖、zone 発火、人影 seisou-kage / seisou-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "biru-seisou-vnhh",
  title: "夜間ビル清掃の最終フロア",
  intro: [
    "深夜のオフィス。",
    "遠くで、コピー機が、動く。",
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
        { type: "subtitle", text: "深夜のオフィス。最終フロアを、清掃する。", duration: 5 },
        { type: "objective", text: "清掃カートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cart", label: "清掃カートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ箱の書類。全て、あなたの、履歴書。応募日は、全て、昨日。", duration: 5 },
        { type: "objective", text: "床磨き機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "polisher", label: "床磨き機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "polisher" }, volume: 0.6 },
        { type: "subtitle", text: "床磨き機が、勝手に、動き出す。進む方向は、机の列の、奥。", duration: 5 },
        { type: "objective", text: "机の列を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "desk", label: "机の列を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "desk" }, volume: 0.6 },
        { type: "subtitle", text: "机の上のコーヒーが、湯気を、立てている。誰も、いない席。", duration: 5 },
        { type: "objective", text: "分別ゴミ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gomibako", label: "分別ゴミ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "gomibako" }, volume: 0.6 },
        { type: "subtitle", text: "カートの鏡に、背後の、スーツの人影が、映っている。振り返ると、いない。", duration: 5 },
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
        { type: "subtitle", text: "モップをかける。振り返ると、濡れた床に、自分のではない、足跡が、重なっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seisou-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "机の列の奥、掃除用具を持たない、スーツの人影。ずっと、同じ席に、座っている。顔は、モニターの光で、青白い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seisou-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seisou-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seisou-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての机のモニターが、一斉に点灯。無数のスーツの人影が、立ち上がり、一斉に、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seisou-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seisou-kage2", visible: false },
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
        { type: "lights", group: "bs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "フロアの照明が、奥から、順に、落ちていく。エレベーターの階数表示が、「十二」で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seisou-kage2", visible: true },
        { type: "move", target: "seisou-kage2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seisou-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seisou-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seisou-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間ビル清掃の最終フロア",
          text: "「お疲れさまです」\n翌朝、あなたの名前の社員証が、清掃カートの上に、置かれていた。席が、一つ、用意されていた。",
        },
      ],
    })),
  ],
};
