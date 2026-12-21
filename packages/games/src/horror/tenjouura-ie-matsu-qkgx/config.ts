import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古民家の天井裏の鼠音」の演出データ。
 * 点検口 tenken9 → hashigo → butsudan → irori の interact 連鎖、zone 発火の駆け足、人影 obaa / obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenjouura-ie-matsu-qkgx",
  title: "古民家の天井裏の鼠音",
  intro: [
    "相続した古民家。",
    "梁が、時折、小さく、軋む。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.05, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "相続した古民家。天井裏の音を調べる。", duration: 5 },
        { type: "objective", text: "点検口を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenken9", label: "点検口を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "tenken9" }, volume: 0.6 },
        { type: "subtitle", text: "点検口の蓋を開ける。暗闇の奥から、足音が、四つ。そのうち三つは、軽い。", duration: 5 },
        { type: "objective", text: "梯子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hashigo", label: "梯子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "梯子の段に、小さな手形。上るほど、新しい。最上段は、濡れている。", duration: 5 },
        { type: "objective", text: "仏壇を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "butsudan", label: "仏壇を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "butsudan" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の位牌が、全て、裏返っている。裏に、あなたの名前と、没年の欄は、今日。", duration: 5 },
        { type: "objective", text: "囲炉裏を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "irori", label: "囲炉裏を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "irori" }, volume: 0.6 },
        { type: "subtitle", text: "囲炉裏の灰に、足跡。天井から、床へ、あなたの足元へ、続いている。", duration: 5 },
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
        { type: "subtitle", text: "天井裏の足音が、一斉に、走り出す。梁が、軋み、埃が、降る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "囲炉裏の向こうに、背を丸めた老婆の影。灰を、火箸で、ならしている。顔は、いつまでも、こちらを向かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井の点検口が開き、逆さまの長い腕が、垂れ下がる。そのまま、床へ降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "obaa2", visible: false },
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
        { type: "lights", group: "ko", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "点検口の暗闇から、何かが、あなたを、見下ろしている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ko", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "obaa2", visible: true },
        { type: "move", target: "obaa2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古民家の天井裏の鼠音",
          text: "「立入前に御清め」\n翌年の親族の集まりで、古民家の仏壇に、見覚えのない新しい位牌が、並んでいた。あなたの名前が、墨で、まだ、濡れていた。",
        },
      ],
    })),
  ],
};
