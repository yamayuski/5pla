import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「児童館の工作室」の演出データ。
 * 棚 nendo → hasami → egaki → suido の interact 連鎖、zone 発火の落下音、人影 nendo-ko / nendo-ko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jidou-kaikan-ura-ksb2",
  title: "児童館の工作室",
  intro: [
    "閉館後の児童館。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.065, 0.055], density: 0.025 },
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
        { type: "subtitle", text: "閉館後の児童館。工作室を、片付ける。", duration: 5 },
        { type: "objective", text: "粘土の棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nendo", label: "粘土の棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nendo" }, volume: 0.6 },
        { type: "subtitle", text: "棚の粘土人形が、昨日より、二体、多い。全員の顔に、指で、目が、開けてある。", duration: 5 },
        { type: "objective", text: "はさみを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hasami", label: "はさみを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hasami" }, volume: 0.6 },
        { type: "subtitle", text: "はさみ入れの中に、小さな指の、粘土。切断面から、赤い絵の具が、にじむ。", duration: 5 },
        { type: "objective", text: "絵を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "egaki", label: "絵を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "egaki" }, volume: 0.6 },
        { type: "subtitle", text: "子どもの絵。「せんせいと、あそんだ」。クレヨンの人物は、あなたの服の、色。", duration: 5 },
        { type: "objective", text: "水道を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suido", label: "水道を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suido" }, volume: 0.6 },
        { type: "subtitle", text: "水道から、粘土色の水が、ゆっくり、流れる。排水口に、人形の、小さな靴。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の粘土人形が、一斉に、棚から、落ちる。床で、跳ねる音が、続く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nendo-ko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、背の低い、粘土の人形。頭だけが、ゆっくり、こちらへ、向く。指の跡が、目の位置に、深く、残っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nendo-ko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nendo-ko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nendo-ko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水道の蛇口から、粘土色の水が、垂れる。粘土の塊が、膨らみ、人の形に、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nendo-ko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nendo-ko2", visible: false },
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
        { type: "lights", group: "jk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床を、ぺたぺたと、歩く足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nendo-ko2", visible: true },
        { type: "move", target: "nendo-ko2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nendo-ko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nendo-ko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nendo-ko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "児童館の工作室",
          text: "「あそぼう」\n翌朝、工作室の棚に、新しい粘土人形が一体。人形の顔は、あなたと同じで、目は指で、深く、開けられていた。",
        },
      ],
    })),
  ],
};
