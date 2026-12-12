import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工場の社員食堂」の演出データ。
 * interact 連鎖、zone 発火、人影 chubo-h / chubo-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokudou-zanpan-44rw",
  title: "工場の社員食堂",
  intro: [
    "夜の社員食堂。",
    "厨房の、湯の沸く音。",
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
        { type: "subtitle", text: "夜の社員食堂。配膳を、片づける。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenbaiki", label: "食券機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenbaiki" }, volume: 0.6 },
        { type: "subtitle", text: "食券の文字。「日替わり　あなた定食」。値段は、「命」と、印字されている。", duration: 5 },
        { type: "objective", text: "配膳台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haizen", label: "配膳台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "haizen" }, volume: 0.6 },
        { type: "subtitle", text: "配膳台に、盆が一つ。湯気の立つ、定食。箸が、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "大鍋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nabe", label: "大鍋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nabe" }, volume: 0.6 },
        { type: "subtitle", text: "大鍋の中を、お玉が、ぐるぐる、回る。誰も、握っていない。", duration: 5 },
        { type: "objective", text: "日替わり掲示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "menu", label: "日替わり掲示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menu" }, volume: 0.6 },
        { type: "subtitle", text: "日替わり掲示の文字が、書き換わる。「本日の肉　新鮮」。", duration: 5 },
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
        { type: "subtitle", text: "食券機が、ちん、と、一枚、吐き出す。誰も、押していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chubo-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "厨房の奥に、白い調理服の人影。大鍋を、かき混ぜながら、背を向けたまま、あなたを、呼んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chubo-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chubo-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chubo-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鍋の蓋が、跳ね飛ぶ。湯気の中から、調理服の人影が、巨大な、お玉を、振り上げる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chubo-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chubo-h2", visible: false },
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
        { type: "lights", group: "sd2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "食堂のシャッターが、厨房側から、降りてくる。出口が、狭まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chubo-h2", visible: true },
        { type: "move", target: "chubo-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chubo-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chubo-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chubo-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工場の社員食堂",
          text: "「いただきます」\n翌朝、食堂の日替わりに、新しい品が、一つ増えていた。名前は、あなたの苗字の定食だった。",
        },
      ],
    })),
  ],
};
