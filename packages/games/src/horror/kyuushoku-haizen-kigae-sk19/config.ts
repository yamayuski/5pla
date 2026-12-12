import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給食当番の白衣」の演出データ。
 * interact 連鎖、zone 発火、人影 chourishi / chourishi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuushoku-haizen-kigae-sk19",
  title: "給食当番の白衣",
  intro: [
    "夜の給食室。",
    "遠くで、鍋の煮える音。",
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
        { type: "subtitle", text: "夜の学校の給食室。明日の配膳を、準備する。", duration: 5 },
        { type: "objective", text: "大鍋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oonabe", label: "大鍋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "oonabe" }, volume: 0.6 },
        { type: "subtitle", text: "大鍋の中身が、温かい。具が、全部、白い。かき混ぜると、髪の毛が絡む。", duration: 5 },
        { type: "objective", text: "白衣のハンガーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakui", label: "白衣のハンガーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hakui" }, volume: 0.6 },
        { type: "subtitle", text: "白衣が、一着、濡れている。名札は、あなたの苗字。", duration: 5 },
        { type: "objective", text: "配膳台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "haizen", label: "配膳台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "haizen" }, volume: 0.6 },
        { type: "subtitle", text: "配膳台の食器が、人数分より、一つ多い。全て、あなたの方に、向く。", duration: 5 },
        { type: "objective", text: "業務用冷蔵庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reizouko4", label: "業務用冷蔵庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "reizouko4" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中から、おたまの、音。ゆっくり、鍋を、混ぜている。", duration: 5 },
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
        { type: "subtitle", text: "大鍋の中で、ぐつ、と、何かが、煮えた音。火は、点いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chourishi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "冷蔵庫の前に、白衣の調理員。顔の部分に、マスクだけ。大鍋に、何かを、延々と、混ぜている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chourishi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chourishi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chourishi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "大鍋の蓋が、跳ね上がる。白衣の人影が、おたまを振りかぶり、煮えた何かを、浴びせに来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chourishi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chourishi2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "給食室の扉が、内側から、かかる。大鍋の火が、ひとりでに、強くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chourishi2", visible: true },
        { type: "move", target: "chourishi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chourishi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給食当番の白衣",
          text: "「いただきます」\n翌朝、給食の献立表に、あなたの名前が、一品、加えられていた。",
        },
      ],
    })),
  ],
};
