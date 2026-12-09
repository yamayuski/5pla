import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「閉店後の海の家」の演出データ。
 * シャッター shutter / カウンター counter の interact 連鎖、人影 swimmer / inside、裏口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigan-hut-99g2",
  title: "閉店後の海の家",
  intro: [
    "シーズン終わりの海の家。",
    "波の音が、すぐそこまで来ている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.05, 0.06, 0.08], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "シーズンを終えた海の家。閉店作業で、最後に残った。波音が、近い。", duration: 5 },
        { type: "objective", text: "シャッターを確かめる" },
      ],
    },
    {
      id: "sh1",
      when: { type: "interact", target: "shutter", label: "シャッターを下ろす", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shutter" }, volume: 0.6 },
        { type: "subtitle", text: "ガラガラ。下ろしきる前に、砂浜に、濡れた足跡が見えた。入口のほうへ。", duration: 5 },
        { type: "objective", text: "カウンターを片づける" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "ct1",
      when: { type: "interact", target: "counter", label: "片づける", maxDistance: 3 },
      requires: ["sh1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "counter" }, volume: 0.6 },
        { type: "subtitle", text: "ラムネの瓶が、一本、濡れている。誰かが、いま、飲んだように。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "sw1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "swimmer", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "波打ち際に、人影。海のほうを向いて、立っている。濡れた髪から、水が落ちている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "sw1-gone",
      when: { type: "lookAway", target: "swimmer", minAngleDeg: 70 },
      requires: ["sw1"],
      actions: [
        { type: "visible", target: "swimmer", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "sh2",
      when: { type: "interact", target: "shutter", label: "半分、下ろす", maxDistance: 3 },
      requires: ["ct1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shutter" }, volume: 0.7 },
        { type: "subtitle", text: "下から、足元が見える。濡れた素足。さっきより、手前に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "in1",
      when: { type: "time", at: 138 },
      actions: [
        { type: "visible", target: "inside", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "店の隅で、水が、床に広がり続けている。誰かが、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "in1-gone",
      when: { type: "lookAway", target: "inside", minAngleDeg: 70 },
      requires: ["in1"],
      actions: [
        { type: "visible", target: "inside", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "hut", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "裏口の鍵が、外から、閉まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "inside", visible: true },
        { type: "move", target: "inside", to: [0.5, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "inside", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "閉店後の海の家",
          text: "「まだ、やってますか」\n翌朝、閉まっていたはずの海の家の床は、潮の匂いのする水で、一面、濡れていた。",
        },
      ],
    })),
  ],
};
