import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「福笑いの座敷」の演出データ。
 * interact 連鎖、zone 発火、人影 fuku-obaa / fuku-obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fukuwarai-zashiki-f41z",
  title: "福笑いの座敷",
  intro: [
    "正月の座敷。",
    "畳が、ぎし、と、鳴る。",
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
        { type: "subtitle", text: "正月の座敷。福笑いに、興じる。", duration: 5 },
        { type: "objective", text: "福笑いの盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fukuwarai", label: "福笑いの盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuwarai" }, volume: 0.6 },
        { type: "subtitle", text: "口のパーツを置く。口角が、持ち上がる。置いた位置より、ずっと、耳に近い。", duration: 5 },
        { type: "objective", text: "目のパーツを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "me", label: "目のパーツを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "me" }, volume: 0.6 },
        { type: "subtitle", text: "年賀状の山。宛名は全て、あなた。差出人は、全て、同じ、祖母。", duration: 5 },
        { type: "objective", text: "口のパーツを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kuchi", label: "口のパーツを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kuchi" }, volume: 0.6 },
        { type: "subtitle", text: "福笑いの顔が、盤の上で、横を向く。あなたの、背後を、見ている。", duration: 5 },
        { type: "objective", text: "年賀状の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nenga", label: "年賀状の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "nenga" }, volume: 0.6 },
        { type: "subtitle", text: "座敷の襖が、一枚、少しだけ、開く。隙間から、片目が、覗く。", duration: 5 },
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
        { type: "subtitle", text: "目を置いた。顔の、目が、ぱち、と、一度、瞬いた。盤の上で。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fuku-obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座敷の襖の前、目の位置が、ずれた、祖母の人影。口の位置も、鼻の位置も、おかしい。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fuku-obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fuku-obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fuku-obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "畳の福笑いが、巨大化する。ずれた目と口が、座敷いっぱいに、散らばり、一斉に、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fuku-obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fuku-obaa2", visible: false },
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
        { type: "lights", group: "fw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "座敷の襖が、すべて、閉まる。畳の上の福笑いの顔が、ぐにゃり、と、歪む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fuku-obaa2", visible: true },
        { type: "move", target: "fuku-obaa2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fuku-obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fuku-obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fuku-obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "福笑いの座敷",
          text: "「あたったね」\n翌朝、座敷の畳の上に、福笑いの盤。どれも、あなたの顔のパーツで、できていた。",
        },
      ],
    })),
  ],
};
