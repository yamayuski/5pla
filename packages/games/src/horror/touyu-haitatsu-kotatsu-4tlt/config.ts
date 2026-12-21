import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯油配達の最終軒」の演出データ。
 * interact 連鎖、zone 発火、人影 touyu-hito / touyu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "touyu-haitatsu-kotatsu-4tlt",
  title: "灯油配達の最終軒",
  intro: [
    "雪の夜の土間。",
    "ストーブの音。",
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
        { type: "subtitle", text: "雪の夜。最後の家へ、灯油を届ける。", duration: 5 },
        { type: "objective", text: "灯油タンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tank", label: "灯油タンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの目盛りが、入れた量より、多く、減っている。底から、ごくん、と、音。", duration: 5 },
        { type: "objective", text: "ポンプを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pump", label: "ポンプを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプのホースが、脈打つように、震える。何かが、吸っている。", duration: 5 },
        { type: "objective", text: "伝票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denpyo", label: "伝票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の受取サインが、あなたの字で、「配達済」。時刻は、明朝。", duration: 5 },
        { type: "objective", text: "石油ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove", label: "石油ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、青から、赤へ。燃える匂いに、髪の毛の、焦げる匂い。", duration: 5 },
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
        { type: "subtitle", text: "家の奥から、返事。「ありがとう」。この家は、空き家のはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "touyu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石油ストーブの前に、半纏の人影。背を向けて、ポリタンクを、抱いている。ごくごく、と、喉が、鳴る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "touyu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "touyu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "touyu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ストーブの炎が、人の形に、立ち上がる。振り向いた顔は、煤と灯油で、黒く、どろりと、溶けている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "touyu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "touyu-hito2", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "土間の戸が、雪で、動かない。ストーブの火が、どんどん、大きくなる。奥の襖が、ひとりでに、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "touyu-hito2", visible: true },
        { type: "move", target: "touyu-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "touyu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "touyu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "touyu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯油配達の最終軒",
          text: "「あったかい、ね」\n翌朝、雪の中の空き家で、ストーブだけが、まだ、火を灯していた。灯油缶が、三つ、あなたの名前の、伝票つきで。",
        },
      ],
    })),
  ],
};
