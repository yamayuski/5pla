import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「露天風呂の湯気」の演出データ。
 * interact 連鎖、zone 発火、人影 onna / onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-rotenburo-yukemuri-pi8x",
  title: "露天風呂の湯気",
  intro: [
    "夜の露天風呂。",
    "遠くで、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の旅館の露天風呂。湯加減を、確かめる。", duration: 5 },
        { type: "objective", text: "湯舟を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yubune", label: "湯舟を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "yubune" }, volume: 0.6 },
        { type: "subtitle", text: "湯舟に、手を入れる。湯が、一瞬、ひどく冷たい。足元に、髪が、絡みつく。", duration: 5 },
        { type: "objective", text: "手桶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oke", label: "手桶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "手桶が、一つ、増えている。中に、濡れた櫛。", duration: 5 },
        { type: "objective", text: "岩の縁を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "iwa", label: "岩の縁を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "iwa" }, volume: 0.6 },
        { type: "subtitle", text: "岩の縁に、手形。湯舟の中から、掴んだ跡。", duration: 5 },
        { type: "objective", text: "脱衣所の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "datsui", label: "脱衣所の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "datsui" }, volume: 0.6 },
        { type: "subtitle", text: "湯気の向こうに、人の形。あなたと、同じ背丈。同じ髪型。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気が、ふっと、濃くなる。向こう岸が、見えなくなった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気の向こうに、長い髪の人影。湯舟に、半分、浸かり、こちらに、背を向け、髪を、梳いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯舟が、一気に、波打つ。湯気の中から、無数の長い髪が、あなたの足首に、巻きつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "onna2", visible: false },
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
        { type: "lights", group: "on", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "脱衣所の戸が、ぴしゃり、と閉まる。湯気が、濃くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "on", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "onna2", visible: true },
        { type: "move", target: "onna2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "露天風呂の湯気",
          text: "「ご一緒、しても？」\n翌朝、露天風呂の湯舟に、長い黒髪が、浮いていた。絡まった指輪には、あなたの名前が、彫られていた。",
        },
      ],
    })),
  ],
};
