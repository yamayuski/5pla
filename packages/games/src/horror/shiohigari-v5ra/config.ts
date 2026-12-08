import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「干潟」の演出データ。
 * 岸の灯り group shore、沖の灯り group far、潮 tide-water（フック raise で水面が上がる）、人影 w1〜w5 / big。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiohigari-v5ra",
  title: "干潟",
  intro: [
    "夜の干潟。潮干狩りの夜の部に、ひとりで参加した。",
    "満潮まで、まだ時間はあるはず。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 24] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.016 },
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
        { type: "subtitle", text: "夜の干潟。潮干狩りの、夜の部。……満潮まで、まだ、二時間あるはず。", duration: 5 },
        { type: "objective", text: "沖の岩場まで貝を探しに行く" },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "遠くの砂地に、誰かが立っている。貝を掘っているふうでもない。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w1-away",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w2", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "見えるのは、二人。……さっきより、少し、こちらに近い。", duration: 5 },
      ],
    },
    {
      id: "tide1",
      when: { type: "time", at: 90 },
      actions: [
        { type: "custom", name: "raise" },
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "fog", density: 0.05, duration: 6 },
        { type: "subtitle", text: "足元の砂が、湿ってきた。潮が、早すぎる。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "w3",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "w3", visible: true },
        { type: "visible", target: "w4", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "人が、四人に増えた。誰も岸を向いていない。全員、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "face", target: "w1" },
        { type: "face", target: "w2" },
        { type: "face", target: "w3" },
        { type: "face", target: "w4" },
      ],
    },
    {
      id: "cut",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "shore", on: false },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "岸の灯りが消えた。振り返ると、堤防の階段が、見えない。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "沖の灯りへ進む" },
      ],
    },
    {
      id: "far",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "far", on: true },
        { type: "visible", target: "w5", visible: true },
        { type: "visible", target: "w1", visible: false },
        { type: "visible", target: "w2", visible: false },
        { type: "visible", target: "w3", visible: false },
        { type: "visible", target: "w4", visible: false },
        { type: "visible", target: "big", visible: true },
        { type: "face", target: "big" },
        { type: "sound", sound: "breath", at: { node: "big" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "沖の灯りが点いた。立っていた人たちが、いなくなった。……灯りの下に、ひとり、大きな人影。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "big", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["far"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "big" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "big" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "干潟",
          text: "翌朝、干潟には、大人の足跡が一人分と、浅い穴が、二十個、残っていた。\n穴はすべて、人が立っていた場所と、同じ位置だった。",
        },
      ],
    })),
  ],
};
