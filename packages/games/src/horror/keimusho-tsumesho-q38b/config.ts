import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「刑務所の夜間巡回」の演出データ。
 * interact 連鎖、zone 発火、人影 shuujin / shuujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keimusho-tsumesho-q38b",
  title: "刑務所の夜間巡回",
  intro: [
    "旧刑務所の独房棟。",
    "遠くで、鉄扉の、軋む音。",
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
        { type: "subtitle", text: "旧刑務所の独房棟。夜間の、施錠確認をする。", duration: 5 },
        { type: "objective", text: "巡回簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "junkai", label: "巡回簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai" }, volume: 0.6 },
        { type: "subtitle", text: "巡回簿の九番房の欄。毎晩、同じ筆跡で「異常あり。収容者一名、在房」。", duration: 5 },
        { type: "objective", text: "鍵束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagi5", label: "鍵束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagi5" }, volume: 0.6 },
        { type: "subtitle", text: "鍵束の一本だけ、新しい。九番房の鍵。刻印は、あなたの名前。", duration: 5 },
        { type: "objective", text: "九番房を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bou9", label: "九番房を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bou9" }, volume: 0.6 },
        { type: "subtitle", text: "九番房の覗き窓から、息が見える。壁には、数え傷。あなたの、年齢と、同じ数。", duration: 5 },
        { type: "objective", text: "点呼板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenko3", label: "点呼板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenko3" }, volume: 0.6 },
        { type: "subtitle", text: "点呼板の収容者の名前が、一つずつ、あなたの名前に、書き換わる。", duration: 5 },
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
        { type: "subtitle", text: "どこかの扉が、一つ、開く音。続いて、もう一つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shuujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "格子の向こうの独房の隅に、囚人服の男。壁に、額を押し付けたまま、爪で、何かを、数え続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shuujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shuujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shuujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての房の扉が、同時に、開く。無数の囚人服が、無言で、通路に並び、あなたに、向き直る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shuujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shuujin2", visible: false },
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
        { type: "lights", group: "km", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "点呼の声が、独房の奥から、聞こえ始める。あなたの、番号。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shuujin2", visible: true },
        { type: "move", target: "shuujin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shuujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shuujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shuujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "刑務所の夜間巡回",
          text: "「番号、九番」\n翌朝、巡回簿の九番房に、新たな収容者の記録。氏名欄は、あなたの名前。在房の印が、押されていた。",
        },
      ],
    })),
  ],
};
