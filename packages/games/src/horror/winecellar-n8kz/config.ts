import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ワインセラー」の演出データ。
 * セラー灯 group cellar、奥の灯り group last、ラベル看板 b1〜b5（interact）、階段の扉 stairs-door、人影 s1 / s2 / keeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "winecellar-n8kz",
  title: "ワインセラー",
  intro: [
    "ペンションの地下ワインセラー。",
    "客に頼まれて、一番古い赤を、一本探しに来た。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.03, 0.02], density: 0.014 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ペンションの地下ワインセラー。客から頼まれた、一番古い赤を一本、探しに来た。", duration: 5 },
        { type: "objective", text: "ラベルの年号を順に確かめ、一番古い一本を探す" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "b1", label: "ラベルを確かめる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "1998。この棚は、整頓されている。……奥の方で、コルクの、抜ける音。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "b2", label: "ラベルを確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "2004。ラベルの端に、爪で引っかいたような、跡。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 65 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "棚の陰に、誰かが立っている。客だろうか。ペンションは、今夜は、貸し切りのはず。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "瓶が、一本、棚から転げ落ちた。割れずに、こちらへ転がってくる。", duration: 5 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "b3", label: "ラベルを確かめる", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "2011。……年号が、増えるたびに、瓶の中身が、赤から、黒く濁っていく。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "b4",
      when: { type: "interact", target: "b4", label: "ラベルを確かめる", maxDistance: 3 },
      requires: ["b3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "lights", group: "cellar", on: false },
        { type: "door", door: "stairs-door", state: "close" },
        { type: "door", door: "stairs-door", state: "lock" },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "2019。階段の扉が、閉まって、鍵がかかった。灯りが、落ちる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "一番奥の棚を確かめる" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 140 },
      unless: ["b4"],
      actions: [
        { type: "lights", group: "cellar", on: false },
        { type: "door", door: "stairs-door", state: "close" },
        { type: "door", door: "stairs-door", state: "lock" },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "subtitle", text: "階段の扉が、勝手に閉まった。灯りが、落ちる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b5",
      when: { type: "interact", target: "b5", label: "ラベルを確かめる", maxDistance: 3 },
      requiresAny: ["b4", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "last", on: true },
        { type: "visible", target: "keeper", visible: true },
        { type: "face", target: "keeper" },
        { type: "sound", sound: "whisper", at: { node: "keeper" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "2027。来年の年号。栓の湿った、新しい一本。……棚の奥から、手が、瓶を差し出している。", duration: 5 },
      ],
    },
    {
      id: "b5-auto",
      when: { type: "time", at: 205 },
      unless: ["b5", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "last", on: true },
        { type: "visible", target: "keeper", visible: true },
        { type: "face", target: "keeper" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "一番奥の棚に灯りが点いた。誰かが、瓶を持って立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["b5", "b5-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ワインセラー",
          text: "翌朝、ペンションの在庫台帳には、来年の年号の瓶が、一本、記録されていた。\n客の部屋は、空だった。昨夜の宿泊者は、あなた一人だった。",
        },
      ],
    })),
  ],
};
