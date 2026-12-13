import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「干し柿の軒先」の演出データ。
 * interact 連鎖、zone 発火、人影 hoshi-hito / hoshi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoshigaki-nokisaki-b6tw-6x2s",
  title: "干し柿の軒先",
  intro: [
    "山里の夜。",
    "縄の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "山里の民家。干し柿を、数える。", duration: 5 },
        { type: "objective", text: "干し柿の簾を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaki", label: "干し柿の簾を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kaki" }, volume: 0.6 },
        { type: "subtitle", text: "柿の数が、ひとつ減っている。減った場所に、濡れた、髪の毛。", duration: 5 },
        { type: "objective", text: "縄を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nawa", label: "縄を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "nawa" }, volume: 0.6 },
        { type: "subtitle", text: "縄に、新しい結び目。人の首を、通せる輪になっている。", duration: 5 },
        { type: "objective", text: "囲炉裏を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "irori", label: "囲炉裏を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "irori" }, volume: 0.6 },
        { type: "subtitle", text: "囲炉裏の灰に、小さな足跡。縁側へ、向かって、続いている。", duration: 5 },
        { type: "objective", text: "縁側の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "engawa", label: "縁側の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "engawa" }, volume: 0.6 },
        { type: "subtitle", text: "縁側の戸の向こうで、誰かが、柿を、ひとつ、噛んでいる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "軒先の方から、ぎし、と、縄が、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hoshi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "軒先の暗がり、柿の簾の陰。小柄な人影が、ぶら下がっている。ゆらゆらと、柿と同じ揺れ方で。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hoshi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hoshi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hoshi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "簾が、すべて、ばさり、と落ちる。人影が、縄ごと、あなたの目の前に、降りてきた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hoshi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hoshi-hito2", visible: false },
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
        { type: "lights", group: "hs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "土間の戸が、軒の縄で、ぎしり、と、縛られる。外から、柿を噛む音が、無数に、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hoshi-hito2", visible: true },
        { type: "move", target: "hoshi-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hoshi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "干し柿の軒先",
          text: "「ひとつ、たりないの」\n翌朝、干し柿の簾の端に、あなたの手袋が、縄で、くくられて、揺れていた。",
        },
      ],
    })),
  ],
};
