import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「事務所のファクス」の演出データ。
 * interact 連鎖、zone 発火、人影 tenjou-k / tenjou-k2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bunsho-fax-yoru-c21m",
  title: "事務所のファクス",
  intro: [
    "夜の事務所。",
    "蛍光灯の、ちりちりという音。",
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
        { type: "subtitle", text: "夜の事務所。残業を、終わらせる。", duration: 5 },
        { type: "objective", text: "ファクスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fax", label: "ファクスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fax" }, volume: 0.6 },
        { type: "subtitle", text: "ファクスの画像。このオフィスを、天井から見た写真。机に、座る、あなた。", duration: 5 },
        { type: "objective", text: "コピー機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "copy", label: "コピー機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "copy" }, volume: 0.6 },
        { type: "subtitle", text: "コピー機が、動き出す。吐き出されるのは、あなたの後頭部の、写真ばかり。", duration: 5 },
        { type: "objective", text: "書類棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tana2", label: "書類棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana2" }, volume: 0.6 },
        { type: "subtitle", text: "書類棚の背表紙。全て、同じ題名。「今夜の記録」。中身は、今の、あなた。", duration: 5 },
        { type: "objective", text: "電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denwa2", label: "電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "denwa2" }, volume: 0.6 },
        { type: "subtitle", text: "電話が、鳴る。受話器から、自分の、咳の音。", duration: 5 },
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
        { type: "subtitle", text: "ファクスが、ぴー、と、鳴る。受信中の、表示。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenjou-k", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書類棚の上に、人影が、這いつくばっている。天井を、見上げる角度で、こちらを、見下ろしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tenjou-k", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tenjou-k", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tenjou-k2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井のパネルが、全て、外れる。無数の腕が、逆さに、垂れ下がり、あなたの頭を、掴みに来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tenjou-k2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tenjou-k2", visible: false },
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
        { type: "lights", group: "fx", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "事務所の照明が、一列ずつ、落ちていく。出口の前の灯りが、最後に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fx", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tenjou-k2", visible: true },
        { type: "move", target: "tenjou-k2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tenjou-k2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenjou-k2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenjou-k2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "事務所のファクス",
          text: "「送信完了」\n翌朝、事務所のファクスには、一枚、写真が残っていた。机に突っ伏す、あなたの背後に、立つ誰か。",
        },
      ],
    })),
  ],
};
