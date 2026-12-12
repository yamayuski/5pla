import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「最終の渡し舟」の演出データ。
 * interact 連鎖、zone 発火、人影 sendo / sendo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "watashibune-yoru-2pfd",
  title: "最終の渡し舟",
  intro: [
    "夜の川の渡し場。",
    "水の流れる音。",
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
        { type: "subtitle", text: "夜の渡し場。最終便の舟を、出す。", duration: 5 },
        { type: "objective", text: "渡し舟を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fune", label: "渡し舟を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "fune" }, volume: 0.6 },
        { type: "subtitle", text: "舟底に、濡れた足跡。乗り込んだ跡だけがあり、降りた跡が、ない。", duration: 5 },
        { type: "objective", text: "係留杭を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsuna", label: "係留杭を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tsuna" }, volume: 0.6 },
        { type: "subtitle", text: "係留杭の綱が、解けている。結んだはずの結び目が、人の指の形に、ほどけている。", duration: 5 },
        { type: "objective", text: "運賃箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "unchin2", label: "運賃箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "unchin2" }, volume: 0.6 },
        { type: "subtitle", text: "運賃箱の中は、濡れた小銭。昭和の硬貨ばかり。「二人分」と書かれた紙。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の火が、青く変わる。水面に、提灯を持つ影が、もう一つ。", duration: 5 },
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
        { type: "subtitle", text: "櫂が、ひとりでに、揺れる。舟が、ほんの少し、沈んだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sendo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋の端に、蓑を着た人影。濡れた手で、舟の綱を、静かに、解いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sendo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sendo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sendo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "舟の周りの水面が、一斉に盛り上がる。蓑の下から、水草にまみれた顔が、振り向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sendo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sendo2", visible: false },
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
        { type: "lights", group: "wb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "対岸の灯りが、消える。桟橋の板が、一枚ずつ、水に沈んでいく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sendo2", visible: true },
        { type: "move", target: "sendo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sendo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sendo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sendo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "最終の渡し舟",
          text: "「向こう岸まで、頼むよ」\n翌朝、舟は、元の杭に繋がれていた。舟底に、あなたの名前の、濡れた筆跡。",
        },
      ],
    })),
  ],
};
