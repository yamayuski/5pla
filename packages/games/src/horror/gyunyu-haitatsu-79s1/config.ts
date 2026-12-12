import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牛乳配達の空き瓶」の演出データ。
 * interact 連鎖、zone 発火、人影 bin-hito / bin-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gyunyu-haitatsu-79s1",
  title: "牛乳配達の空き瓶",
  intro: [
    "早朝の販売店。",
    "瓶の触れ合う音。",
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
        { type: "subtitle", text: "早朝の販売店。空き瓶を、回収する。", duration: 5 },
        { type: "objective", text: "瓶ケースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bin1", label: "瓶ケースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bin1" }, volume: 0.6 },
        { type: "subtitle", text: "台帳に、配達しなかった家が、一軒。「受取済み」の印。受取人の欄は、空欄。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "reizouko2", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reizouko2" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中の瓶が、全て、こちらに、ラベルを、向けている。", duration: 5 },
        { type: "objective", text: "配達カバンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaban", label: "配達カバンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaban" }, volume: 0.6 },
        { type: "subtitle", text: "空き瓶の底に、乾いた、爪。一本ずつ、全ての瓶に。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daicho3", label: "台帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "daicho3" }, volume: 0.6 },
        { type: "subtitle", text: "配達カバンの中から、とん、とん、と、内側から、叩く音。", duration: 5 },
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
        { type: "subtitle", text: "瓶の一本を、持ち上げる。ぷかり、と、中で何かが、浮いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bin-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "冷蔵庫の扉の陰、白い服の人影が、瓶を、胸に抱えて立っている。瓶の中身は、白く濁っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bin-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bin-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bin-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "冷蔵庫の扉が、全て開く。中の瓶が、一斉に、割れ、白い液体と一緒に、無数の手が、溢れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bin-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bin-hito2", visible: false },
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
        { type: "lights", group: "gh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷蔵庫室の扉が、霜で、凍りつく。空き瓶が、一斉に、中から、叩かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bin-hito2", visible: true },
        { type: "move", target: "bin-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bin-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bin-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bin-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牛乳配達の空き瓶",
          text: "「のんで」\n翌朝、あなたの家の玄関先に、牛乳が、一本、置かれていた。瓶の底に、白い髪が、沈んでいた。",
        },
      ],
    })),
  ],
};
