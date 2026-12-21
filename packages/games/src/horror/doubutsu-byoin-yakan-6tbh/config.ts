import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の入院室」の演出データ。
 * interact 連鎖、zone 発火、人影 kai / kai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsu-byoin-yakan-6tbh",
  title: "動物病院の入院室",
  intro: [
    "夜の動物病院。",
    "どこかで、小さく、鳴き声。",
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
        { type: "subtitle", text: "夜の動物病院。入院室を、見回る。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "ケージを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの水皿が、減っている。皿の縁に、人間の指紋。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台の上に、毛が落ちている。長い、黒髪。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yakuhin", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "薬品棚の鎮静剤が、一本、空。注射器が、ケージの中から、転がり出る。", duration: 5 },
        { type: "objective", text: "カルテを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "karte", label: "カルテを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "karte" }, volume: 0.6 },
        { type: "subtitle", text: "カルテの診察欄。「患畜　あなた　症状　二足歩行」。", duration: 5 },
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
        { type: "subtitle", text: "どこかのケージで、爪が、カリカリと、金属を掻く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの前に、四つ足の影。犬にしては、背が高い。あなたの匂いを、嗅いでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージの扉が、一斉に開く。暗闇から、人の顔をした何かが、四つ足で、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kai2", visible: false },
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
        { type: "lights", group: "db", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ケージの扉が、一つずつ、勝手に、閉まる。出口の前に、影が、座り込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kai2", visible: true },
        { type: "move", target: "kai2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の入院室",
          text: "「ごはん、まだ？」\n翌朝、空のケージに、新しい札。患畜名は、あなた。",
        },
      ],
    })),
  ],
};
