import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古民家の囲炉裏端」の演出データ。
 * 炭籠 sumi → irori → jizai → kamidana の interact 連鎖、zone 発火の青い火、人影 obaa2 / hinoko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kominka-irori-jdw3",
  title: "古民家の囲炉裏端",
  intro: [
    "山村の古民家。",
    "遠くで、薪の、爆ぜる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.045, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "民泊の古民家。囲炉裏に、炭を継ぐ。", duration: 5 },
        { type: "objective", text: "炭籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sumi", label: "炭籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sumi" }, volume: 0.6 },
        { type: "subtitle", text: "炭の下から、小さな、骨。炭と、同じ色に、焼けている。", duration: 5 },
        { type: "objective", text: "囲炉裏を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "irori", label: "囲炉裏を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "irori" }, volume: 0.6 },
        { type: "subtitle", text: "火を足す。天井の梁が、一本、きしむ。灰の上に、小さな足跡が、増える。", duration: 5 },
        { type: "objective", text: "自在鉤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jizai", label: "自在鉤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "jizai" }, volume: 0.6 },
        { type: "subtitle", text: "自在鉤の鉤が、ひとりでに、下がる。吊るされた鉄瓶から、人の声。", duration: 5 },
        { type: "objective", text: "神棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kamidana", label: "神棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kamidana" }, volume: 0.6 },
        { type: "subtitle", text: "神棚の榊が、枯れている。札には、あなたの名前と、「火の番」。", duration: 5 },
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
        { type: "subtitle", text: "囲炉裏の火が、青く燃え上がる。梁という梁が、一斉に、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "囲炉裏の向こうに、着物の老婆。炭を見つめ、口だけで、「足して」と、繰り返す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinoko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "梁の闇から、逆さに垂れ下がる人影。炭のような顔で、囲炉裏の火を、吸う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinoko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinoko", visible: false },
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
        { type: "lights", group: "ki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "天井の闇から、炭のにおいと、ずるずる這う音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinoko", visible: true },
        { type: "move", target: "hinoko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinoko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinoko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinoko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古民家の囲炉裏端",
          text: "「火は、絶やすな」\n翌朝、囲炉裏の灰の中に、あなたの眼鏡と、真新しい炭が、一つ、埋まっていた。炭の形は、人の指に、似ていた。",
        },
      ],
    })),
  ],
};
