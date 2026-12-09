import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「整骨院の施術ベッド」の演出データ。
 * ベッド bed-a/b / 骨格模型 skeleton の interact 連鎖、人影 patient / therapist、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seikotsu-in-x8rj",
  title: "整骨院の施術ベッド",
  intro: [
    "夜の整骨院。",
    "ベッド脇のカーテンが、かすかに揺れている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.07, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の整骨院。腰の痛みで、閉院間際に駆け込んだ。受付には、誰もいない。", duration: 5 },
        { type: "objective", text: "ベッドを確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bed-a", label: "ベッドを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bed-a" }, volume: 0.5 },
        { type: "subtitle", text: "奥のカーテンが、シャッと閉まった。カーテンの下に、素足が二本。", duration: 5 },
        { type: "objective", text: "次のベッドを見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "bed-b", label: "次のベッドを見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bed-b" }, volume: 0.6 },
        { type: "subtitle", text: "このカーテンも、閉まっていく。一台ずつ、あなたの方へ、近づいてくる。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "patient", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンの前に、患者着の人。うつむいて、順番を待っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "patient", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "patient", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "skeleton", label: "骨格模型を確かめる", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "skeleton" }, volume: 0.7 },
        { type: "subtitle", text: "骨格模型が、さっきと、逆を向いている。肋骨が、一本、足りない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "therapist", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥に、先生。「次の方、どうぞ」。受付の表示は、あなたの番号。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "t1-gone",
      when: { type: "lookAway", target: "therapist", minAngleDeg: 70 },
      requires: ["t1"],
      actions: [
        { type: "visible", target: "therapist", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "clinic", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "最後のカーテンが、閉まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "clinic", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "therapist", visible: true },
        { type: "move", target: "therapist", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "therapist", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "therapist" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "therapist" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "整骨院の施術ベッド",
          text: "「では、骨を、整えますね」\n翌朝、整骨院のカルテには、あなたの名前と、施術済みの日付が、これから先の一年ぶん、並んでいた。",
        },
      ],
    })),
  ],
};
