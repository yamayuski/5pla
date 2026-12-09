import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「全員参加の会議室」の演出データ。
 * スクリーン screen-1〜3 の差し替え、椅子 chair-n の move、入口 exit-door、人影 chair-man。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigi-slide-hgxj",
  title: "全員参加の会議室",
  intro: [
    "貸し会議室。予約した覚えはないのに、鍵が開いていた。",
    "スクリーンが点いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "予約した覚えのない会議室。スクリーンには『本日の議題』。", duration: 5 },
        { type: "objective", text: "スクリーンを確認する" },
      ],
    },
    {
      id: "s2",
      when: { type: "look", target: "screen-1", maxAngleDeg: 30, maxDistance: 9 },
      requires: ["intro"],
      actions: [
        { type: "visible", target: "screen-1", visible: false },
        { type: "visible", target: "screen-2", visible: true },
        { type: "sound", sound: "rattle", at: { node: "screen-1" }, volume: 0.4 },
        { type: "subtitle", text: "スライドが勝手に進んだ。出席者は五名。この部屋には誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "c3",
      when: { type: "time", at: 95 },
      actions: [
        { type: "move", target: "chair-3", to: [-1.2, 0.45, 5.2], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "chair-3" }, volume: 0.6 },
        { type: "subtitle", text: "椅子が一つ、引かれた。誰かが座ったように、沈んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "c5",
      when: { type: "time", at: 135 },
      actions: [
        { type: "move", target: "chair-5", to: [1.2, 0.45, 6.4], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "chair-5" }, volume: 0.6 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s3",
      when: { type: "time", at: 170 },
      actions: [
        { type: "visible", target: "screen-2", visible: false },
        { type: "visible", target: "screen-3", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "mtg", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "出席者、六名。画面には自分の名前。『それでは、始めます』", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "cm",
      when: { type: "after", trigger: "s3", delay: 6 },
      actions: [
        { type: "lights", group: "mtg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chair-man", visible: true },
        { type: "move", target: "chair-man", to: [0, 0, 6.4], duration: 4 },
        { type: "heartbeat", bpm: 125 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chair-man", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["s3"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chair-man" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chair-man" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "全員参加の会議室",
          text: "「では、議事録は欠席者が書いてください」\n翌朝、清掃員は会議室の椅子が六脚すべて引かれているのを見つけた。\nうち一脚は、まだ温かかった。",
        },
      ],
    })),
  ],
};
