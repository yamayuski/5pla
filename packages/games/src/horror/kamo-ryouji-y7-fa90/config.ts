import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鴨場の猟師小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 km-hito / km-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamo-ryouji-y7-fa90",
  title: "鴨場の猟師小屋",
  intro: [
    "冬の夜明け前。",
    "水音、羽ばたき、風。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 3.5] },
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
        { type: "subtitle", text: "夜明け前。鴨場の猟師小屋で、鴨が寄るのを待つ。", duration: 5 },
        { type: "objective", text: "のぞき窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nozoki", label: "のぞき窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nozoki" }, volume: 0.6 },
        { type: "subtitle", text: "猟具が、一つ、壁から外れて、床に、置かれている。", duration: 5 },
        { type: "objective", text: "猟具を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ryougu", label: "猟具を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ryougu" }, volume: 0.6 },
        { type: "subtitle", text: "茶道具の湯が、冷めない。ずっと、湯気が出ている。", duration: 5 },
        { type: "objective", text: "茶道具を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cha", label: "茶道具を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "cha" }, volume: 0.6 },
        { type: "subtitle", text: "記録帳の今日の頁。猟果。「一」。名前欄に、あなたの名。", duration: 5 },
        { type: "objective", text: "記録帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kiroku", label: "記録帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外から、羽ばたきの音が、一斉に。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 3.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水面の鴨が、全て、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "km-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "のぞき窓の向こう。水面の上に立つ、蓑を着た人影。鴨たちと、同じ向きに、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "km-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "km-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "km-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "のぞき窓から、水に濡れた腕が、飛び込み、あなたの顔を鷲掴み。蓑の下から、無数の羽ばたき。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "km-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "km-hito2", visible: false },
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
        { type: "subtitle", text: "小屋の戸が、外から、閉ざされる。窓の外の人影が、増える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "km-hito2", visible: true },
        { type: "move", target: "km-hito2", to: [0.0, 0.0, 3.15], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "km-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "km-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "km-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鴨場の猟師小屋",
          text: "「猟果、一」\n翌朝、鴨場の管理人が、小屋で、冷えた茶を見つける。記録帳の最後の頁に、羽根が、一枚、挟まれている。",
        },
      ],
    })),
  ],
};
