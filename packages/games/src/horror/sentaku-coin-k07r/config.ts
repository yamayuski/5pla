import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コインランドリーの深夜」の演出データ。
 * interact 連鎖、zone 発火、人影 fujin3 / fujin4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentaku-coin-k07r",
  title: "コインランドリーの深夜",
  intro: [
    "深夜のコインランドリー。",
    "遠くで、乾燥機の回転音。",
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
        { type: "subtitle", text: "深夜のコインランドリー。洗濯物を、待つ。", duration: 5 },
        { type: "objective", text: "乾燥機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kansouki", label: "乾燥機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kansouki" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥機の中の服が、全部、あなたのもの。ただし、全部、サイズが、違う。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sentakuki", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sentakuki" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機の水が、赤い。洗っているのは、何も、入れていない。", duration: 5 },
        { type: "objective", text: "折り畳み台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tatami", label: "折り畳み台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tatami" }, volume: 0.6 },
        { type: "subtitle", text: "折り畳み台の服が、ひとりでに、畳まれていく。袖が、こちらに、伸びる。", duration: 5 },
        { type: "objective", text: "両替機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ryougae", label: "両替機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ryougae" }, volume: 0.6 },
        { type: "subtitle", text: "両替機の硬貨の戻り口に、一枚。濡れた、古い硬貨。", duration: 5 },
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
        { type: "subtitle", text: "蛍光灯が、一度、瞬く。乾燥機の回転音が、足音のように、聞こえ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fujin3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際の椅子に、女。膝に、畳んだ服を、載せて。顔は、ずっと、乾燥機の窓を、覗いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fujin3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fujin3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fujin4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての乾燥機の扉が、一斉に、開く。回っていた服が、人の形に、立ち上がって、こちらに、歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fujin4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fujin4", visible: false },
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
        { type: "subtitle", text: "乾燥機の窓の中から、あなたの顔が、内側から、ガラスを叩く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fujin4", visible: true },
        { type: "move", target: "fujin4", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fujin4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コインランドリーの深夜",
          text: "「ご利用、ありがとうございました」\n翌朝、コインランドリーの忘れ物の箱に、一着の服が畳まれていた。タグには、あなたの名前と、「洗濯不可」。",
        },
      ],
    })),
  ],
};
