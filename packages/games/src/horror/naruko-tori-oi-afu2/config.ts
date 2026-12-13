import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鳴子の田んぼ道」の演出データ。
 * interact 連鎖、zone 発火、人影 naruko-hito / naruko-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "naruko-tori-oi-afu2",
  title: "鳴子の田んぼ道",
  intro: [
    "夜の田んぼ道。",
    "乾いた鳴子の音。",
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
        { type: "subtitle", text: "夜の田んぼ道。鳴子の綱を、順に、引く。", duration: 5 },
        { type: "objective", text: "鳴子の綱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "naruko", label: "鳴子の綱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "naruko" }, volume: 0.6 },
        { type: "subtitle", text: "返事の鳴子の音が、田んぼから、あぜ道へ。もう、小屋のすぐ外。", duration: 5 },
        { type: "objective", text: "見張り台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yagura", label: "見張り台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yagura" }, volume: 0.6 },
        { type: "subtitle", text: "稲束が、一つ、倒れている。足跡は、ない。引きずった跡だけ。", duration: 5 },
        { type: "objective", text: "稲束を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ine", label: "稲束を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ine" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の火が、風もないのに、横に、流れる。小屋の方へ。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chochin2", label: "提灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "chochin2" }, volume: 0.6 },
        { type: "subtitle", text: "見張り台の板が、ぎしぎし、鳴る。誰かが、登っている重さ。", duration: 5 },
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
        { type: "subtitle", text: "綱を引くと、カラカラ、と、闇の奥で、返事の音。距離が、少しずつ、近い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "naruko-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の窓の外、稲束の列の向こう。腕を高く上げた、頭のない人影が、綱を引いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "naruko-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "naruko-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "naruko-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鳴子が、全方位から、一斉に鳴り響く。稲束の間から、首のない人影が、群れで、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "naruko-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "naruko-hito2", visible: false },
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
        { type: "lights", group: "nt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、外から、鳴子の綱で、固く、縛られた。鳴る音が、四方から、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "naruko-hito2", visible: true },
        { type: "move", target: "naruko-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "naruko-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "naruko-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "naruko-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鳴子の田んぼ道",
          text: "「だれが、ひいた」\n翌朝、田んぼ道の鳴子は、すべて、小屋の方へ、向けて、張られていた。",
        },
      ],
    })),
  ],
};
