import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「作業員宿舎の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin2 / sagyoin3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-tonneru-shujou-yjpx",
  title: "作業員宿舎の点呼",
  intro: [
    "夜の作業員宿舎。",
    "遠くで、重機の音。",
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
        { type: "subtitle", text: "夜の作業員宿舎。点呼を、取る。", duration: 5 },
        { type: "objective", text: "点呼表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenko2", label: "点呼表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenko2" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数が、一人、増える。筆跡は、あなたの字。", duration: 5 },
        { type: "objective", text: "作業着のロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "locker3", label: "作業着のロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "locker3" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの一つ。作業着が、泥だらけ。名札は、読めない。", duration: 5 },
        { type: "objective", text: "食堂のテーブルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shokudo2", label: "食堂のテーブルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shokudo2" }, volume: 0.6 },
        { type: "subtitle", text: "食堂の席が、一つ、埋まっている。湯気の立つ、飯。", duration: 5 },
        { type: "objective", text: "宿舎の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yado", label: "宿舎の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "yado" }, volume: 0.6 },
        { type: "subtitle", text: "宿舎の戸の外から、点呼の声。「二十三番」。返事が、あなたの声で、ある。", duration: 5 },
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
        { type: "subtitle", text: "食堂で、箸を置く音。一人、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テーブルの奥に、作業着の男。名簿に、載っていない。ヘルメットの下は、ただ、泥。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ロッカーの全ての扉が、一斉に、開く。泥まみれの作業員が、何人も、飛び出し、あなたを、押し倒す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin3", visible: false },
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
        { type: "lights", group: "kt2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "宿舎の戸が、外から、閉まる。点呼の声が、あなたの、名を、呼び続ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin3", visible: true },
        { type: "move", target: "sagyoin3", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "作業員宿舎の点呼",
          text: "「全員、そろいました」\n翌朝、宿舎の名簿に、あなたの名前。作業員番号、二十三番。",
        },
      ],
    })),
  ],
};
