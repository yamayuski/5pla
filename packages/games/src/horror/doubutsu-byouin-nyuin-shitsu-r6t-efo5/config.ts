import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の入院室」の演出データ。
 * interact 連鎖、zone 発火、人影 db-hito / db-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsu-byouin-nyuin-shitsu-r6t-efo5",
  title: "動物病院の入院室",
  intro: [
    "夜の動物病院。",
    "小さな、爪の音。",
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
        { type: "subtitle", text: "夜の動物病院。点滴の確認当番。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "ケージを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの動物たち。吠えない。鳴かない。ただ、あなたの後ろを、じっと見て、震えている。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakari", label: "体重計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hakari" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、勝手に、振れる。誰も、乗っていない。数字は、あなたと同じ。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台の上に、爪痕。台の脚には、首輪。名札には、あなたの名前。", duration: 5 },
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
        { type: "sound", sound: "whisper", at: { node: "karte" }, volume: 0.6 },
        { type: "subtitle", text: "カルテ。「今夜の患者：あなた。症状：背後に、気配」。", duration: 5 },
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
        { type: "subtitle", text: "ケージの中の目が、いっせいに、動いた。全部、あなたの背後へ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "db-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの前にしゃがむ人影。小さな、鳴き声を、真似している。ケージの中は、空。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "db-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "db-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "db-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ケージの扉が、全部、開く。四つん這いの、人影が、犬のように、走り寄る。顔が、飼い主の、笑顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "db-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "db-hito2", visible: false },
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
        { type: "subtitle", text: "入院室の扉が、外から、鍵をかけられる。ケージの扉が、全部、きい、と開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "db-hito2", visible: true },
        { type: "move", target: "db-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "db-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "db-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "db-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の入院室",
          text: "「よしよし、いい子ね」\n翌朝、入院室のケージが、ひとつ増えていた。札には、あなたの名前と、『要観察』。中は、空だった。",
        },
      ],
    })),
  ],
};
