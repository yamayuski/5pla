import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜釣りの堤防」の演出データ。
 * interact 連鎖、zone 発火、人影 tsuribito / tsuribito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "teibou-yozuri-umi-ba0t",
  title: "夜釣りの堤防",
  intro: [
    "夜の堤防。",
    "波が、足元で、砕ける。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の堤防。夜釣りの竿を、出す。", duration: 5 },
        { type: "objective", text: "釣り竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sao", label: "釣り竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "釣れたのは、片方の靴。サイズは、あなたの足と、同じ。", duration: 5 },
        { type: "objective", text: "クーラーボックスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cooler", label: "クーラーボックスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーボックスの中の魚が、全て、こちらを、見ている。目が、人の目。", duration: 5 },
        { type: "objective", text: "防波堤の灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tou", label: "防波堤の灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tou" }, volume: 0.6 },
        { type: "subtitle", text: "防波堤の灯が、一つずつ、消える。闇が、足元まで、迫る。", duration: 5 },
        { type: "objective", text: "消波ブロックを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "block", label: "消波ブロックを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "block" }, volume: 0.6 },
        { type: "subtitle", text: "消波ブロックの隙間から、濡れた手が、一本、手招きしている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "浮きが、ぐい、と沈む。引きが、重い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuribito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "堤防の先端に、釣り人の人影。竿を持たず、水面に、手を、差し入れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuribito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuribito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuribito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "海面が、一気に、盛り上がる。濡れた人影が、堤防の縁を、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuribito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuribito2", visible: false },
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
        { type: "lights", group: "ty2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水面が、静かに、波立つ。堤防の根元から、水が、来た道を、塞いでいく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuribito2", visible: true },
        { type: "move", target: "tsuribito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuribito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuribito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuribito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜釣りの堤防",
          text: "「釣れた」\n翌朝、堤防に、竿が一本、残されていた。針の先には、あなたの上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
