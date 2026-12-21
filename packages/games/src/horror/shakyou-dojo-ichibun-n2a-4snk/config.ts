import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写経道場の一文字」の演出データ。
 * interact 連鎖、zone 発火、人影 sy-hito / sy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shakyou-dojo-ichibun-n2a-4snk",
  title: "写経道場の一文字",
  intro: [
    "寺の道場。",
    "墨の匂い、遠い、読経。",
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
        { type: "subtitle", text: "寺の写経道場。夜の、ひとり写経。", duration: 5 },
        { type: "objective", text: "文机を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsukue", label: "文机を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "お手本の文字が、にじんでいる。読むと、あなたの名前に、見える。", duration: 5 },
        { type: "objective", text: "硯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suzuri", label: "硯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "suzuri" }, volume: 0.6 },
        { type: "subtitle", text: "写した文字の行が、一行、増えている。書いた覚えのない行。「うしろ」。", duration: 5 },
        { type: "objective", text: "お手本を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tehon", label: "お手本を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tehon" }, volume: 0.6 },
        { type: "subtitle", text: "硯の墨が、赤みを帯びる。筆の先から、一滴、ぽたり、と、紙に。", duration: 5 },
        { type: "objective", text: "行灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "andon", label: "行灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "andon" }, volume: 0.6 },
        { type: "subtitle", text: "行灯の火が、小さくなる。経文の文字が、紙から、這い出す。", duration: 5 },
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
        { type: "subtitle", text: "墨が、勝手に、すれる。硯の中の墨が、少し、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "正座する墨染の人影。筆を、あなたと、完全に同じ速さで、動かしている。紙に、墨は、のらない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "筆を置く音。人影が、墨だらけの顔で、振り向く。口の中が、真っ黒。「書き写して、さしあげた」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sy-hito2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "道場の障子が、墨で、真っ黒に塗られる。出口の襖が、動かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sy-hito2", visible: true },
        { type: "move", target: "sy-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写経道場の一文字",
          text: "「南無」\n翌朝、写経は、五分で、書き終えられていた。最後の行に、あなたの名前。墨の乾き方が、まだ、新しかった。",
        },
      ],
    })),
  ],
};
