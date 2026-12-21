import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「物流センターの仕分けライン」の演出データ。
 * interact 連鎖、zone 発火、人影 takuhai-hito / takuhai-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takuhai-sorting-conveyor-yakan-jdf4",
  title: "物流センターの仕分けライン",
  intro: [
    "夜の物流センター。",
    "コンベアの走行音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.5] },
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
        { type: "subtitle", text: "夜の物流センター。仕分け作業。", duration: 5 },
        { type: "objective", text: "コンベアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "belt", label: "コンベアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "belt" }, volume: 0.6 },
        { type: "subtitle", text: "流れてくる箱の宛名。全部、あなたの住所。差出人の欄は、全部、空白。", duration: 5 },
        { type: "objective", text: "荷札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nifuda", label: "荷札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "nifuda" }, volume: 0.6 },
        { type: "subtitle", text: "荷札のバーコードを、スキャン。画面に、「配達済み　あなた宅　先ほど」。", duration: 5 },
        { type: "objective", text: "スキャナを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "scanner", label: "スキャナを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "scanner" }, volume: 0.6 },
        { type: "subtitle", text: "スキャナが、勝手に、反応する。読み取った箱の重さは、あなたの体重。", duration: 5 },
        { type: "objective", text: "台車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daisha", label: "台車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "daisha" }, volume: 0.6 },
        { type: "subtitle", text: "台車に、箱が積まれている。一番上の箱の中から、小さな、ノック。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンベアの上を、箱が、流れてくる。誰も、投入していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "takuhai-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コンベアの終点、作業服の人影。流れてくる箱を、一つずつ、耳に、当てて、聞いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "takuhai-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "takuhai-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "takuhai-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "コンベアが、全部、暴走する。箱が、一斉に、ひしゃげ、中から、手が、現れる。作業服の人影が、真後ろ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "takuhai-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "takuhai-hito2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "センターの大扉が、降りる。コンベアが、すべて、あなたの方へ、向きを変える。箱が、積み重なって、壁になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "takuhai-hito2", visible: true },
        { type: "move", target: "takuhai-hito2", to: [0.0, 0.0, 6.75], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "takuhai-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "takuhai-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "takuhai-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "物流センターの仕分けライン",
          text: "「お届け、に、まいりました」\n翌朝、物流センターの出荷記録に、あなた宛の荷物、一個、配達完了。受取人サイン欄に、あなたの筆跡。",
        },
      ],
    })),
  ],
};
