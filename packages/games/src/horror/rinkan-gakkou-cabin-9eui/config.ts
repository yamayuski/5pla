import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「林間学校のキャビン」の演出データ。
 * interact 連鎖、zone 発火、人影 rin-kodomo / rin-kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rinkan-gakkou-cabin-9eui",
  title: "林間学校のキャビン",
  intro: [
    "林間学校の夜。",
    "森の梟が、鳴く。",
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
        { type: "subtitle", text: "林間学校の夜。消灯を、確認する。", duration: 5 },
        { type: "objective", text: "二段ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bed", label: "二段ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "点呼表の名簿。名前の覚えがない子の名前が、すでに、チェックされている。", duration: 5 },
        { type: "objective", text: "点呼表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenko", label: "点呼表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenko" }, volume: 0.6 },
        { type: "subtitle", text: "靴が、一足、多い。小さくて、泥だらけで、古い、型の靴。", duration: 5 },
        { type: "objective", text: "懐中電灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "flash", label: "懐中電灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "flash" }, volume: 0.6 },
        { type: "subtitle", text: "懐中電灯で、ベッドを照らすと、一人だけ、影が、ない。", duration: 5 },
        { type: "objective", text: "子供たちの靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kutsu2", label: "子供たちの靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kutsu2" }, volume: 0.6 },
        { type: "subtitle", text: "誰かが、「おやすみ」と、言う。囁き声は、全員の中から、同時に。", duration: 5 },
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
        { type: "subtitle", text: "数える。十二人。もう一度。十三人。数えるたび、増える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rin-kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベッドの端、膝を抱えて、座る子供。他の子と、体操服の色が、違う。顔が、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rin-kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rin-kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rin-kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "二段ベッドの全ての布団が、めくれる。どの子も、顔がなく、一斉に、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rin-kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rin-kodomo2", visible: false },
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
        { type: "lights", group: "rg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "キャビンの戸が、風で、開かない。ベッドの上の子たちが、全員、こちらを、向いて、起き上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rin-kodomo2", visible: true },
        { type: "move", target: "rin-kodomo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rin-kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rin-kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rin-kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "林間学校のキャビン",
          text: "「いっしょに、ねよう」\n翌朝、点呼表に、あなたの名前が、子供の字で、書き加えられていた。",
        },
      ],
    })),
  ],
};
