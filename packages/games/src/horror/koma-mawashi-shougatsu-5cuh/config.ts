import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「独楽回しの輪」の演出データ。
 * interact 連鎖、zone 発火、人影 koma-kodomo / koma-kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koma-mawashi-shougatsu-5cuh",
  title: "独楽回しの輪",
  intro: [
    "正月の古い土間。",
    "独楽が、土間を、擦る。",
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
        { type: "subtitle", text: "正月の古い土間。一人で、独楽を、回す。", duration: 5 },
        { type: "objective", text: "独楽を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koma2", label: "独楽を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "koma2" }, volume: 0.6 },
        { type: "subtitle", text: "独楽の軸が、また、止まる。指す先に、さっきまで、なかった、小さな草履が、揃えてある。", duration: 5 },
        { type: "objective", text: "紐を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "himo", label: "紐を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "himo" }, volume: 0.6 },
        { type: "subtitle", text: "福引の箱の中、当たりの札が、全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "福引の箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fukubiki", label: "福引の箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukubiki" }, volume: 0.6 },
        { type: "subtitle", text: "紐が、独楽に、巻きつき、ひとりでに、ほどける。誰かが、引いている。", duration: 5 },
        { type: "objective", text: "注連飾りを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shimenawa", label: "注連飾りを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shimenawa" }, volume: 0.6 },
        { type: "subtitle", text: "注連飾りが、風もないのに、大きく、揺れる。", duration: 5 },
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
        { type: "subtitle", text: "独楽を回す。止まった軸が、土間の暗がりを、指した。そこに、小さな足音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "koma-kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土間の暗がりに、着物の子供。独楽を、じっと、見つめている。足が、地面から、少し、浮いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "koma-kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "koma-kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "koma-kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "独楽が、一斉に、無数に、回り出す。回転の中から、着物の子供たちが、一斉に、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "koma-kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "koma-kodomo2", visible: false },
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
        { type: "lights", group: "km2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "土間の戸が、固まって、動かない。独楽が、止まる。静寂の中、子供の笑い声。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "koma-kodomo2", visible: true },
        { type: "move", target: "koma-kodomo2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "koma-kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koma-kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koma-kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "独楽回しの輪",
          text: "「あそぼう、あそぼう」\n翌朝、土間の独楽は、止まっていた。軸は、あなたの、寝室の、方向を、指していた。",
        },
      ],
    })),
  ],
};
