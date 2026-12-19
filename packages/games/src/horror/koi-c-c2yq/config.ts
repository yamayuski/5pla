import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「錦鯉の池の餌やり」の演出データ。
 * interact 連鎖、zone 発火、人影 kc-hito / kc-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koi-c-c2yq",
  title: "錦鯉の池の餌やり",
  intro: [
    "夜の古寺の庭園。",
    "水音、鹿威し、虫の声。",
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
        { type: "subtitle", text: "寺の泊まり込み。夜の池に、餌をやる。", duration: 5 },
        { type: "objective", text: "餌の袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "esa", label: "餌の袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "鯉が、一斉に、水面から、顔を出す。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tourou", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "石灯籠の火が、ぼっと、青くなる。", duration: 5 },
        { type: "objective", text: "石橋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ishibashi", label: "石橋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ishibashi" }, volume: 0.6 },
        { type: "subtitle", text: "石橋の下で、何かが、ごぼりと、動く。", duration: 5 },
        { type: "objective", text: "池の岩を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "iwa", label: "池の岩を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "iwa" }, volume: 0.6 },
        { type: "subtitle", text: "水面に、あなたの後ろ姿が、二つ。", duration: 5 },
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
        { type: "subtitle", text: "餌の粒が、一粒、爪のように、見える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kc-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "池の向こう岸。濡れた着物の人影が、池の縁に、しゃがみ、水面を、手で、かき混ぜている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kc-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kc-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kc-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "池の水面が、盛り上がり、鯉の群れとともに、濡れた人影が、ざばりと、跳ね上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kc-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kc-hito2", visible: false },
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
        { type: "lights", group: "kc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "庫裏への道が、池の水で、あふれる。灯籠の火が、ひとつ、ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kc-hito2", visible: true },
        { type: "move", target: "kc-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kc-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kc-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kc-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "錦鯉の池の餌やり",
          text: "「ごはん、ありがとう」\n翌朝、池の鯉が、一匹、増えている。鱗が、人の肌の色。",
        },
      ],
    })),
  ],
};
