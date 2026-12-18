import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給気口の向こうの隣人」の演出データ。
 * interact 連鎖、zone 発火、人影 kh-hito / kh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuuki-h-w3-4vc9",
  title: "給気口の向こうの隣人",
  intro: [
    "古いアパート。",
    "壁の向こうの生活音、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜の自室。給気口から、声を、聞く。", duration: 5 },
        { type: "objective", text: "給気口を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyuuki", label: "給気口を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyuuki" }, volume: 0.6 },
        { type: "subtitle", text: "食卓の湯呑みが、勝手に、動く。", duration: 5 },
        { type: "objective", text: "食卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shokutaku", label: "食卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "shokutaku" }, volume: 0.6 },
        { type: "subtitle", text: "壁掛け時計が、隣の声と、同じ速さで、鳴る。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "壁を、内側から、爪で、なぞる音。", duration: 5 },
        { type: "objective", text: "壁掛け時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "壁掛け時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "隣の部屋で、あなたと同じ、咳払い。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣から、「いま、給気口を、見ました」と、聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの隙間から、細い指が、見えている。隣の部屋とつながっているはずのない、押入れの奥から。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの襖が、両側へ、弾け、暗闇から、隣人が、這い出し、あなたの顔の前まで、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kh-hito2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、勝手に、閉まる。部屋の灯りが、隣室の方向から、順に、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kh-hito2", visible: true },
        { type: "move", target: "kh-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給気口の向こうの隣人",
          text: "「こんばんは、いつも、聞いてます」\n翌朝、不動産屋の記録。隣室の入居者の欄に、あなたの名前。",
        },
      ],
    })),
  ],
};
