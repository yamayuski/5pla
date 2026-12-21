import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「変電所の制御盤」の演出データ。
 * ブレーカー breaker → haiden → keiki → hijoden の interact 連鎖、zone 発火の脈動、人影 sagyoin / kandenin、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "henden-sho-xq8d",
  title: "変電所の制御盤",
  intro: [
    "停電の夜の変電所。",
    "遠くで、変圧器の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "停電の夜、無人の変電所。復旧の確認に呼ばれる。", duration: 5 },
        { type: "objective", text: "主幹ブレーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "breaker", label: "主幹ブレーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "breaker" }, volume: 0.6 },
        { type: "subtitle", text: "ブレーカーを戻す。計器の針が、跳ね上がる。遠くの街の灯りが、一つ、点く。", duration: 5 },
        { type: "objective", text: "配電図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haiden", label: "配電図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "配電図の、点いた灯りの位置。全て、この変電所を、囲む円を描いている。", duration: 5 },
        { type: "objective", text: "計器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiki", label: "計器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keiki" }, volume: 0.6 },
        { type: "subtitle", text: "計器の針が、振り切れる。単位が、「人」に、書き換わっている。", duration: 5 },
        { type: "objective", text: "非常電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijoden", label: "非常電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "hijoden" }, volume: 0.6 },
        { type: "subtitle", text: "非常電話。「そちらの電圧は、いかがですか」。周囲の変圧器が、人の声で、唸る。", duration: 5 },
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
        { type: "subtitle", text: "変圧器の唸りが、大きくなる。照明が、一斉に、脈打つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の鉄塔の下に、作業員。絶縁手袋を、掲げたまま、あなたを見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kandenin", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "制御室の奥の暗がりから、感電したように、手足を震わせる人影。「通電」と、呟く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kandenin", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kandenin", visible: false },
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
        { type: "lights", group: "hs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗闇から、「通電」の声と、痙攣する足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kandenin", visible: true },
        { type: "move", target: "kandenin", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kandenin", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kandenin" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kandenin" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "変電所の制御盤",
          text: "「送電、再開」\n翌朝、街の灯りは全て戻っていた。変電所の記録には、あなたの名前で、「人柱」と、入力されていた。",
        },
      ],
    })),
  ],
};
