import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製茶工場の揉捻機」の演出データ。
 * interact 連鎖、zone 発火、人影 chamusume / chamusume2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seicha-juunenki-st90",
  title: "製茶工場の揉捻機",
  intro: [
    "夜の製茶工場。",
    "茶葉の、青い匂い。",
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
        { type: "subtitle", text: "夜の製茶工場。揉捻機を、洗浄する。", duration: 5 },
        { type: "objective", text: "揉捻機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "junen", label: "揉捻機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "junen" }, volume: 0.6 },
        { type: "subtitle", text: "揉捻機が、回っている。電源は、切れている。中の茶葉が、人の顔の形に、揉まれていく。", duration: 5 },
        { type: "objective", text: "乾燥機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kansouki", label: "乾燥機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kansouki" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥機の窓。熱風の中に、茶葉でできた、手形が、びっしり。", duration: 5 },
        { type: "objective", text: "茶葉の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chaba", label: "茶葉の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chaba" }, volume: 0.6 },
        { type: "subtitle", text: "茶葉の山が、少しずつ、高くなる。誰かが、その中で、息を、している。", duration: 5 },
        { type: "objective", text: "計量台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiryoudai", label: "計量台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keiryoudai" }, volume: 0.6 },
        { type: "subtitle", text: "計量台の針が、勝手に、振れる。載っているのは、あなたの、体重。", duration: 5 },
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
        { type: "subtitle", text: "機械の奥から、さらさら、と、茶葉の擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chamusume", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "茶葉の山の陰に、緑がかった人影。摘み子の装束。顔だけが、茶葉の、塊でできている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chamusume", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chamusume", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chamusume2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "茶葉の山が、爆発的に、膨らむ。無数の緑の腕が、一斉に、渦を巻いて、あなたを、巻き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chamusume2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chamusume2", visible: false },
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
        { type: "lights", group: "sc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機械が、一斉に、唸りを上げる。茶葉の渦が、床を、這って、出口を、覆う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chamusume2", visible: true },
        { type: "move", target: "chamusume2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chamusume2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chamusume2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chamusume2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製茶工場の揉捻機",
          text: "「いれて、あげる」\n翌朝、工場の新茶の缶が、一つ、増えていた。ラベルには、あなたの名前の、銘柄。",
        },
      ],
    })),
  ],
};
