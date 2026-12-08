import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「点灯式」の演出データ。
 * 電飾 group il1〜il4、ツリーの星 group star、足元灯 group base、スイッチ看板 sw1〜sw4（interact）、人影 sh1〜sh4 / angel。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "illumination-b4vx",
  title: "点灯式",
  intro: [
    "駅前広場のイルミネーション点灯式。本番の前に、スイッチの点検を任された。",
    "並木の電飾は、まだ、消えている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 16] },
  fog: { color: [0.03, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "駅前のイルミネーション点灯式。本番の前に、段取りの確認を、一人で任された。", duration: 5 },
        { type: "objective", text: "電飾のスイッチを、①から順に入れる" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sw1", label: "スイッチを入れる", maxDistance: 3 },
      actions: [
        { type: "lights", group: "il1", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "①点灯。金色の電飾が、並木のトンネルを照らす。……光の下に、人影が一つ、ある。", duration: 5 },
        { type: "visible", target: "sh1", visible: true },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sw2", label: "スイッチを入れる", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "lights", group: "il2", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "visible", target: "sh2", visible: true },
        { type: "subtitle", text: "②点灯。青い電飾。……さっきの人影は、少し、近い。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "sh1-gone",
      when: { type: "lookAway", target: "sh1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "sh1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 70 },
      unless: ["s1"],
      actions: [
        { type: "lights", group: "il1", on: true },
        { type: "visible", target: "sh1", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "触れていないのに、金色の電飾が、ひとりでに点いた。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sw3", label: "スイッチを入れる", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "lights", group: "il3", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "visible", target: "sh3", visible: true },
        { type: "subtitle", text: "③点灯。桃色の電飾。点灯した順に、人影が、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "s4",
      when: { type: "interact", target: "sw4", label: "スイッチを入れる", maxDistance: 3 },
      requires: ["s3"],
      actions: [
        { type: "lights", group: "il4", on: true },
        { type: "lights", group: "base", on: false },
        { type: "visible", target: "sh4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "④点灯。白い電飾。……全ての影が、あなたの方を向いた。足元の灯りだけが、消える。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "face", target: "sh1" },
        { type: "face", target: "sh2" },
        { type: "face", target: "sh3" },
        { type: "face", target: "sh4" },
        { type: "objective", text: "ツリーを見に行く" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 150 },
      unless: ["s4"],
      actions: [
        { type: "lights", group: "base", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "足元の灯りが、消えた。電飾だけが、光っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "star",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "star", on: true },
        { type: "visible", target: "angel", visible: true },
        { type: "face", target: "angel" },
        { type: "sound", sound: "whisper", at: { node: "angel" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ツリーの星が、光った。ツリーの前に、白い服の人が、両手を広げて、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "angel", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["star"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "angel" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "angel" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "点灯式",
          text: "翌日の点灯式の動画には、あなたが一人で並木を歩き、四つの人影に囲まれる姿が、映っていた。\n人影は、どれも、電飾の下にだけ、映っていた。",
        },
      ],
    })),
  ],
};
