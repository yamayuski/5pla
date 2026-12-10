import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「閉店後のパチンコ台の島」の演出データ。
 * 台の島 dai → keisuu → keihin → lamp5 の interact 連鎖、zone 発火のリーチ演出、人影 kyaku6 / kyaku7、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuten-pachinko-jh1g",
  title: "閉店後のパチンコ台の島",
  intro: [
    "閉店後のパチンコ店。",
    "遠くで、玉の、転がる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.035, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "閉店後のパチンコ店。台の玉数を、確認する。", duration: 5 },
        { type: "objective", text: "台の島を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dai", label: "台の島を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "dai" }, volume: 0.6 },
        { type: "subtitle", text: "液晶の大当たり演出。キャラクターの顔が、あなたの顔に、変わっている。", duration: 5 },
        { type: "objective", text: "玉計数機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keisuu", label: "玉計数機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keisuu" }, volume: 0.6 },
        { type: "subtitle", text: "計数機。「本日の収支：マイナス、一人分」。単位が、「人生」。", duration: 5 },
        { type: "objective", text: "景品カウンターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keihin", label: "景品カウンターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keihin" }, volume: 0.6 },
        { type: "subtitle", text: "景品カウンターの交換景品。全て、同じ。あなたの、私物が、並べられている。", duration: 5 },
        { type: "objective", text: "呼出ランプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lamp5", label: "呼出ランプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "lamp5" }, volume: 0.6 },
        { type: "subtitle", text: "呼出ランプが、赤く、点く。全台が、一斉に、「当たり」を、叫び始める。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全台のリーチ演出が、同時に、始まる。ホールの空気が、玉の音で、震える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku6", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "台の前に、客。打ち続けたまま、画面に、顔を、近づけている。背中が、液晶の光で、青い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku6", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku6", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku7", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "景品カウンターの奥から、玉に埋もれた人影。「当たり」と、うめき、玉を、こぼして近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku7", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku7", visible: false },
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
        { type: "lights", group: "pk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玉の洪水の音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku7", visible: true },
        { type: "move", target: "kyaku7", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku7", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku7" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku7" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "閉店後のパチンコ台の島",
          text: "「大当たり」\n翌朝、パチンコ台の液晶に、あなたの顔の、静止画が、表示されていた。台は、永久に、「確変中」だった。",
        },
      ],
    })),
  ],
};
