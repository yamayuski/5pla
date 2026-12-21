import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「台所の冷蔵庫」の演出データ。
 * interact 連鎖、zone 発火、人影 haha / haha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "daidokoro-oyasumi-o2ul",
  title: "台所の冷蔵庫",
  intro: [
    "夜の台所。",
    "遠くで、冷蔵庫の唸り。",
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
        { type: "subtitle", text: "夜の台所。水を飲みに来た。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reizouko3", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "reizouko3" }, volume: 0.6 },
        { type: "subtitle", text: "扉が、少し開いている。閉めても、しばらくすると、また、開く。", duration: 5 },
        { type: "objective", text: "流しを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nagashi", label: "流しを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagashi" }, volume: 0.6 },
        { type: "subtitle", text: "流しの水が、ぽたり、ぽたり。コップに、溜まった色は、赤い麦茶。", duration: 5 },
        { type: "objective", text: "食卓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shokutaku", label: "食卓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shokutaku" }, volume: 0.6 },
        { type: "subtitle", text: "食卓に、一人分の、夕飯。湯気が、立っている。作った覚えはない。", duration: 5 },
        { type: "objective", text: "勝手口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "katte", label: "勝手口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "katte" }, volume: 0.6 },
        { type: "subtitle", text: "勝手口の外から、誰かが、扉を、ゆっくり、叩く。三回、間をあけて。", duration: 5 },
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
        { type: "subtitle", text: "冷蔵庫の庫内灯が、ぽつ、と、点いた。扉は、閉まっているのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "勝手口の脇に、割烹着の人影。あなたの背に、静かに、麦茶を、差し出している。目はない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "冷蔵庫の扉が、全開になる。庫内の暗闇から、割烹着の腕が、無数に、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haha2", visible: false },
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
        { type: "lights", group: "dd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "台所の戸が、閉まる。冷蔵庫の唸りが、高くなる。庫内の暗闇が、こちらを向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haha2", visible: true },
        { type: "move", target: "haha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "台所の冷蔵庫",
          text: "「おかえり、おなかすいたでしょ」\n翌朝、冷蔵庫の中に、あなたの夕飯が、一人分、ラップされていた。",
        },
      ],
    })),
  ],
};
