import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴミ当番の集積所」の演出データ。
 * interact 連鎖、zone 発火、人影 gomi-hito / gomi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-touban-shuusekijo-42yq",
  title: "ゴミ当番の集積所",
  intro: [
    "夜の集積所。",
    "生ゴミの匂いが、ぬるい。",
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
        { type: "subtitle", text: "夜の集積所。ゴミ袋の、数を確認する。", duration: 5 },
        { type: "objective", text: "ゴミ袋の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fukuro2", label: "ゴミ袋の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro2" }, volume: 0.6 },
        { type: "subtitle", text: "当番表の名前の欄。あなたの名前だけ、過去の日付から、ずっと、続いている。", duration: 5 },
        { type: "objective", text: "カラス除けネットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "net", label: "カラス除けネットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "net" }, volume: 0.6 },
        { type: "subtitle", text: "ネットの下から、指が、数本。ゴミを、かき分けて、出ようと、している。", duration: 5 },
        { type: "objective", text: "当番表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "touban", label: "当番表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "touban" }, volume: 0.6 },
        { type: "subtitle", text: "懐中電灯が、点滅。袋の山の影が、人の形に、見える。", duration: 5 },
        { type: "objective", text: "懐中電灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "light2", label: "懐中電灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "light2" }, volume: 0.6 },
        { type: "subtitle", text: "袋の中から、こつ、こつ、と、叩く音。まるで、ノック。", duration: 5 },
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
        { type: "subtitle", text: "袋を数える。二十。振り返って、もう一度、数える。二十一。袋が、ひとつ、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gomi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "集積所の暗がり、ゴミ袋にまぎれて、うずくまる人影。袋と、同じ形に、膨らんでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gomi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gomi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gomi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゴミ袋が、一斉に、破れる。中から、膨らんだ人の腕が、無数に、這い出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gomi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gomi-hito2", visible: false },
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
        { type: "lights", group: "gt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "物置の戸が、閉まる。集積所の袋が、ひとりでに、積み重なり、出口を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gomi-hito2", visible: true },
        { type: "move", target: "gomi-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gomi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴミ当番の集積所",
          text: "「だして、くれたね」\n翌朝、集積所の袋は、一つ多かった。口が、固く、結ばれ、人の背丈に、膨らんでいた。",
        },
      ],
    })),
  ],
};
