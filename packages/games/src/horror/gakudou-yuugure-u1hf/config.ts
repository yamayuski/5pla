import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「放課後の学童保育」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo5 / kodomo6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudou-yuugure-u1hf",
  title: "放課後の学童保育",
  intro: [
    "夕暮れの学童保育室。",
    "遠くで、チャイムの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夕暮れの学童保育室。子どもを、待つ。", duration: 5 },
        { type: "objective", text: "お迎え表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "omukae", label: "お迎え表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "omukae" }, volume: 0.6 },
        { type: "subtitle", text: "お迎え表は、十一人。おやつは、十二人分。一人分が、減っている。", duration: 5 },
        { type: "objective", text: "ランドセル棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "randoseru", label: "ランドセル棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "randoseru" }, volume: 0.6 },
        { type: "subtitle", text: "棚のランドセルが、一つ、まだ、背負った形。名前の欄は、あなたの名前。", duration: 5 },
        { type: "objective", text: "おやつの皿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oyatsu", label: "おやつの皿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "oyatsu" }, volume: 0.6 },
        { type: "subtitle", text: "おやつの皿が、少し、前に、進んでいる。座っていない席の前に。", duration: 5 },
        { type: "objective", text: "本棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hondana", label: "本棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "本棚の絵本の最後に、鉛筆の落書き。「ずっと、まってた」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くのチャイムが、歪んで、鳴る。窓の外が、赤く、染まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、一人の子ども。壁を向いて、数を、数えている。「もういいかい」。声が、近づいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "部屋の窓が、全て、夕焼けに染まる。壁を向いていた子どもが、振り向く。顔は、あなたの、子供の頃の顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo6", visible: false },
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
        { type: "lights", group: "gy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "壁の方から、数を数える、子どもの声が、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo6", visible: true },
        { type: "move", target: "kodomo6", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "放課後の学童保育",
          text: "「もういいよ」\n翌朝、学童保育室のお迎え表に、一人、名前が増えていた。ランドセルは、三十年前の、あなたの、ものだった。",
        },
      ],
    })),
  ],
};
