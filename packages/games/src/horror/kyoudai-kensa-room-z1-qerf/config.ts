import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工事現場の仮囲い」の演出データ。
 * interact 連鎖、zone 発火、人影 ky-hito / ky-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoudai-kensa-room-z1-qerf",
  title: "工事現場の仮囲い",
  intro: [
    "夜の工事現場。",
    "金槌を打つ、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "帰り道。工事現場の、仮囲いの前を、通る。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mado", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓から見る。穴に、家。二階の窓に、あなたの部屋と、同じカーテン。", duration: 5 },
        { type: "objective", text: "工事看板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanban", label: "工事看板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kanban" }, volume: 0.6 },
        { type: "subtitle", text: "カラーコーンが、一本ずつ、動き、あなたの足元を、囲んでいく。", duration: 5 },
        { type: "objective", text: "カラーコーンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cone", label: "カラーコーンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cone" }, volume: 0.6 },
        { type: "subtitle", text: "資材の影から、足音。コンクリート袋が、独りでに、積まれていく。", duration: 5 },
        { type: "objective", text: "資材を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shizai", label: "資材を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "shizai" }, volume: 0.6 },
        { type: "subtitle", text: "看板の「施主」の欄。あなたの名前。住所は、まだ、ない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "看板の「完成予定」の日付が、今日。昨日までは、基礎工事だった、はず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ky-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仮囲いの前、ヘルメットの人影。覗き窓に、顔を、くっつけ、中を、ずっと見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ky-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ky-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ky-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "仮囲いの板が、一枚、外れる。中から、ヘルメットの顔が、無数に、ぐい、と飛び出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ky-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ky-hito2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "現場の入口に、立入禁止のテープ。仮囲いの中から、金槌の音が、すべての方向から。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ky-hito2", visible: true },
        { type: "move", target: "ky-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ky-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ky-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ky-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工事現場の仮囲い",
          text: "「完成です。入居は、今夜から」\n翌朝、工事現場は、更地。仮囲いの内側の、地面に、あなたの形に、くぼんだ、コンクリート。",
        },
      ],
    })),
  ],
};
