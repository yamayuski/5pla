import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「二段ベッドの上」の演出データ。
 * ロッカー locker の interact、ベッド bunk-2 の look、人影 traveler-1/2 / ladder、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dorm-bunk-ub5x",
  title: "二段ベッドの上",
  intro: [
    "旅先のゲストハウス、八人部屋。",
    "消灯後。皆、もう寝ている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 7] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "旅先のゲストハウス、八人部屋。皆、もう寝ている。あなたは下段。", duration: 5 },
        { type: "objective", text: "荷物をしまう" },
      ],
    },
    {
      id: "lk",
      when: { type: "interact", target: "locker", label: "荷物をしまう", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "locker" }, volume: 0.5 },
        { type: "subtitle", text: "ロッカーは八つ。使用中の札が、九つ並んでいる。", duration: 5 },
        { type: "objective", text: "ベッドに入る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b1",
      when: { type: "look", target: "bunk-2", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["lk"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bunk-2" }, volume: 0.5 },
        { type: "subtitle", text: "向かいの上段から、梯子の軋み。降りる足音は、なかった。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "traveler-1", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "隣の上段の寝息。毛布の下の形が、人の形をしていない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "t1-gone",
      when: { type: "lookAway", target: "traveler-1", minAngleDeg: 70 },
      requires: ["t1"],
      actions: [
        { type: "visible", target: "traveler-1", visible: false },
        { type: "sound", sound: "creak", at: { node: "bunk-1" }, volume: 0.6 },
      ],
    },
    {
      id: "t2",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "traveler-2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "もう一人。こちらを向いて寝ている。目を開けている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "t2-gone",
      when: { type: "lookAway", target: "traveler-2", minAngleDeg: 70 },
      requires: ["t2"],
      actions: [
        { type: "visible", target: "traveler-2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "dorm", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "全部の梯子が、同時に、軋んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dorm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ladder", visible: true },
        { type: "move", target: "ladder", to: [0, 0, 3.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ladder", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ladder" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ladder" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "二段ベッドの上",
          text: "「ここ、私のベッド」\n翌朝、八つのベッドのうち使われていたのは七つ。\nあなたが寝ていた下段の上段に、まだ温かい窪みがあった。",
        },
      ],
    })),
  ],
};
