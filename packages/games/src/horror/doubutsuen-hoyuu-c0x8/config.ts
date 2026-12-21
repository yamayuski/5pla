import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物園の夜間飼育舎」の演出データ。
 * 飼育日誌 shiiku → esazara → ori2 → dengen の interact 連鎖、zone 発火の格子の音、人影 kemono / kemono2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsuen-hoyuu-c0x8",
  title: "動物園の夜間飼育舎",
  intro: [
    "閉園後の動物園。",
    "遠くで、何かの鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.04, 0.03], density: 0.04 },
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
        { type: "subtitle", text: "閉園後の動物園。夜間の飼育舎を、巡回する。", duration: 5 },
        { type: "objective", text: "飼育日誌を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiiku", label: "飼育日誌を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiiku" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の今夜の頭数。「在舎　一」。どの檻にも、何もいない。数えているのは、誰。", duration: 5 },
        { type: "objective", text: "餌皿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "esazara", label: "餌皿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "esazara" }, volume: 0.6 },
        { type: "subtitle", text: "餌皿に、舐め跡。まだ濡れている。舌の幅は、人の、ものだ。", duration: 5 },
        { type: "objective", text: "檻を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ori2", label: "檻を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ori2" }, volume: 0.6 },
        { type: "subtitle", text: "檻の床に、引っ掻き傷。人の指の幅で、同じ言葉が、彫られている。「だして」。", duration: 5 },
        { type: "objective", text: "電源盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dengen", label: "電源盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dengen" }, volume: 0.6 },
        { type: "subtitle", text: "電源盤のブレーカーが、全て、落ちている。誰かが、檻の中から、落とした。", duration: 5 },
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
        { type: "subtitle", text: "飼育舎の奥から、檻の鉄格子を、爪で叩く音。全ての檻から、一斉に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kemono", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "檻の奥の闇に、二つの目。人の背丈の高さで、瞬きもなく、あなたの歩きに、合わせて、横に動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kemono", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kemono", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kemono2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "檻の扉が、内側から、そっと押し開かれる。暗がりから、四つん這いの人影が、床を、這い寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kemono2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kemono2", visible: false },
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
        { type: "lights", group: "dh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗闇の中の目が、一つ、増える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kemono2", visible: true },
        { type: "move", target: "kemono2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kemono2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kemono2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kemono2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物園の夜間飼育舎",
          text: "「だして」\n翌朝、夜間飼育舎の頭数の欄は「在舎　二」になっていた。二つ目の檻には、あなたの名札が掛かっていた。",
        },
      ],
    })),
  ],
};
