import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「管制塔の夜間当直」の演出データ。
 * interact 連鎖、zone 発火、人影 kisho / kisho2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kansei-tower-zuoa",
  title: "管制塔の夜間当直",
  intro: [
    "夜の管制塔。",
    "遠くで、風の吹く音。",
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
        { type: "subtitle", text: "深夜の小さな空港。管制塔で、当直する。", duration: 5 },
        { type: "objective", text: "レーダーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "radar", label: "レーダーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "radar" }, volume: 0.6 },
        { type: "subtitle", text: "レーダーに、光点。ゆっくり、塔の方へ。高度は、ゼロ。地上を、走っている。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "musen4", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen4" }, volume: 0.6 },
        { type: "subtitle", text: "無線機の声。「着陸許可を、求む」。あなたの声と、同じ。", duration: 5 },
        { type: "objective", text: "風向計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kazamuki", label: "風向計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kazamuki" }, volume: 0.6 },
        { type: "subtitle", text: "風向計が、止まる。ずっと、同じ方向。窓の、真下を、指す。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado2", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mado2" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の滑走路灯が、一列に、点灯。塔へ向かう、光の道。", duration: 5 },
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
        { type: "subtitle", text: "無線機に、ノイズ。「こちら、ライト、接近中」。予定は、ゼロ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kisho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "管制卓の隣に、飛行服の人影。無線機のマイクに、顔を寄せ、あなたの現在位置を、静かに、報告している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kisho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kisho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kisho2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外、滑走路に、巨大な機影。エンジン音が、轟き、塔に向かって、真っ直ぐ、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kisho2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kisho2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レーダーの光点が、画面の中心に、重なる。つまり、この部屋の中。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kisho2", visible: true },
        { type: "move", target: "kisho2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kisho2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kisho2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kisho2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "管制塔の夜間当直",
          text: "「着陸、完了」\n翌朝、管制記録に、無い便の着陸が、残っていた。乗客の欄は、あなた一名だった。",
        },
      ],
    })),
  ],
};
