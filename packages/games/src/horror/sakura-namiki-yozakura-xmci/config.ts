import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「桜並木の花見の場所取り」の演出データ。
 * シート sheet9 → issho → sakura9 → chochin9 の interact 連鎖、zone 発火の枝揺れ、人影 hanami / hanami2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakura-namiki-yozakura-xmci",
  title: "桜並木の花見の場所取り",
  intro: [
    "夜桜の並木道。",
    "花びらが、ゆっくり、街灯の下を、横切る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.1, 0.05, 0.07], density: 0.03 },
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
        { type: "subtitle", text: "夜桜の並木道。場所取りを、始める。", duration: 5 },
        { type: "objective", text: "ブルーシートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sheet9", label: "ブルーシートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sheet9" }, volume: 0.6 },
        { type: "subtitle", text: "シートの上に、昨年の日付の、盃の跡。人数分の、輪染みが並ぶ。", duration: 5 },
        { type: "objective", text: "一升瓶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "issho", label: "一升瓶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "issho" }, volume: 0.6 },
        { type: "subtitle", text: "一升瓶が、少しずつ、減っている。瓶の中に、小さな顔の、反射。", duration: 5 },
        { type: "objective", text: "桜の幹を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sakura9", label: "桜の幹を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sakura9" }, volume: 0.6 },
        { type: "subtitle", text: "幹に、無数の名前の彫り込み。最新の一つは、あなたの名前。彫り跡は、新しい。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chochin9", label: "提灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "chochin9" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、一つずつ、消える。花びらが、人の指の形に、舞い降りる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "風もないのに、全ての枝が、一斉に、揺れる。盃のぶつかる音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanami", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桜の下に、ござを敷いた客の影が、並ぶ。盃を持ったまま、誰も、動かない。花びらだけが、舞っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanami", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanami", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanami2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "満開の枝の奥から、枝にぶら下がっていたものが、静かに降りて、近づいてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanami2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanami2", visible: false },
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
        { type: "lights", group: "sc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "桜の花びらが、足元に、積もり始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanami2", visible: true },
        { type: "move", target: "hanami2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanami2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanami2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanami2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "桜並木の花見の場所取り",
          text: "「場所取り　午後六時から」\n翌朝の花見の客が見たのは、ブルーシートの真ん中の、満開の花びらの山だった。下から、盃だけが、覗いていた。",
        },
      ],
    })),
  ],
};
