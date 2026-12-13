import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鏡開きの道場」の演出データ。
 * interact 連鎖、zone 発火、人影 kagami-monjin / kagami-monjin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kagami-biraki-dojo-bwne",
  title: "鏡開きの道場",
  intro: [
    "道場の夜。",
    "床の木が、きしむ。",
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
        { type: "subtitle", text: "道場の鏡開き。餅を割る。", duration: 5 },
        { type: "objective", text: "鏡餅を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "鏡餅を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "大鏡に、門下生が、六人。道場には、五人分の、竹刀しかない。", duration: 5 },
        { type: "objective", text: "木槌を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kizuchi", label: "木槌を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kizuchi" }, volume: 0.6 },
        { type: "subtitle", text: "木槌が、一人でに、床を、叩く。拍子を、とっているようだ。", duration: 5 },
        { type: "objective", text: "竹刀立てを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shinai", label: "竹刀立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinai" }, volume: 0.6 },
        { type: "subtitle", text: "竹刀立ての竹刀が、一本、勝手に、倒れる。面だけが、ころがる。", duration: 5 },
        { type: "objective", text: "神棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kamidana", label: "神棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kamidana" }, volume: 0.6 },
        { type: "subtitle", text: "神棚の鏡に、人影。参拝するように、こちらへ、頭を下げている。", duration: 5 },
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
        { type: "subtitle", text: "餅の割れ目から、ひび、が、鏡のように、走った。ひびの奥に、誰かの、目。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kagami-monjin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "稽古着の門下生が、一人、壁際で、正座。面を、付けたまま。面金の奥が、真っ暗。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kagami-monjin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kagami-monjin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kagami-monjin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "大鏡の中の門下生が、一斉に、面を取る。顔は、すべて、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kagami-monjin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kagami-monjin2", visible: false },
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
        { type: "lights", group: "kd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "道場の扉が、ばたん、と、閉まる。大鏡が、ひび割れ、無数のあなたが、こちらを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kagami-monjin2", visible: true },
        { type: "move", target: "kagami-monjin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kagami-monjin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagami-monjin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagami-monjin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鏡開きの道場",
          text: "「もう、いっぺん」\n翌朝、道場の鏡餅は、割れていなかった。かわりに、大鏡のひびの中に、あなたが、座っていた。",
        },
      ],
    })),
  ],
};
