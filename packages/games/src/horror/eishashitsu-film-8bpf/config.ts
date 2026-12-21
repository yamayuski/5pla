import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「映写室の巻き戻し」の演出データ。
 * 映写機 eishaki → kan → makimodo → komado の interact 連鎖、zone 発火の光、人影 kyaku4 / eishashi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eishashitsu-film-8bpf",
  title: "映写室の巻き戻し",
  intro: [
    "閉館した名画座。",
    "遠くで、フィルムの、回る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4] },
  fog: { color: [0.06, 0.03, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "閉館した名画座の映写室。最後のフィルムを、巻き戻す。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "eishaki", label: "映写機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "eishaki" }, volume: 0.6 },
        { type: "subtitle", text: "映写機が、勝手に、回る。スクリーンに、この映写室が、映っている。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kan", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kan" }, volume: 0.6 },
        { type: "subtitle", text: "フィルム缶のラベル。「本日の上映：あなた」。上映時間は、残り、数分。", duration: 5 },
        { type: "objective", text: "巻き戻し機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "makimodo", label: "巻き戻し機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "makimodo" }, volume: 0.6 },
        { type: "subtitle", text: "巻き戻すほど、客席の人影が、前へ、詰める。最前列は、すぐ、小窓の下。", duration: 5 },
        { type: "objective", text: "小窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "komado", label: "小窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "komado" }, volume: 0.6 },
        { type: "subtitle", text: "小窓から、客席の全員が、こちらを見上げる。映写機の光が、あなたを、照らす。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "映写機の音が、大きくなる。部屋が、スクリーンの光に、白く、染まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku4", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小窓の向こう、客席の最前列に、人影が一列。全員、こちらを、振り返っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku4", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku4", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "eishashi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "映写機の光の中から、先代の映写技師。フィルムの切れ端を、腕に巻きつけ、にじり寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "eishashi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "eishashi", visible: false },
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
        { type: "lights", group: "ef", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "光の中から、フィルムを引きずる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ef", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "eishashi", visible: true },
        { type: "move", target: "eishashi", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "eishashi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eishashi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eishashi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "映写室の巻き戻し",
          text: "「本日、最終上映」\n翌朝、名画座の映写機に、新しいフィルムが、かかっていた。主演は、あなた。上映時間は、永遠、と記されていた。",
        },
      ],
    })),
  ],
};
