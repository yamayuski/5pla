import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保線の夜間作業」の演出データ。
 * interact 連鎖、zone 発火、人影 hosenin / hosenin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hosen-yakan-6rxb",
  title: "保線の夜間作業",
  intro: [
    "終電後の線路。",
    "遠くで、警報機の余韻。",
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
        { type: "subtitle", text: "終電後の線路。保線の作業に、付き添う。", duration: 5 },
        { type: "objective", text: "レールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rail", label: "レールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rail" }, volume: 0.6 },
        { type: "subtitle", text: "レールを叩く音が、近づく。間隔が、あなたの足音と、揃っていく。", duration: 5 },
        { type: "objective", text: "工具台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kogudai", label: "工具台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kogudai" }, volume: 0.6 },
        { type: "subtitle", text: "工具台のハンマーが、一本、足りない。レールの上に、濡れた柄が、落ちている。", duration: 5 },
        { type: "objective", text: "信号を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shingo", label: "信号を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shingo" }, volume: 0.6 },
        { type: "subtitle", text: "信号が、青から、赤へ。誰もいない線路に、電車の接近を、知らせる。", duration: 5 },
        { type: "objective", text: "作業灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sagyoto", label: "作業灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sagyoto" }, volume: 0.6 },
        { type: "subtitle", text: "作業灯が、一つずつ、消える。闇の中に、光る、ヘルメットの反射。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、カン、カン、とレールを叩く音。作業員は、全員、ここにいるはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hosenin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "線路の先に、ヘルメットの人影。ハンマーで、レールを叩きながら、こちらへ、歩いてくる。足音は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hosenin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hosenin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hosenin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "信号が、全て、赤に変わる。線路の闇から、轟音とともに、無灯火の電車が、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hosenin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hosenin2", visible: false },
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
        { type: "lights", group: "hs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レールが、低く、鳴り出す。出口の前の踏切が、降りる。警報音が、止まらない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hosenin2", visible: true },
        { type: "move", target: "hosenin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hosenin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosenin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosenin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保線の夜間作業",
          text: "「列車、通過します」\n翌朝、レールの上に、あなたの作業靴が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
