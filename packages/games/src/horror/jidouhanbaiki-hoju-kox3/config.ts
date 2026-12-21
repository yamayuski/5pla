import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自販機の補充ルート」の演出データ。
 * interact 連鎖、zone 発火、人影 tabibito / tabibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jidouhanbaiki-hoju-kox3",
  title: "自販機の補充ルート",
  intro: [
    "山道の自販機小屋。",
    "遠くで、風の吹く音。",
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
        { type: "subtitle", text: "山道の自販機。最後の補充をする。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jihanki", label: "自販機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jihanki" }, volume: 0.6 },
        { type: "subtitle", text: "カートの缶。全て、「あたたかい」の赤ラベル。握ると、人肌の温度。", duration: 5 },
        { type: "objective", text: "補充カートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cart5", label: "補充カートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "cart5" }, volume: 0.6 },
        { type: "subtitle", text: "売り切れ表示が、勝手に、全点灯。「全品　売り切れ。あなたの、分」。", duration: 5 },
        { type: "objective", text: "売り切れ表示を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "urikire", label: "売り切れ表示を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "urikire" }, volume: 0.6 },
        { type: "subtitle", text: "釣り銭口に、硬貨。裏が、古い年。人の手の汗で、濡れている。", duration: 5 },
        { type: "objective", text: "釣り銭口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsuri", label: "釣り銭口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tsuri" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の取り出し口から、息の音。奥に、誰かが、しゃがんでいる。", duration: 5 },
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
        { type: "subtitle", text: "自販機の冷却音が、止まる。ボタンの灯りだけが、点滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tabibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "自販機の前に、旅人。硬貨を、何度も、入れては、戻っている。振り向く気配は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tabibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tabibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tabibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "自販機の全てのボタンが、赤く光る。取り出し口から、無数の腕が、突き出し、あなたの顔を、探る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tabibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tabibito2", visible: false },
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
        { type: "lights", group: "jh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ボタンが、順番に、独りでに、押されていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tabibito2", visible: true },
        { type: "move", target: "tabibito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tabibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自販機の補充ルート",
          text: "「あったかいの、どうぞ」\n翌朝、山道の自販機の補充係の欄に、あなたの名前。取り出し口には、まだ温かい缶が、一本、残されていた。",
        },
      ],
    })),
  ],
};
