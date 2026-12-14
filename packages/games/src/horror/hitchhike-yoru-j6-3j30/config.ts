import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ヒッチハイクの女」の演出データ。
 * interact 連鎖、zone 発火、人影 hh-hito / hh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hitchhike-yoru-j6-3j30",
  title: "ヒッチハイクの女",
  intro: [
    "雨の夜の車内。",
    "ワイパーの、単調な音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 2.5] },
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
        { type: "subtitle", text: "雨の夜道。ヒッチハイクの女を、乗せた。", duration: 5 },
        { type: "objective", text: "運転席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "unten", label: "運転席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "unten" }, volume: 0.6 },
        { type: "subtitle", text: "ミラーに、助手席。誰も、いない。でも、座席が、濡れている。", duration: 5 },
        { type: "objective", text: "ミラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror", label: "ミラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "ワイパーが、一度、大きく、拭うたび、窓の外に、手の跡が、増えている。", duration: 5 },
        { type: "objective", text: "ワイパーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "wiper", label: "ワイパーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "wiper" }, volume: 0.6 },
        { type: "subtitle", text: "荷物が、動く。中から、爪で、ひっかく音。ゆっくり、一定の、リズム。", duration: 5 },
        { type: "objective", text: "荷物を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nimotsu", label: "荷物を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "nimotsu" }, volume: 0.6 },
        { type: "subtitle", text: "女の鼻歌。あなたの子守唄だ。幼い頃、母が、よく歌った、あの曲。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 2.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "「あなたの家、知ってる」。まだ、住所は、言っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "助手席の白いコートの女。窓の外を見たまま。窓ガラスに、顔が、映っていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "女が、ゆっくり、こちらを向く。濡れた髪の間に、顔の、あるべき場所が、ない。「着いたよ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hh-hito2", visible: false },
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
        { type: "lights", group: "hh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車が、勝手に、減速する。ドアが、ロック。道の先に、見慣れた、自宅が、見えてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hh-hito2", visible: true },
        { type: "move", target: "hh-hito2", to: [0.0, 0.0, 2.25], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ヒッチハイクの女",
          text: "「ありがとう。やっと、帰って、これた」\n翌朝、あなたの家の玄関。濡れた足跡が、中へ。靴箱に、女物の白い、コートがかかっていた。",
        },
      ],
    })),
  ],
};
