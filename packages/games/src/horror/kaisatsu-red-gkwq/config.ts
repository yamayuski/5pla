import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自動改札の赤いランプ」の演出データ。
 * 改札 gate-1〜3 の interact 連鎖、人影 rider / staff、駅員室 office、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaisatsu-red-gkwq",
  title: "自動改札の赤いランプ",
  intro: [
    "始発前の駅のコンコース。照明だけが点いている。",
    "改札を通ってホームへ向かう。",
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
        { type: "subtitle", text: "始発前の駅。コンコースの改札は、なぜか動いている。", duration: 5 },
        { type: "objective", text: "改札を通る" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gate-2", label: "改札を通る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "gate-2" }, volume: 0.7 },
        { type: "subtitle", text: "ピンポーン。ドアが閉まった。残高の下の履歴に、知らない駅名が増えている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "g2",
      when: { type: "interact", target: "gate-1", label: "もう一度通る", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "gate-1" }, volume: 0.8 },
        { type: "subtitle", text: "ピンポーン。履歴の日付は、すべて明日以降。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "rider", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "改札の向こうに、人影。ゲートの内側ではなく、外側に立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "rider", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "rider", visible: false },
        { type: "sound", sound: "chime", at: { node: "gate-3" }, volume: 0.6 },
        { type: "subtitle", text: "三番ゲートが、誰も通っていないのに鳴った。", duration: 5 },
      ],
    },
    {
      id: "s1",
      when: { type: "look", target: "office", maxAngleDeg: 30, maxDistance: 10 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "staff", visible: true },
        { type: "subtitle", text: "駅員室の窓に、駅員。目が、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "staff", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "staff", visible: false },
        { type: "sound", sound: "knock", at: { node: "office" }, volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "concourse", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "「ご乗車ありがとうございました。残高が不足しています」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "concourse", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rider", visible: true },
        { type: "move", target: "rider", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rider", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自動改札の赤いランプ",
          text: "「お忘れ物は、ありませんか」\n翌朝、改札の乗降記録には、入場したきり出場していない一名の記録が増えていた。\n行き先の欄は、空白だった。",
        },
      ],
    })),
  ],
};
