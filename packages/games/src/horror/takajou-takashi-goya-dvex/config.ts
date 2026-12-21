import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鷹匠の小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 takajou / takajou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takajou-takashi-goya-dvex",
  title: "鷹匠の小屋",
  intro: [
    "夜の鷹匠の小屋。",
    "羽根の、擦れる音。",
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
        { type: "subtitle", text: "夜の鷹匠の小屋。鷹の世話を、する。", duration: 5 },
        { type: "objective", text: "止まり木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tomarigi", label: "止まり木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tomarigi" }, volume: 0.6 },
        { type: "subtitle", text: "止まり木の鷹が、全羽、首を、回す。ぐるり、と、後ろの、闇の方へ。", duration: 5 },
        { type: "objective", text: "革手袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tebukuro", label: "革手袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tebukuro" }, volume: 0.6 },
        { type: "subtitle", text: "革手袋が、湿っている。誰かが、ずっと、はめていた、体温。", duration: 5 },
        { type: "objective", text: "餌肉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "esaniku", label: "餌肉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esaniku" }, volume: 0.6 },
        { type: "subtitle", text: "餌肉が、減っている。減らしたのは、鷹ではない。歯形が、人の歯。", duration: 5 },
        { type: "objective", text: "鷹の鈴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suzu2", label: "鷹の鈴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "suzu2" }, volume: 0.6 },
        { type: "subtitle", text: "鷹の鈴が、勝手に、鳴る。数えるたび、あなたの背後の、鈴が、近づく。", duration: 5 },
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
        { type: "subtitle", text: "鷹が、羽根を、膨らませる。全羽が、あなたの背後を、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "takajou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の隅に、革手袋の人影。腕を、水平に、差し出し、鷹を、待つ姿勢。止まる鷹が、いない腕に、爪痕が、並ぶ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "takajou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "takajou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "takajou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての鷹が、一斉に、飛び立つ。鋭い爪が、あなたの顔へ、向かい、鷹匠の人影が、あなたの腕を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "takajou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "takajou2", visible: false },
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
        { type: "lights", group: "tk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、内側から、鷹の羽ばたきで、塞がれる。灯りが、一つずつ、翼で、消される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "takajou2", visible: true },
        { type: "move", target: "takajou2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "takajou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "takajou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "takajou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鷹匠の小屋",
          text: "「とって、こい」\n翌朝、鷹匠の腕に、新しい爪痕が、あった。あなたの腕にも、同じ、爪痕が、並んでいた。",
        },
      ],
    })),
  ],
};
