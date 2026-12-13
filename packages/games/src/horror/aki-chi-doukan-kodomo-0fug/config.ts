import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「空き地の土管」の演出データ。
 * interact 連鎖、zone 発火、人影 doukan-hito / doukan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "aki-chi-doukan-kodomo-0fug",
  title: "空き地の土管",
  intro: [
    "夕暮れの空き地。",
    "遠くの、遊び歌。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "取り壊しの前日。空き地の土管を、確かめる。", duration: 5 },
        { type: "objective", text: "土管を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dokan", label: "土管を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dokan" }, volume: 0.6 },
        { type: "subtitle", text: "土管の口に、小さな、靴。片方。濡れていないのに、泥だらけ。", duration: 5 },
        { type: "objective", text: "工事看板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanban", label: "工事看板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kanban" }, volume: 0.6 },
        { type: "subtitle", text: "看板の撤去日が、書き換わる。「昨日」。", duration: 5 },
        { type: "objective", text: "三角コーンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cone", label: "三角コーンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cone" }, volume: 0.6 },
        { type: "subtitle", text: "三角コーンが、一つずつ、土管の方を、向く。", duration: 5 },
        { type: "objective", text: "作業灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sagyou", label: "作業灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sagyou" }, volume: 0.6 },
        { type: "subtitle", text: "作業灯が、土管の中を、照らす。奥の、奥に、いくつもの、目。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土管の奥から、遊び歌。「とおりゃんせ」。続きの歌詞が、なかった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "doukan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土管の口に、子供の人影。膝を抱えて、座っている。靴が、片方、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "doukan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "doukan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "doukan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "土管が、揺れる。口から、手が、何十本も、這い出る。全員の、片方の靴が、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "doukan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "doukan-hito2", visible: false },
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
        { type: "lights", group: "ad", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "作業灯が、全て、消える。詰所の戸が、外から、押さえられ、土管の歌が、真後ろから、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ad", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "doukan-hito2", visible: true },
        { type: "move", target: "doukan-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "doukan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doukan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doukan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "空き地の土管",
          text: "「もう、いいよ」\n翌朝、取り壊し前の土管の奥に、あなたの靴が、片方だけ、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
