import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「足場解体の夜間作業」の演出データ。
 * interact 連鎖、zone 発火、人影 ashiba-hito / ashiba-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ashiba-kaitai-lcya",
  title: "足場解体の夜間作業",
  intro: [
    "深夜の工事現場。",
    "遠くで、金属が、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "深夜の工事現場。足場の解体に、取りかかる。", duration: 5 },
        { type: "objective", text: "資材置き場を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shizai", label: "資材置き場を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shizai" }, volume: 0.6 },
        { type: "subtitle", text: "安全掲示の「無災害　二百日」の数字が、「ゼロ」に、変わっている。", duration: 5 },
        { type: "objective", text: "仮設階段を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaidan2", label: "仮設階段を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaidan2" }, volume: 0.6 },
        { type: "subtitle", text: "資材置き場のヘルメットの数が、一つ、多い。名前欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "現場事務所を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jimusho", label: "現場事務所を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "jimusho" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の無線から、「落ちた、落ちた」と、繰り返す、声。", duration: 5 },
        { type: "objective", text: "安全掲示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "anzen", label: "安全掲示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "anzen" }, volume: 0.6 },
        { type: "subtitle", text: "仮設階段の段が、昇るたび、一段、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "上の足場で、クランプを、締める音。作業員は、あなた一人の、はず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ashiba-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足場の鉄パイプの間、ヘルメットの人影が、逆さまに、ぶら下がっている。顔が、こちらを、見る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ashiba-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ashiba-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ashiba-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足場が、一斉に、がしゃんと崩れる。パイプの隙間から、無数のヘルメットの人影が、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ashiba-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ashiba-hito2", visible: false },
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
        { type: "lights", group: "ab", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "足場の仮設階段が、下から、外される。ヘッドライトの光が、闇の中で、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ab", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ashiba-hito2", visible: true },
        { type: "move", target: "ashiba-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ashiba-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ashiba-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ashiba-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "足場解体の夜間作業",
          text: "「おちたよ」\n翌朝、現場の記録には、作業員、一名の、名前が、増えていた。ヘルメットは、足場の最上段に、置かれていた。",
        },
      ],
    })),
  ],
};
