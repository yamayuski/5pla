import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「献血ルームの休憩」の演出データ。
 * interact 連鎖、zone 発火、人影 kk-hito / kk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenketsu-room-kyuukei-s8z-40w0",
  title: "献血ルームの休憩",
  intro: [
    "夜の献血ルーム。",
    "機械の低い振動。",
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
        { type: "subtitle", text: "献血のあとの休憩。ジュースを飲む。", duration: 5 },
        { type: "objective", text: "ドリンクコーナーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "drink", label: "ドリンクコーナーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "drink" }, volume: 0.6 },
        { type: "subtitle", text: "ドリンクコーナーの紙コップ。中身は、トマトジュース。と、書いてある。匂いが、違う。", duration: 5 },
        { type: "objective", text: "受付カウンターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uketsuke", label: "受付カウンターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "血液型の表。あなたの欄に、小さな、手書きのメモ。「おいしそう」。", duration: 5 },
        { type: "objective", text: "採血ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed", label: "採血ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "採血ベッドのチューブ。赤が、ベッドの上から、床へ、こちらへ、伸びる。", duration: 5 },
        { type: "objective", text: "血液型の表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hyou", label: "血液型の表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "hyou" }, volume: 0.6 },
        { type: "subtitle", text: "受付の呼び出しベル。「A型の方、お席へ」。あなたの、血液型。", duration: 5 },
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
        { type: "subtitle", text: "機械音。採血ベッドの、モーターが、動く。誰も、横になっていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "休憩ブースの奥の椅子に、うつむく人影。ジュースを、飲んでいる。ストローから、赤い液体が、逆流している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影の口が、あなたの腕に、吸いつく。細く、長い舌が、絆創膏の下を、探る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kk-hito2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ルームの自動ドアが、閉じる。照明が、赤みを、帯びる。ベッドの、全部のチューブが、こちらに、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "move", target: "kk-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "献血ルームの休憩",
          text: "「ご協力、ありがとうございました」\n翌朝、受付の献血記録に、あなたの名前。採血量の欄は、「全量」。",
        },
      ],
    })),
  ],
};
