import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ヘルプデスクの内線」の演出データ。
 * interact 連鎖、zone 発火、人影 jk-hito / jk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jidou-ikuryuu-s8-d52k",
  title: "ヘルプデスクの内線",
  intro: [
    "深夜のオフィス。",
    "空調と、電話機の、小さな、呼び出し音。",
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
        { type: "subtitle", text: "夜勤のオペレーター。内線が、鳴る。", duration: 5 },
        { type: "objective", text: "ブースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "buusu", label: "ブースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "buusu" }, volume: 0.6 },
        { type: "subtitle", text: "ブースの仕切りの上に、頭が、ずらりと、並ぶ。誰も、座っていない。", duration: 5 },
        { type: "objective", text: "電話機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "denwaki", label: "電話機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "denwaki" }, volume: 0.6 },
        { type: "subtitle", text: "コーヒーメーカーが、ひとりでに、二人分、淹れる。", duration: 5 },
        { type: "objective", text: "コーヒーメーカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kohi", label: "コーヒーメーカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kohi" }, volume: 0.6 },
        { type: "subtitle", text: "掲示ボードの勤務表。今夜の欄に、あなたの名前が、三人。", duration: 5 },
        { type: "objective", text: "掲示ボードを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "board", label: "掲示ボードを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "board" }, volume: 0.6 },
        { type: "subtitle", text: "ブースの端末に、通話ログ。発信元は、この席。三分前。", duration: 5 },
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
        { type: "subtitle", text: "受話器の向こう。「あなたの、後ろに」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "フロアの奥、ヘッドセットの人影。立ったまま、受話器を、こちらに、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "フロアの全ブースの受話器が、一斉に、鳴る。奥の人影が、受話器を引きずり、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jk-hito2", visible: false },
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
        { type: "lights", group: "jk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "フロアの照明が、手前から、順に落ちる。出口が、暗闇の中、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jk-hito2", visible: true },
        { type: "move", target: "jk-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ヘルプデスクの内線",
          text: "「お電話、ありがとうございました」\n翌朝、出勤したオペレーターが、あなたの席に、まだ、点灯している内線ランプを、見つける。",
        },
      ],
    })),
  ],
};
