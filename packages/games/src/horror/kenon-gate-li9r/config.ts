import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「検温ゲート」の演出データ。
 * 検温ゲート gate-unit の interact 連鎖、受付 desk、人影 guard / late、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenon-gate-li9r",
  title: "検温ゲート",
  intro: [
    "残業で、夜のオフィスビルに戻ってきた。",
    "夜間は検温ゲートを通らなければ入れない。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "残業で戻ったビル。夜間は、検温ゲートを通らないと入れない。", duration: 5 },
        { type: "objective", text: "検温ゲートを通る" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "gate-unit", label: "検温する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "gate-unit" }, volume: 0.6 },
        { type: "subtitle", text: "体温　34.0。「入館どうぞ」と、緑のランプ。", duration: 5 },
        { type: "objective", text: "もう一度測る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "gate-unit", label: "もう一度検温する", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "gate-unit" }, volume: 0.7 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "体温　29.1。「入館どうぞ」……ゲートが、笑ったように聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "guard", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "受付に警備員。ずっと同じ姿勢で、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guard", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guard", visible: false },
        { type: "sound", sound: "chime", at: { node: "gate-unit" }, volume: 0.5 },
        { type: "subtitle", text: "背後で、ゲートが誰かを検温する音。", duration: 5 },
      ],
    },
    {
      id: "desk",
      when: { type: "interact", target: "desk", label: "入館記録を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "desk" }, volume: 0.5 },
        { type: "subtitle", text: "今夜の入館者。あなたの名前の上に、もう一行、同じ名前。時刻は、十分前。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "lobby", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "「体温　0.0　入館どうぞ」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lobby", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "late", visible: true },
        { type: "move", target: "late", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "late", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "late" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "late" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "検温ゲート",
          text: "翌朝、ゲートの記録には「本日の入館者　二名」とあった。\n出館記録は、一名だけだった。",
        },
      ],
    })),
  ],
};
