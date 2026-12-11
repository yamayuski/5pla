import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ホテルの従業員用エレベーター」の演出データ。
 * interact 連鎖、zone 発火、人影 bellboy / bellboy2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "elevator-fusuma-bohrer-ngq9",
  title: "ホテルの従業員用エレベーター",
  intro: [
    "夜のホテルの従業員通路。",
    "遠くで、エレベーターの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜のホテル。従業員用エレベーターで、客室階へ。", duration: 5 },
        { type: "objective", text: "清掃カートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cart", label: "清掃カートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "階数ボタンが、一つ、増えている。「十三」。さっきまで、十二階まで。", duration: 5 },
        { type: "objective", text: "階数ボタンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaisuB", label: "階数ボタンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kaisuB" }, volume: 0.6 },
        { type: "subtitle", text: "リネン庫のシーツに、人の形の染み。まだ、温かい。", duration: 5 },
        { type: "objective", text: "リネン庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "linen", label: "リネン庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "linen" }, volume: 0.6 },
        { type: "subtitle", text: "鍵束の鍵が、全て、同じ部屋番号。「一三〇一」。", duration: 5 },
        { type: "objective", text: "客室の鍵束を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagi", label: "客室の鍵束を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagi" }, volume: 0.6 },
        { type: "subtitle", text: "清掃カートの上の、呼び出し表。全室、「お客様　一名　あなた」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "エレベーターが、チン、と鳴った。ドアが、開く。誰も、乗っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bellboy", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、旧式の制服のボーイ。鍵束を持ち、一つずつ、ドアを、閉めていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bellboy", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bellboy", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bellboy2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての客室のドアが、一斉に開く。廊下の奥から、無数の宿泊客が、鍵を、握って、あなたへ、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bellboy2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bellboy2", visible: false },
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
        { type: "lights", group: "el", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エレベーターの扉が、閉じる。降りた階が、昭和の廊下に、変わっている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "el", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bellboy2", visible: true },
        { type: "move", target: "bellboy2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bellboy2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bellboy2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bellboy2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ホテルの従業員用エレベーター",
          text: "「お客様、お部屋は、こちらです」\n翌朝、ホテルの一三〇一号室の宿泊台帳に、あなたの名前が、あった。チェックアウトの欄は、空白だった。",
        },
      ],
    })),
  ],
};
