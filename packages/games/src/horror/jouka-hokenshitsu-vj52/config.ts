import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保健室の来室カード」の演出データ。
 * 来室カード karte3 → taijuu → curtain3 → kusuri3 の interact 連鎖、zone 発火のカーテン、人影 seito / seito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jouka-hokenshitsu-vj52",
  title: "保健室の来室カード",
  intro: [
    "放課後の保健室。",
    "遠くで、部活の掛け声が、途絶える。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.07, 0.065], density: 0.025 },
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
        { type: "subtitle", text: "放課後の保健室。来室カードを、整理する。", duration: 5 },
        { type: "objective", text: "来室カードを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "karte3", label: "来室カードを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "karte3" }, volume: 0.6 },
        { type: "subtitle", text: "今日の来室欄に、赤鉛筆の名前。在籍していない生徒だ。症状の欄は「見られている」。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "taijuu", label: "体重計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "taijuu" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、ひとりでに、振れる。乗っているのは、誰もいないはずの、空間。", duration: 5 },
        { type: "objective", text: "カーテンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "curtain3", label: "カーテンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "curtain3" }, volume: 0.6 },
        { type: "subtitle", text: "カーテンの裏のベッドに、人の形。体温計の電子音が、止まらない。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kusuri3", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kusuri3" }, volume: 0.6 },
        { type: "subtitle", text: "棚の薬瓶が、全て、こちらを向いてラベルを見せる。全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベッドのカーテンが、全部、一斉に、閉まる。中で、何かが、咳をする。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベッドの端に、制服の生徒が、背を向けて座る。体温計を、くわえたまま、いつまでも、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "カーテンの向こうの影が、起き上がる。体温計が、カーテンの下から、床を、転がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito2", visible: false },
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
        { type: "lights", group: "jh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "カーテンの全ての隙間から、青白い指が、覗く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito2", visible: true },
        { type: "move", target: "seito2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保健室の来室カード",
          text: "「ようすを、はなしてね」\n翌朝、保健室の来室カードの最後の行には、あなたの名前と、症状の欄に「ここにいる」と記されていた。",
        },
      ],
    })),
  ],
};
