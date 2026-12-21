import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「引っ越し前夜の段ボール」の演出データ。
 * interact 連鎖、zone 発火、人影 hk-hito / hk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hikkoshi-danbo-ru-q2-tv9l",
  title: "引っ越し前夜の段ボール",
  intro: [
    "引っ越し前夜の部屋。",
    "テープを剥がす、遠い音。",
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
        { type: "subtitle", text: "引っ越し前夜。最後の段ボールを数える。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dan1", label: "段ボールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dan1" }, volume: 0.6 },
        { type: "subtitle", text: "新しい箱の側面。あなたの字で、「寝室」。あなたは、寝室を、まだ、梱包していない。", duration: 5 },
        { type: "objective", text: "食器棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shokki", label: "食器棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shokki" }, volume: 0.6 },
        { type: "subtitle", text: "食器棚の養生テープ。内側から、爪で、ひっかいた跡。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外。向かいの部屋にも、同じ段ボールが、積まれている。同じ数。同じ人影。", duration: 5 },
        { type: "objective", text: "見積書を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mitsumori", label: "見積書を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mitsumori" }, volume: 0.6 },
        { type: "subtitle", text: "見積書の備考欄。「作業員　一名追加（人数は、当日確認）」。", duration: 5 },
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
        { type: "subtitle", text: "数え直す。十二箱のはずが、十三箱。さっきまで、なかった一箱。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンのない窓の前、段ボールを抱えた人影。ガムテープを貼る音だけが、ずっと続いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、段ボールの蓋を開ける。中から、あなたと同じ顔が、いくつも、いっせいに、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hk-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関のドアが、段ボールで、内側から、塞がれる。箱の数が、二十、三十、と、増えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "move", target: "hk-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "引っ越し前夜の段ボール",
          text: "「お荷物、すべて、お預かりしました」\n翌朝、空になった部屋に、貼りかけのガムテープ。宛先は、あなたの新居。送り主は、あなた。",
        },
      ],
    })),
  ],
};
