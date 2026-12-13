import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「竹細工の籠編み」の演出データ。
 * interact 連鎖、zone 発火、人影 take-oyaji / take-oyaji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takezaiku-kago-wfq7",
  title: "竹細工の籠編み",
  intro: [
    "夜の作業場。",
    "竹が、きし、と、鳴る。",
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
        { type: "subtitle", text: "夜の作業場。竹で、籠を、編む。", duration: 5 },
        { type: "objective", text: "編みかけの籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "編みかけの籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "注文書の寸法。「身の丈、一人分」。誰の寸法かは、書かれていない。", duration: 5 },
        { type: "objective", text: "竹ひごの束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "take", label: "竹ひごの束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "take" }, volume: 0.6 },
        { type: "subtitle", text: "竹ひごの束が、ひとりでに、一本、抜けて、籠に、入り込む。", duration: 5 },
        { type: "objective", text: "小刀を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kogatana", label: "小刀を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kogatana" }, volume: 0.6 },
        { type: "subtitle", text: "小刀の刃に、爪の欠片。誰かの指を、削いだ、跡。", duration: 5 },
        { type: "objective", text: "注文書を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chuumon", label: "注文書を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chuumon" }, volume: 0.6 },
        { type: "subtitle", text: "籠の目から、息が、漏れている。生暖かい。", duration: 5 },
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
        { type: "subtitle", text: "竹ひごを通すと、籠の目が、一つ、まばたきした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "take-oyaji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "編みかけの籠の向こう、背を向けた職人の人影。竹ひごを、自分の腕に、編み込んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "take-oyaji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "take-oyaji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "take-oyaji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "籠が、天井まで、膨らむ。目の間から、竹の指が、何十本も、伸びてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "take-oyaji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "take-oyaji2", visible: false },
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
        { type: "lights", group: "tz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "作業場の戸に、竹ひごが、網目のように、編み込まれる。出られない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "take-oyaji2", visible: true },
        { type: "move", target: "take-oyaji2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "take-oyaji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "take-oyaji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "take-oyaji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "竹細工の籠編み",
          text: "「ぴったり」\n翌朝、作業場に、できあがった籠が、一つ。中は、空だったが、人の形に、へこんでいた。",
        },
      ],
    })),
  ],
};
