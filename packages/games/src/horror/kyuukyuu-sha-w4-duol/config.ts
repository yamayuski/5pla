import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「救急車の後部座席」の演出データ。
 * interact 連鎖、zone 発火、人影 ky-hito / ky-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuukyuu-sha-w4-duol",
  title: "救急車の後部座席",
  intro: [
    "深夜の道路。",
    "サイレン、無線のノイズ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 3.0] },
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
        { type: "subtitle", text: "深夜の搬送に同乗する。患者の様子を確認する。", duration: 5 },
        { type: "objective", text: "ストレッチャーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sutore", label: "ストレッチャーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sutore" }, volume: 0.6 },
        { type: "subtitle", text: "医療器具棚の器具が、一本ずつ、減っていく。", duration: 5 },
        { type: "objective", text: "医療器具棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "iryou", label: "医療器具棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "iryou" }, volume: 0.6 },
        { type: "subtitle", text: "無線機。「搬送先、変更。行き先、あなたの家」", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "酸素ボンベのメーターが、息遣いと、同じ速さで、動く。", duration: 5 },
        { type: "objective", text: "酸素ボンベを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sanso", label: "酸素ボンベを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sanso" }, volume: 0.6 },
        { type: "subtitle", text: "サイレンの音が、車内からも、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 3.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "患者の顔が、さっきと、違う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ky-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ストレッチャーの先、白い布を被った患者。布の下から、あなたを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ky-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ky-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ky-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "布が跳ね、患者が上体を起こす。口が耳まで裂け、あなたの名前を呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ky-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ky-hito2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "後部ドアに、外から、鍵がかかる。車が、止まらずに、加速する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ky-hito2", visible: true },
        { type: "move", target: "ky-hito2", to: [0.0, 0.0, 2.7], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ky-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ky-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ky-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "救急車の後部座席",
          text: "「到着しました」\n翌朝、救急隊が、無人の救急車で、ストレッチャーに、あなたの名札を、見つける。患者の欄に、あなたの名前。",
        },
      ],
    })),
  ],
};
