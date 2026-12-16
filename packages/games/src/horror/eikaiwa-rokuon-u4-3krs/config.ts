import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「英会話教室の録音」の演出データ。
 * interact 連鎖、zone 発火、人影 ek-hito / ek-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eikaiwa-rokuon-u4-3krs",
  title: "英会話教室の録音",
  intro: [
    "夜の教室。",
    "テープの、ヒスノイズ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "残業後の補習。誰もいない教室で、テープをかける。", duration: 5 },
        { type: "objective", text: "カセットデッキを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "deck", label: "カセットデッキを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "deck" }, volume: 0.6 },
        { type: "subtitle", text: "ホワイトボードに、赤い字。「Where are you?」", duration: 5 },
        { type: "objective", text: "教卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyotaku", label: "教卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kyotaku" }, volume: 0.6 },
        { type: "subtitle", text: "テープが、あなたの、背後の足音を、再現する。", duration: 5 },
        { type: "objective", text: "ホワイトボードを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "board", label: "ホワイトボードを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "board" }, volume: 0.6 },
        { type: "subtitle", text: "机の上のテキストが、全て、同じページで、開く。", duration: 5 },
        { type: "objective", text: "生徒の机を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsukue", label: "生徒の机を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "デッキの巻き戻しが、止まらない。声が、逆再生。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テープの会話に、あなたの、苗字が出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ek-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室の奥、スーツの人影。机に、突っ伏したまま、テープの声に、口を、合わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ek-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ek-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ek-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スーツの人影が、顔を上げる。口が、耳まで裂け、英語で、あなたの名を、呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ek-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ek-hito2", visible: false },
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
        { type: "lights", group: "ek", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "教室のドアが、外から、施錠される。テープの声が、一斉に、同じ文を、繰り返す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ek", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ek-hito2", visible: true },
        { type: "move", target: "ek-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ek-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ek-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ek-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "英会話教室の録音",
          text: "「Repeat after me」\n翌朝、教室の録音を再生する講師。テープの最後に、あなたの、悲鳴。",
        },
      ],
    })),
  ],
};
