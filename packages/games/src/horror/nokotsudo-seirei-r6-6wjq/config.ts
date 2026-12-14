import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「納骨堂のお参り」の演出データ。
 * interact 連鎖、zone 発火、人影 ns-hito / ns-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nokotsudo-seirei-r6-6wjq",
  title: "納骨堂のお参り",
  intro: [
    "夜の納骨堂。",
    "遠くで、壇が回る、低い、音。",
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
        { type: "subtitle", text: "祖母の命日。納骨堂で、カードをかざす。", duration: 5 },
        { type: "objective", text: "受付端末を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tanmatsu", label: "受付端末を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "壇が、また、回る。次の名前も、知らない。三代、さかのぼる。", duration: 5 },
        { type: "objective", text: "参拝壇を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dan", label: "参拝壇を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "dan" }, volume: 0.6 },
        { type: "subtitle", text: "線香に、火がついている。誰も、つけていないのに。", duration: 5 },
        { type: "objective", text: "線香立てを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senko", label: "線香立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "senko" }, volume: 0.6 },
        { type: "subtitle", text: "遺影の祖母が、あなたの、後ろを、見ている。", duration: 5 },
        { type: "objective", text: "遺影を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ei", label: "遺影を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "ei" }, volume: 0.6 },
        { type: "subtitle", text: "端末に表示。「お客様の壇　準備ができました」", duration: 5 },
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
        { type: "subtitle", text: "壇が回る音。出てきたのは、全く知らない、家名。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ns-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "参拝壇の前で、喪服の人影が、手を合わせている。頭が、ずっと、下がったまま。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ns-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ns-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ns-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壇の奥から、骨壺を抱いた喪服の人影が、這い出てくる。「そこは、わたしの」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ns-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ns-hito2", visible: false },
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
        { type: "lights", group: "ns", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "参拝ブースの扉が、閉まる。壇が、あなたを囲んで、一斉に、回り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ns", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ns-hito2", visible: true },
        { type: "move", target: "ns-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ns-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ns-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ns-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "納骨堂のお参り",
          text: "「ご参拝、ありがとうございました」\n翌朝、納骨堂の管理人が、新しい壇に、気づく。扉に、あなたの名前。中は、温かい。",
        },
      ],
    })),
  ],
};
