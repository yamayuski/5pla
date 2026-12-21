import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガソリンスタンドの地下タンク」の演出データ。
 * interact 連鎖、zone 発火、人影 ny-hito / ny-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nenryo-e-ggut",
  title: "ガソリンスタンドの地下タンク",
  intro: [
    "夜のセルフ給油所。",
    "給油機の電子音、遠いトラック。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "深夜のセルフ給油。一人きりの給油所で、ノズルを握る。", duration: 5 },
        { type: "objective", text: "給油機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyuyu", label: "給油機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kyuyu" }, volume: 0.6 },
        { type: "subtitle", text: "洗車機が、ひとりでに、ブラシを、回す。", duration: 5 },
        { type: "objective", text: "洗車機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senshaki", label: "洗車機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "senshaki" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の窓を、手が、叩く。", duration: 5 },
        { type: "objective", text: "事務所の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jimusho", label: "事務所の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jimusho" }, volume: 0.6 },
        { type: "subtitle", text: "点検口の蓋が、ごとりと、ずれる。", duration: 5 },
        { type: "objective", text: "点検口の蓋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenken", label: "点検口の蓋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tenken" }, volume: 0.6 },
        { type: "subtitle", text: "給油機の音声が、「ありがとうございます」と、繰り返す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "給油量の表示が、勝手に、増えている。止まらない。あなたの車の、タンクは、とうに、満タン。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ny-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "キャノピーの端。作業着の人影が、給油ノズルを握り、空の車へ、燃料を、延々と、入れ続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ny-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ny-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ny-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "給油ノズルが、地面から跳ね上がり、作業着の影が、燃料の臭いと共に、あなたの上に、倒れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ny-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ny-hito2", visible: false },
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
        { type: "lights", group: "ny", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "国道への出口を、シャッターのように、洗車機が、塞ぐ。看板の灯りが、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ny", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ny-hito2", visible: true },
        { type: "move", target: "ny-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ny-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ny-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ny-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガソリンスタンドの地下タンク",
          text: "「満タン、お願いします」\n翌朝、給油機の履歴に、あなたの車の車種、ナンバー、そして、「会計：未払い」。",
        },
      ],
    })),
  ],
};
