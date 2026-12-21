import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「耳鼻科の聴力検査室」の演出データ。
 * interact 連鎖、zone 発火、人影 kensashi / kensashi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tyoryoku-kensa-9z8f",
  title: "耳鼻科の聴力検査室",
  intro: [
    "耳鼻科の防音検査室。",
    "音が、吸い込まれる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "耳鼻科の防音室。聴力検査を受ける。", duration: 5 },
        { type: "objective", text: "検査椅子を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "isu6", label: "検査椅子を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "isu6" }, volume: 0.6 },
        { type: "subtitle", text: "ピーの音が、右耳だけ、止まらない。ボタンを押しても、鳴り続ける。", duration: 5 },
        { type: "objective", text: "ヘッドホンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "headphone", label: "ヘッドホンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "headphone" }, volume: 0.6 },
        { type: "subtitle", text: "聴力表のグラフが、勝手に伸びていく。聞こえてはならない高さの音まで。", duration: 5 },
        { type: "objective", text: "押しボタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oshi", label: "押しボタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "oshi" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドホンの中に、人の呼吸音。自分のものでは、ない。", duration: 5 },
        { type: "objective", text: "聴力表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chart", label: "聴力表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chart" }, volume: 0.6 },
        { type: "subtitle", text: "窓の向こうの技師の口が、ゆっくり、「うしろ」と、動く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "完全な静寂。自分の心臓の音だけが、頭蓋に響く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kensashi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス窓の向こうで、検査技師が、こちらを見ている。口が、動く。何を言っているのか、聞こえない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kensashi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kensashi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kensashi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "防音扉が、音もなく、開く。技師の口が、耳元で、大きく動く。「聞こえてる？」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kensashi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kensashi2", visible: false },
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
        { type: "lights", group: "ty", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "防音扉の向こうから、爪で、扉を掻く、かすかな音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kensashi2", visible: true },
        { type: "move", target: "kensashi2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kensashi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensashi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensashi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "耳鼻科の聴力検査室",
          text: "「聞こえましたね」\n翌日、検査室から、ヘッドホンをした一人の患者が見つかった。検査結果は、「異常なし。ただし、聞いてはいけないものが、聞こえる」。",
        },
      ],
    })),
  ],
};
