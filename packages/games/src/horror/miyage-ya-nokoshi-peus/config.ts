import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅行のお土産袋」の演出データ。
 * interact 連鎖、zone 発火、人影 miyage / miyage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "miyage-ya-nokoshi-peus",
  title: "旅行のお土産袋",
  intro: [
    "旅先のホテル。",
    "遠くで、廊下の足音。",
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
        { type: "subtitle", text: "旅先のホテルの最終夜。お土産を、まとめる。", duration: 5 },
        { type: "objective", text: "お土産袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fukuro", label: "お土産袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro" }, volume: 0.6 },
        { type: "subtitle", text: "袋に、見覚えのない、人形。顔が、あなたに、似ていく。", duration: 5 },
        { type: "objective", text: "机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsukue2", label: "机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsukue2" }, volume: 0.6 },
        { type: "subtitle", text: "机の領収書。買ったのは、あなたの名前。店は、地図に、ない。", duration: 5 },
        { type: "objective", text: "クローゼットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "closet3", label: "クローゼットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "closet3" }, volume: 0.6 },
        { type: "subtitle", text: "クローゼットの中に、同じ袋が、積まれている。全て、口が、閉じている。", duration: 5 },
        { type: "objective", text: "バスルームの戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bath", label: "バスルームの戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "bath" }, volume: 0.6 },
        { type: "subtitle", text: "バスルームから、買い物の袋の音。誰かが、品を、選んでいる。", duration: 5 },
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
        { type: "subtitle", text: "袋が、ごそり、と、動いた。何かが、入った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "miyage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "バスルームの前に、袋を提げた、人影。あなたの旅行鞄を、勝手に、開け、品を、詰めている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "miyage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "miyage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "miyage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "袋の中身が、一斉に、飛び出す。人影が、顔の知らない、お土産の面をつけ、飛びかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "miyage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "miyage2", visible: false },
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
        { type: "lights", group: "my", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋のドアが、チェーンで、内側から、固定される。袋が、一つ、重く、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "my", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "miyage2", visible: true },
        { type: "move", target: "miyage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "miyage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miyage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miyage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅行のお土産袋",
          text: "「お土産、わすれてます」\n翌朝、あなたの家に、旅先から、荷物が、届いた。差出人は、あなた。",
        },
      ],
    })),
  ],
};
