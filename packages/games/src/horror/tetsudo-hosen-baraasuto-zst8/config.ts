import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「線路保守の夜間作業」の演出データ。
 * interact 連鎖、zone 発火、人影 tetsu-hito / tetsu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tetsudo-hosen-baraasuto-zst8",
  title: "線路保守の夜間作業",
  intro: [
    "終電後の線路脇。",
    "レールの、きしむ音。",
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
        { type: "subtitle", text: "終電後の線路。保守作業を、する。", duration: 5 },
        { type: "objective", text: "ツルハシを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsuruhashi", label: "ツルハシを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tsuruhashi" }, volume: 0.6 },
        { type: "subtitle", text: "作業日報の人数が、四名。詰所に、いるのは、三名分のヘルメット。", duration: 5 },
        { type: "objective", text: "信号炎管を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hikan", label: "信号炎管を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hikan" }, volume: 0.6 },
        { type: "subtitle", text: "信号炎管の赤い光が、線路の先に、並ぶ人影を、照らす。", duration: 5 },
        { type: "objective", text: "作業日報を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nippou", label: "作業日報を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "nippou" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、「そっちに、行く」。声は、あなたの声。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "musen", label: "無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "ツルハシが、窓の外で、バラストを、突く音。一定の、拍子で。", duration: 5 },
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
        { type: "subtitle", text: "レールが、ひとりでに、鳴った。ぴん、と、遠くから、振動が、来る。終電は、とうに、過ぎている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tetsu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "詰所の窓の外、線路の上に、ヘルメットの人影。列車が、来ていないのに、レールに、耳を、当てている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tetsu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tetsu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tetsu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "列車の轟音。ライトの中に、ヘルメットの影が、無数に、立ち上がり、詰所へ、走ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tetsu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tetsu-hito2", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "詰所の戸が、歪む。線路の先から、列車の、ライトが、近づく。レールは、詰所の床に、続いている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tetsu-hito2", visible: true },
        { type: "move", target: "tetsu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tetsu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tetsu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tetsu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "線路保守の夜間作業",
          text: "「ひいて、しまった」\n翌朝、保線の日報には、一名、行方不明と記された。線路脇に、あなたの、ヘルメットだけが、あった。",
        },
      ],
    })),
  ],
};
