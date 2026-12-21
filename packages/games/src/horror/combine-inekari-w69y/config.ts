import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コンバインの夜刈り」の演出データ。
 * interact 連鎖、zone 発火、人影 combine-hito / combine-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "combine-inekari-w69y",
  title: "コンバインの夜刈り",
  intro: [
    "収穫の夜。",
    "稲の匂いが、濃い。",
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
        { type: "subtitle", text: "収穫の夜。コンバインで、稲刈りをする。", duration: 5 },
        { type: "objective", text: "操作レバーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lever2", label: "操作レバーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lever2" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの穂に、血のような、赤い染み。収穫したはずの、米は、白い。", duration: 5 },
        { type: "objective", text: "穂のタンクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tank", label: "穂のタンクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "ライトが、ひとりでに、右へ、振れる。刈り残しの稲の中に、人の足。", duration: 5 },
        { type: "objective", text: "ライトを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "light", label: "ライトを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "light" }, volume: 0.6 },
        { type: "subtitle", text: "日報の「刈り取り面積」。誰かが、赤ペンで、「人」と、書き込んでいる。", duration: 5 },
        { type: "objective", text: "作業日報を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippou2", label: "作業日報を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nippou2" }, volume: 0.6 },
        { type: "subtitle", text: "エンジンの音が、一段、低くなる。何かを、噛んだ。", duration: 5 },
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
        { type: "subtitle", text: "刈り取る。タンクの中で、こつん、と、靴底のような、音がした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "combine-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "刈り残した稲の列の中、案山子のように、立つ、人影。刈り取る刃の、真正面。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "combine-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "combine-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "combine-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "稲穂が、一斉に、人の腕に、変わる。刈っても、刈っても、手が、運転席に、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "combine-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "combine-hito2", visible: false },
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
        { type: "lights", group: "cb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エンジンが、止まる。運転席の扉が、開かない。外の稲穂が、窓を、叩く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "combine-hito2", visible: true },
        { type: "move", target: "combine-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "combine-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "combine-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "combine-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コンバインの夜刈り",
          text: "「かりとって、くれて、ありがとう」\n翌朝、刈り終えた田んぼの真ん中に、動かなくなったコンバイン。運転席は、空だった。",
        },
      ],
    })),
  ],
};
