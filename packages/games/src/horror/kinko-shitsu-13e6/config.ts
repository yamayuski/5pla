import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銀行支店の夜間金庫」の演出データ。
 * interact 連鎖、zone 発火、人影 gyoin / gyoin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kinko-shitsu-13e6",
  title: "銀行支店の夜間金庫",
  intro: [
    "閉店後の銀行支店。",
    "遠くで、時計の秒針。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "閉店後の銀行。夜間金庫を、点検する。", duration: 5 },
        { type: "objective", text: "夜間金庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yakan", label: "夜間金庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yakan" }, volume: 0.6 },
        { type: "subtitle", text: "夜間金庫の預入袋が、一つ多い。袋の中は、あなたの、これからの、残高の記録。", duration: 5 },
        { type: "objective", text: "預入袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fukuro3", label: "預入袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro3" }, volume: 0.6 },
        { type: "subtitle", text: "預入袋の封筒に、時刻だけ。全て、ここ数分以内。", duration: 5 },
        { type: "objective", text: "ATMを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "atm2", label: "ATMを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "atm2" }, volume: 0.6 },
        { type: "subtitle", text: "ATMの画面。「お預かりしているもの　あなたの　時間」。", duration: 5 },
        { type: "objective", text: "大型金庫扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kinkodoa", label: "大型金庫扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kinkodoa" }, volume: 0.6 },
        { type: "subtitle", text: "金庫扉の奥から、札を、数える音。紙ではなく、湿った、音で。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ATMが、勝手に、起動する。画面に、番号札の、数字が、一つ、点る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ATMコーナーの暗がりに、スーツの行員。帳簿を、ずっと、胸に抱えたまま、動かない。顔は、窓口の方を向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gyoin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "大型金庫の扉が、ゆっくり、開く。中から、帳簿を抱えた行員が、無数、立ち並んで、一斉に歩み出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gyoin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gyoin2", visible: false },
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
        { type: "lights", group: "kn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "金庫扉の回転ハンドルが、勝手に、回る。重い鉄の音が、響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gyoin2", visible: true },
        { type: "move", target: "gyoin2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gyoin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gyoin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gyoin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銀行支店の夜間金庫",
          text: "「お預かりしました」\n翌朝、銀行の夜間金庫に、預入袋が、一つ残っていた。中身は、あなたの、封印された、残り時間だった。",
        },
      ],
    })),
  ],
};
