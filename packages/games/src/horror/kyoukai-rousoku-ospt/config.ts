import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「教会堂の燭台」の演出データ。
 * interact 連鎖、zone 発火、人影 shisai / shisai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukai-rousoku-ospt",
  title: "教会堂の燭台",
  intro: [
    "夜の教会。",
    "風に、鐘が、微かに鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の教会堂。燭台の火を消して、戸締まりをする。", duration: 5 },
        { type: "objective", text: "燭台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shokudai", label: "燭台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shokudai" }, volume: 0.6 },
        { type: "subtitle", text: "ろうそくを一本消すと、長椅子に、人影が、一つ、座っている。", duration: 5 },
        { type: "objective", text: "長椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "isu3", label: "長椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "isu3" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子の人影の数が、ろうそくの減った数と、同じ。全員、こちらを向いている。", duration: 5 },
        { type: "objective", text: "説教台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "setkyo", label: "説教台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "setkyo" }, volume: 0.6 },
        { type: "subtitle", text: "説教台の聖書が、開かれている。今夜の日付の頁に、あなたの名前が、朱書き。", duration: 5 },
        { type: "objective", text: "告解室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kokai", label: "告解室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kokai" }, volume: 0.6 },
        { type: "subtitle", text: "告解室の格子の向こうから、声。「あなたの罪を、聞こう」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ろうそくの炎が、一斉に、同じ方向へ、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shisai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "説教台の前に、黒い司祭服の人影。背を向けたまま、静かに、あなたの名前を、祈りに混ぜて唱える。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shisai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shisai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shisai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ステンドグラスが、内側から、砕け散る。司祭の人影が、振り返り、顔のない顔で、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shisai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shisai2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "最後の火が、揺れる。告解室の扉が、開き、礼拝堂の扉に、鍵が、掛かる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shisai2", visible: true },
        { type: "move", target: "shisai2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shisai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "教会堂の燭台",
          text: "「懺悔は、済みましたか」\n翌朝、告解室の中から、あなたの懺悔の声が、録音のように、繰り返し、聞こえていた。",
        },
      ],
    })),
  ],
};
