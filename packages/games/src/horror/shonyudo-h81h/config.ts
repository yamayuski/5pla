import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「順路の矢印」の演出データ。
 * 矢印 arrow-1〜3 を見た/見ない切り替え（字幕）、霧、人影 guide / diver。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shonyudo-h81h",
  title: "順路の矢印",
  intro: [
    "観光鍾乳洞。閉館後の順路を、懐中電灯で歩く。",
    "足元の矢印が、出口を示している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "閉館後の鍾乳洞。順路の矢印どおりに歩けば、出口だ。", duration: 5 },
        { type: "objective", text: "矢印に従って進む" },
      ],
    },
    {
      id: "a1",
      when: { type: "look", target: "arrow-1", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "矢印は右を指している。……さっきは、左だった気がする。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "a1-flip",
      when: { type: "lookAway", target: "arrow-1", minAngleDeg: 80 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "knock", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "guide", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "岩陰に、ガイドの制服。通り過ぎるあなたを、目で追っている。", duration: 4 },
        { type: "heartbeat", bpm: 85 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guide", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guide", visible: false },
      ],
    },
    {
      id: "a3",
      when: { type: "look", target: "arrow-3", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "三つ目の矢印は、来た道を指している。出口は、後ろ？ 奥？", duration: 5 },
        { type: "flicker", duration: 0.5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "fog",
      when: { type: "time", at: 130 },
      actions: [
        { type: "fog", density: 0.07, duration: 8 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "冷たい霧が足元から立ち上る。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 175 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "cave", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "水の音が、一歩ずつ、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cave", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "diver", visible: true },
        { type: "move", target: "diver", to: [0, 0, 9], duration: 8 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "diver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "diver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "順路の矢印",
          text: "翌朝、鍾乳洞の順路の矢印は、一つ残らず洞窟の奥を向いていた。\n奥の池の底には、あなたの靴が揃えて置かれていた。",
        },
      ],
    })),
  ],
};
