import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「点滴スタンドの回診」の演出データ。
 * スタンド stand-1〜4 の look 連鎖、ステーション counter、人影 patient / nurse、非常口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenteki-stand-fqae",
  title: "点滴スタンドの回診",
  intro: [
    "消灯後の病棟。夜勤の見回りが始まる。",
    "廊下の点滴スタンドの数を確認する。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.05, 0.07, 0.07], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "消灯後の病棟。夜勤の見回りで、廊下の点滴スタンドを数える。", duration: 5 },
        { type: "objective", text: "点滴スタンドを数える" },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "counter", label: "ステーションの記録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "counter" }, volume: 0.5 },
        { type: "subtitle", text: "本日使用中：三本。廊下のスタンドは……四本ある。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s2",
      when: { type: "look", target: "stand-4", maxAngleDeg: 25, maxDistance: 16 },
      requires: ["count"],
      actions: [
        { type: "subtitle", text: "四本目の袋だけ、ゆっくり揺れている。誰も触れていないのに。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "patient", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、スタンドを引いた患者。足音がしない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "patient", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "patient", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後で、キャスターの音が追い越していった。", duration: 5 },
      ],
    },
    {
      id: "s3",
      when: { type: "look", target: "stand-2", maxAngleDeg: 25, maxDistance: 10 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "さっきまで二本だった。いまは、通路の真ん中を塞ぐように、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "ward", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "ナースコールが、全室同時に鳴り響いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ward", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nurse", visible: true },
        { type: "move", target: "nurse", to: [0, 0, 13], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nurse", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "点滴スタンドの回診",
          text: "「お薬の時間ですよ」\n翌朝、四〇四号室のベッドには、まだ温かい点滴の針だけが残っていた。\nスタンドは、全部で四本だった。",
        },
      ],
    })),
  ],
};
