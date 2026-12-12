import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴルフ練習場の最終打席」の演出データ。
 * interact 連鎖、zone 発火、人影 suburi / suburi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "golf-dageki-ura-e7yt",
  title: "ゴルフ練習場の最終打席",
  intro: [
    "夜の練習場。",
    "ネットが、風に、揺れる。",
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
        { type: "subtitle", text: "夜の練習場。回収カゴの球を、数える。", duration: 5 },
        { type: "objective", text: "ボールカゴを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago", label: "ボールカゴを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "カゴの球の数が、合わない。一つだけ、白くない球がある。表面に、瞳の模様。", duration: 5 },
        { type: "objective", text: "打席マットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "matto", label: "打席マットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "matto" }, volume: 0.6 },
        { type: "subtitle", text: "打席マットの上に、足跡の凹み。左打ちの、誰かが、立っていた跡。", duration: 5 },
        { type: "objective", text: "スコア表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "score", label: "スコア表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "score" }, volume: 0.6 },
        { type: "subtitle", text: "スコア表に、今夜の記録。「三百二十球　全て　あなたの後頭部」。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jihanki", label: "自販機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "jihanki" }, volume: 0.6 },
        { type: "subtitle", text: "自販機が、勝手に、ボールを吐き出す。缶ではなく、白い球ばかり。", duration: 5 },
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
        { type: "subtitle", text: "ネットの向こうで、ボールを打つ、乾いた音。一球、足元に、転がってきた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "suburi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ネットの向こうに、クラブを握った人影。ひたすら、同じ角度で、素振りを、繰り返す。風を切る音だけが、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "suburi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "suburi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "suburi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ネットが、一斉に、弾ける。無数のゴルフボールが、闇から、こちらへ、飛んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "suburi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "suburi2", visible: false },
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
        { type: "lights", group: "gf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "照明塔の電源が、順に、落ちていく。ネットの向こうから、足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "suburi2", visible: true },
        { type: "move", target: "suburi2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "suburi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suburi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suburi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴルフ練習場の最終打席",
          text: "「ナイスショット」\n翌朝、練習場の一番奥の打席に、白い球が、一つ、置かれていた。目玉の、模様の。",
        },
      ],
    })),
  ],
};
