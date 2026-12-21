import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工事現場の仮設エレベーター」の演出データ。
 * interact 連鎖、zone 発火、人影 kj-hito / kj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-c-rlg5",
  title: "工事現場の仮設エレベーター",
  intro: [
    "夜の建設現場。",
    "鉄骨の軋み、遠い風音。",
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
        { type: "subtitle", text: "夜間の警備。工事中のビルを、一階ずつ、見回る。", duration: 5 },
        { type: "objective", text: "エレベーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "elev", label: "エレベーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "elev" }, volume: 0.6 },
        { type: "subtitle", text: "エレベーターが、ひとりでに、ぴんと、鳴る。", duration: 5 },
        { type: "objective", text: "足場板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ashiba", label: "足場板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ashiba" }, volume: 0.6 },
        { type: "subtitle", text: "足場板が、頭上で、きしむ。", duration: 5 },
        { type: "objective", text: "ヘルメット棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "helmet", label: "ヘルメット棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "helmet" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメットが、棚から、一つ、落ちる。", duration: 5 },
        { type: "objective", text: "工程表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kotei", label: "工程表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kotei" }, volume: 0.6 },
        { type: "subtitle", text: "工程表が、風もなく、はためく。", duration: 5 },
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
        { type: "subtitle", text: "工程表の「完了予定」の欄。あなたの名前と、今夜の日付。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足場の突き当たり。作業着の人影が、ヘルメットなしで、立ち、あなたの方を、向かずに、手招きしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足場が揺れ、作業着の人影が、上階から、逆さまに、ぶら下がって、あなたの顔の前に、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kj-hito2", visible: false },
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
        { type: "lights", group: "kj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "資材搬入口に、シャッターが、降りる。投光器が、一台ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kj-hito2", visible: true },
        { type: "move", target: "kj-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工事現場の仮設エレベーター",
          text: "「定員、一名様」\n翌朝、仮設エレベーターの中に、あなたのヘルメットだけが、転がっている。",
        },
      ],
    })),
  ],
};
