import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「検疫所の体温スキャナ」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku3 / kyaku4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenekijo-ondo-6a3r",
  title: "検疫所の体温スキャナ",
  intro: [
    "夜の空港の検疫所。",
    "遠くで、搭乗アナウンス。",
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
        { type: "subtitle", text: "夜の空港。検疫所の機器を、点検する。", duration: 5 },
        { type: "objective", text: "サーモ画面を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "thermo", label: "サーモ画面を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "thermo" }, volume: 0.6 },
        { type: "subtitle", text: "サーモ画面に、赤い人影。自分の後ろに、立っている。振り向くと、誰もいない。", duration: 5 },
        { type: "objective", text: "検温ゲートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gate3", label: "検温ゲートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gate3" }, volume: 0.6 },
        { type: "subtitle", text: "検温ゲートの記録。今夜の通過者、一名。体温、三十七度。名前欄は、空白。", duration: 5 },
        { type: "objective", text: "問診票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monshin", label: "問診票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "monshin" }, volume: 0.6 },
        { type: "subtitle", text: "問診票の「症状」欄に、びっしりと、書き込み。「見られている」と。", duration: 5 },
        { type: "objective", text: "隔離室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakuri", label: "隔離室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kakuri" }, volume: 0.6 },
        { type: "subtitle", text: "隔離室の扉を、内側から、叩く音。数は、ゆっくり、増える。", duration: 5 },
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
        { type: "subtitle", text: "ゲートの警告音が、一度だけ、鳴る。通ったのは、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ゲートの向こうに、マスクの人影。サーモ画面では、真っ赤に光っているのに、肉眼では、真っ暗だ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゲートが、一斉に鳴り響く。画面が、赤一色に染まり、マスクの顔が、目の前に、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku4", visible: false },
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
        { type: "lights", group: "kq", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "隔離室の扉の鍵が、外れる音。内側から、ゆっくり、開いていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kq", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku4", visible: true },
        { type: "move", target: "kyaku4", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "検疫所の体温スキャナ",
          text: "「異常、ありません」\n翌朝、検疫所の記録に、帰国者が一名、追加されていた。氏名は、あなた。体温は、測定不能だった。",
        },
      ],
    })),
  ],
};
