import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「魚市場の競り前」の演出データ。
 * 魚箱 crate → scale → icer → podium の interact 連鎖、zone 発火の氷割れ、人影 buyer / fish、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "uoichiba-seri-79ta",
  title: "魚市場の競り前",
  intro: [
    "夜明け前の魚市場。",
    "排水の、流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.03, 0.05, 0.06], density: 0.016 },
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
        { type: "subtitle", text: "夜明け前の魚市場。競りの前に、魚箱を、並べ直す。", duration: 5 },
        { type: "objective", text: "魚箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "crate", label: "魚箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "crate" }, volume: 0.6 },
        { type: "subtitle", text: "魚箱の氷が、人の顔の形に溶けている。目の位置に、水が、溜まっている。", duration: 5 },
        { type: "objective", text: "秤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "scale", label: "秤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "scale" }, volume: 0.6 },
        { type: "subtitle", text: "秤の針が、載せていないのに、あなたの体重を、指す。", duration: 5 },
        { type: "objective", text: "氷室を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "icer", label: "氷室を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "icer" }, volume: 0.6 },
        { type: "subtitle", text: "氷室の扉が、内側から、冷たく、叩かれる。霜に、手の跡が、浮く。", duration: 5 },
        { type: "objective", text: "競り台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "podium", label: "競り台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "podium" }, volume: 0.6 },
        { type: "subtitle", text: "競り台の帳面。今朝の出品。「人間　一名、鮮度良好」。落札者の欄は、空白。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全部の魚箱の氷が、一斉に、割れる。濡れた足音が、床を、這う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "buyer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "競り場の端に、長靴の仲買人。帽子の下の顔が、凍って、白い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "buyer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "buyer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fish", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "氷室の扉が開く。氷まみれの人影が、跳ねるように、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fish", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fish", visible: false },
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
        { type: "lights", group: "market", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "競りの鐘が、遠くで、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "market", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fish", visible: true },
        { type: "move", target: "fish", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fish", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fish" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fish" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "魚市場の競り前",
          text: "「競り落とされました」\n翌朝、魚市場の最高値は、一番上等な箱に付いた。氷の中には、あなたの靴が、一足だけ、入っていた。",
        },
      ],
    })),
  ],
};
