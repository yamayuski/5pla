import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「キャンプ場のシャワー棟」の演出データ。
 * interact 連鎖、zone 発火、人影 nureta / nureta2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "camp-shower-sszd",
  title: "キャンプ場のシャワー棟",
  intro: [
    "夜のキャンプ場。",
    "遠くで、虫の声。",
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
        { type: "subtitle", text: "無人のキャンプ場。シャワー棟を、見回る。", duration: 5 },
        { type: "objective", text: "シャワー室を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shower", label: "シャワー室を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shower" }, volume: 0.6 },
        { type: "subtitle", text: "使用札は、「使用中」のまま。足元の水は、赤みを、帯びている。", duration: 5 },
        { type: "objective", text: "脱衣棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "datsui", label: "脱衣棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "datsui" }, volume: 0.6 },
        { type: "subtitle", text: "脱衣棚に、濡れた服。昨日、あなたが着ていたものと、同じ。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senmen2", label: "洗面台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "senmen2" }, volume: 0.6 },
        { type: "subtitle", text: "洗面台の鏡が、曇っている。指で、書かれた文字。「うしろ」。", duration: 5 },
        { type: "objective", text: "使用札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fuda3", label: "使用札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "fuda3" }, volume: 0.6 },
        { type: "subtitle", text: "水音が、止まる。静寂の中、カーテンの揺れる、音だけ。", duration: 5 },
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
        { type: "subtitle", text: "水音が、止まらない。カーテンの下の足元に、水たまりが、広がっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nureta", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "シャワー室のカーテンの陰に、ずぶ濡れの人影。水を滴らせたまま、あなたの足音に、合わせて、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nureta", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nureta", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nureta2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのシャワーが、一斉に噴き出す。真っ赤な水が、床を、満たしていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nureta2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nureta2", visible: false },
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
        { type: "lights", group: "cs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャワー棟の灯りが、一つずつ、消える。出口の扉が、湿気で、固く、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nureta2", visible: true },
        { type: "move", target: "nureta2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nureta2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nureta2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nureta2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "キャンプ場のシャワー棟",
          text: "「あったかい」\n翌朝、シャワー室に、あなたの靴と、折りたたまれた服が、揃っていた。水は、まだ、出ていた。",
        },
      ],
    })),
  ],
};
