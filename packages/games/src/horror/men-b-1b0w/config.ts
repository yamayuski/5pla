import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製麺所の乾燥棚」の演出データ。
 * interact 連鎖、zone 発火、人影 mn-hito / mn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "men-b-1b0w",
  title: "製麺所の乾燥棚",
  intro: [
    "夜明け前の製麺所。",
    "機械の余熱、遠くの鶏の声。",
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
        { type: "subtitle", text: "早朝の仕込み。誰もいない製麺所の、明かりを灯す。", duration: 5 },
        { type: "objective", text: "乾燥棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kansou", label: "乾燥棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kansou" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥棚の麺が、さらりと、揺れる。", duration: 5 },
        { type: "objective", text: "製麺機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seimen", label: "製麺機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "seimen" }, volume: 0.6 },
        { type: "subtitle", text: "製麺機が、勝手に、ごとんと、回る。", duration: 5 },
        { type: "objective", text: "打ち台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uchidai", label: "打ち台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "uchidai" }, volume: 0.6 },
        { type: "subtitle", text: "打ち台を、粉の、足跡が、横切る。", duration: 5 },
        { type: "objective", text: "秤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hakari", label: "秤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hakari" }, volume: 0.6 },
        { type: "subtitle", text: "秤の皿が、からんと、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "秤の目盛り。「一人前」の針が、あなたの体重を、指している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥室の奥。前掛けの人影が、頭から、麺の束を、垂らして、あなたの方へ、顔を、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井から、麺の束が、滝のように落ち、前掛けの人影が、その中から、腕を、伸ばして、あなたを絡め取る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mn-hito2", visible: false },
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
        { type: "lights", group: "mn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "勝手口が、麺の束で、塞がれる。作業場の灯りが、乾燥室の側から、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mn-hito2", visible: true },
        { type: "move", target: "mn-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製麺所の乾燥棚",
          text: "「ご注文、承りました」\n翌朝、乾燥棚に、長い麺が、一本、あなたの髪の色で、吊るされている。",
        },
      ],
    })),
  ],
};
