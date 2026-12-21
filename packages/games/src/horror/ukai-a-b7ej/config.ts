import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鵜飼い舟の篝火」の演出データ。
 * interact 連鎖、zone 発火、人影 uk-hito / uk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ukai-a-b7ej",
  title: "鵜飼い舟の篝火",
  intro: [
    "夜の川舟。",
    "水音、篝火の爆ぜる音。",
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
        { type: "subtitle", text: "鵜匠の見習い。夜の川に、舟を出す。", duration: 5 },
        { type: "objective", text: "篝火を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagaribi", label: "篝火を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kagaribi" }, volume: 0.6 },
        { type: "subtitle", text: "篝火が、ぱちと、爆ぜる。", duration: 5 },
        { type: "objective", text: "鵜籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ukago", label: "鵜籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "ukago" }, volume: 0.6 },
        { type: "subtitle", text: "鵜が、ぎゃあと、鳴く。", duration: 5 },
        { type: "objective", text: "手縄を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenawa", label: "手縄を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tenawa" }, volume: 0.6 },
        { type: "subtitle", text: "手縄が、ぎちと、軋む。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "舟底で、こつんと、音がする。", duration: 5 },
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
        { type: "subtitle", text: "鵜匠の帳面。今夜の鵜、八羽。首輪、九つ。九つ目に、あなたの名前の焼き印。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "uk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "舟の艫。蓑の人影が、手縄を握り、水面を向いたまま、九つ目の首輪を、あなたの首の高さに、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "uk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "uk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "uk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "篝火が、爆ぜ、蓑の人影が、手縄を、あなたの首に、素早く、巻き付ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "uk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "uk-hito2", visible: false },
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
        { type: "lights", group: "uk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "舟の縁が、岸から離れる。篝火が、艫から順に、小さくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "uk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "uk-hito2", visible: true },
        { type: "move", target: "uk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "uk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鵜飼い舟の篝火",
          text: "「九羽目」\n翌朝、鵜籠の中に、首輪をつけたあなたの帽子が、ひとつ。",
        },
      ],
    })),
  ],
};
