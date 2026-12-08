import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「降車ボタン」の演出データ。
 * 降車ボタン btn-1〜3（表示のみ）、前扉 front-door の開閉、人影 rider の移動。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakou-bus-ifdh",
  title: "降車ボタン",
  intro: [
    "深夜バスの一番前の席。窓の外は真っ暗。",
    "降りる停留所まで、あと少し。",
  ],
  spawn: { position: [0, 1.4, 1.4], lookAt: [0, 1.3, 10] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.06,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終バスは、あなた一人だけ。運転手の顔は見えない。", duration: 5 },
        { type: "objective", text: "降りる停留所を待つ" },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "subtitle", text: "ピンポン。「次、停まります」誰も押していない後部のボタンが点いた。", duration: 5 },
        { type: "heartbeat", bpm: 75 },
      ],
    },
    {
      id: "b1-open",
      when: { type: "time", at: 48 },
      requires: ["b1"],
      actions: [
        { type: "door", door: "front-door", state: "open" },
        { type: "sound", sound: "step", at: "player", volume: 0.5 },
        { type: "subtitle", text: "扉が開く。誰もいない停留所。乗り込む足音が、あなたの横を通り過ぎた。", duration: 5 },
        { type: "heartbeat", bpm: 85 },
      ],
    },
    {
      id: "b1-close",
      when: { type: "time", at: 60 },
      requires: ["b1-open"],
      actions: [
        { type: "door", door: "front-door", state: "close" },
      ],
    },
    {
      id: "b2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピンポン。二つ目。足音は、後ろの座席へ向かっていく。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "rider-show",
      when: { type: "look", target: "rider", maxAngleDeg: 30, maxDistance: 16 },
      requires: ["b2"],
      actions: [
        { type: "visible", target: "rider", visible: true },
        { type: "subtitle", text: "最後尾の座席に、人影が座っている。下を向いたまま。", duration: 5 },
      ],
    },
    {
      id: "rider-gone",
      when: { type: "lookAway", target: "rider", minAngleDeg: 70 },
      requires: ["rider-show"],
      actions: [
        { type: "visible", target: "rider", visible: false },
        { type: "sound", sound: "creak", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b3",
      when: { type: "time", at: 145 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.8 },
        { type: "subtitle", text: "ピンポン。三つ目。運転席から声。「次は、終点です」", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 180 },
      actions: [
        { type: "door", door: "front-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "front-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "bus", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bus", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rider", visible: true },
        { type: "move", target: "rider", to: [0, 0, 8.5], duration: 6 },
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
          title: "降車ボタン",
          text: "「終点です。お忘れ物のないように」\n翌朝、車庫に入ったバスの整理券入れに、整理券が一枚だけ残っていた。\n番号は、乗ったはずのない人数分、増えていた。",
        },
      ],
    })),
  ],
};
