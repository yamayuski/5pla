import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石材工房の刻字」の演出データ。
 * 依頼書 order / ノミ chisel / 墓石 stone の interact 連鎖、人影 mourner / mason、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekizai-kokuji-v30f",
  title: "石材工房の刻字",
  intro: [
    "石材工房の夜。",
    "石粉の匂いと、冷えた石の肌が、あたりに満ちている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "石材工房の閉業前の最後の仕事。依頼書どおりに、墓石に戒名を彫る。", duration: 5 },
        { type: "objective", text: "依頼書を確かめる" },
      ],
    },
    {
      id: "o1",
      when: { type: "interact", target: "order", label: "依頼書を読む", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "order" }, volume: 0.5 },
        { type: "subtitle", text: "俗名の欄は、空白。ただ、末尾に、今日の日付と、「急ぎ」の判。", duration: 5 },
        { type: "objective", text: "ノミを取る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "chisel", label: "ノミを取る", maxDistance: 3 },
      requires: ["o1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chisel" }, volume: 0.6 },
        { type: "subtitle", text: "ノミを握った手が、自分の意思とは別に、動いた。石に、一画目。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "mourner", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仕上げ済みの墓石の間に、喪服の人。手を合わせたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "mourner", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "mourner", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stone", label: "刻んだ文字を読む", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stone" }, volume: 0.7 },
        { type: "subtitle", text: "彫られているのは、あなたの名前。……彫った覚えのない、右肩の、没年。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "ma1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "mason", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥に、石工。ノミを持ったまま、こちらに背中を、向けている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "ma1-gone",
      when: { type: "lookAway", target: "mason", minAngleDeg: 70 },
      requires: ["ma1"],
      actions: [
        { type: "visible", target: "mason", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "kobo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ノミの音が、背後で、一斉に鳴り始めた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kobo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mason", visible: true },
        { type: "move", target: "mason", to: [3, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mason", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mason" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mason" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石材工房の刻字",
          text: "「仕上がりました」\n翌朝、工房の出荷台帳には、あなたの名前の墓石が、納品先「ご本人様」として、記されていた。",
        },
      ],
    })),
  ],
};
