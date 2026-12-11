import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の入院室」の演出データ。
 * カルテ karute4 → cage3 → tenteki → shinsatsu の interact 連鎖、zone 発火のケージの扉、人影 kainushi / pet-kage、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pet-hospital-krc2",
  title: "動物病院の入院室",
  intro: [
    "夜間の動物病院。",
    "遠くで、犬の遠吠え。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.075, 0.07], density: 0.025 },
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
        { type: "subtitle", text: "夜間の動物病院。入院室の、様子を見る。", duration: 5 },
        { type: "objective", text: "カルテを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "karute4", label: "カルテを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "karute4" }, volume: 0.6 },
        { type: "subtitle", text: "入院カルテの最新欄。患者名、あなた。症状：「飼い主に、置いていかれた」。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cage3", label: "ケージを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cage3" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの名札が、全て、あなたの、あだ名。扉は、全て、内側から、引っ掻かれている。", duration: 5 },
        { type: "objective", text: "点滴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenteki", label: "点滴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tenteki" }, volume: 0.6 },
        { type: "subtitle", text: "点滴の滴下が、あなたの脈に、合わせて、速くなる。管の先は、空のケージ。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台の毛布が、わずかに膨らむ。誰かが、寝ている。寝息は、あなたの、息と同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの全ての扉が、一斉に、開く。鳴き声が、人の声に、変わる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kainushi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの陰に、飼い主らしい、人影。腕に、毛布で包んだ何かを、抱いている。毛布が、大きく、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kainushi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kainushi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "pet-kage", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "診察台の下から、四つん這いの何かが、這い出る。人の顔が、犬の体に、乗っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "pet-kage", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "pet-kage", visible: false },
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
        { type: "lights", group: "ph", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ケージの間の床を、爪の音が、這う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ph", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pet-kage", visible: true },
        { type: "move", target: "pet-kage", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pet-kage", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pet-kage" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pet-kage" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の入院室",
          text: "「置いていかないで」\n翌朝、入院室のケージが、一つ使われていた。名札は、あなたのあだ名で、飼い主の欄は、空白だった。",
        },
      ],
    })),
  ],
};
