import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「橋脚の点検通路」の演出データ。
 * interact 連鎖、zone 発火、人影 kyoukyaku-kage / kyoukyaku-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukyaku-tenken-v17y",
  title: "橋脚の点検通路",
  intro: [
    "夜の橋脚内部。",
    "頭上を、車が、通る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の橋脚。内部の点検に、入る。", duration: 5 },
        { type: "objective", text: "点検ハッチを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hatch", label: "点検ハッチを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "点検簿の前回記録。「壁の中から、ノック音。三回。」。インクは、新しい。", duration: 5 },
        { type: "objective", text: "配管を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haikan", label: "配管を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "haikan" }, volume: 0.6 },
        { type: "subtitle", text: "配管が、鳴る。水ではなく、人の囁き声が、中を、流れている。", duration: 5 },
        { type: "objective", text: "点検簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenken4", label: "点検簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tenken4" }, volume: 0.6 },
        { type: "subtitle", text: "排水口から、冷たい風と、一本の、長い髪の毛。", duration: 5 },
        { type: "objective", text: "排水口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haisuiko", label: "排水口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "haisuiko" }, volume: 0.6 },
        { type: "subtitle", text: "後ろの電灯が、一つ、消える。さっきより、近い位置で。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭上から、ごう、と、車の通過音。その後に、足音が、一つ、遅れて、続く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyoukyaku-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の先、電灯の届かない闇の中に、立ち尽くす人影。コンクリートに、溶け込んだように、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyoukyaku-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyoukyaku-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyoukyaku-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "通路の壁から、無数の、コンクリート色の腕が、生える。あなたを、壁へ、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyoukyaku-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyoukyaku-kage2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の出口側のライトが、全て、消える。壁の中から、ノックが、三回。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyoukyaku-kage2", visible: true },
        { type: "move", target: "kyoukyaku-kage2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyoukyaku-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyoukyaku-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyoukyaku-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "橋脚の点検通路",
          text: "「ここ、あなたの、かべ」\n翌朝、橋脚の点検で、壁面から、人の形の、空洞が、見つかった。中は、まだ、温かかった。",
        },
      ],
    })),
  ],
};
