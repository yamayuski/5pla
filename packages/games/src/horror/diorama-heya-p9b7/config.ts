import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ジオラマの町」の演出データ。
 * interact 連鎖、zone 発火、人影 kyojin / kyojin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "diorama-heya-p9b7",
  title: "ジオラマの町",
  intro: [
    "模型室の夜。",
    "遠くで、小さな汽笛。",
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
        { type: "subtitle", text: "亡き祖父の模型室。ジオラマを、整理する。", duration: 5 },
        { type: "objective", text: "ジオラマを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "diorama", label: "ジオラマを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "diorama" }, volume: 0.6 },
        { type: "subtitle", text: "ジオラマの町に、新しい人形。道に、あなたと同じ服装。足元に、小さな影。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kontoro", label: "操作盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kontoro" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤のつまみが、ひとりでに、回る。模型の電車が、人形に、向かって、加速する。", duration: 5 },
        { type: "objective", text: "車両棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sharyo", label: "車両棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sharyo" }, volume: 0.6 },
        { type: "subtitle", text: "車両棚の列車の、窓の中。小さな顔が、全て、こちらを向いている。", duration: 5 },
        { type: "objective", text: "工作机を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kosaku", label: "工作机を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kosaku" }, volume: 0.6 },
        { type: "subtitle", text: "工作机のメモ。「この町の住人は、全員、元は、人間」。祖父の字。", duration: 5 },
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
        { type: "subtitle", text: "線路の上を、列車が、走る音。電源は、切ってあるはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyojin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ジオラマの向こうに、巨大な人影。顔だけが、町の屋根の高さで、あなたを、覗き込んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyojin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyojin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyojin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ジオラマが、部屋ごと、ひっくり返る。無数の指が、あなたを、つまみ上げようとする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyojin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyojin2", visible: false },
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
        { type: "lights", group: "dh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ジオラマの町の灯りが、全て、消える。部屋の灯りも、続いて、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyojin2", visible: true },
        { type: "move", target: "kyojin2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyojin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyojin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyojin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ジオラマの町",
          text: "「つまみ上げて、置いたよ」\n翌朝、ジオラマの駅前に、小さな人形が、一つ、増えていた。あなたの、背恰好だった。",
        },
      ],
    })),
  ],
};
