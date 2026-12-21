import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「発掘現場の出土品」の演出データ。
 * 出土品のトレイ tray / 作業台 table の interact 連鎖、人影 digger / watcher、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakkutsu-trench-z0az",
  title: "発掘現場の出土品",
  intro: [
    "遺跡の発掘現場、夜の仮設テント。",
    "作業灯の光が、トレンチの縁に、落ちている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.012 },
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
        { type: "subtitle", text: "遺跡の発掘調査の仮設テント。出土品に番号を振って、トレイに並べる夜勤。", duration: 5 },
        { type: "objective", text: "出土品のトレイを見る" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tray", label: "出土品を並べる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray" }, volume: 0.5 },
        { type: "subtitle", text: "破片を継ぐと、湯呑みの形。口の縁に、見覚えのある、欠け。", duration: 5 },
        { type: "objective", text: "次の破片を継ぐ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "table", label: "続きを継ぐ", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "靴底の破片。サイズも、すり減り方も、あなたの靴と、同じ。年代の欄は「現代」。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "digger", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トレンチの底に、人影。穴の中で、何かを、掘り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "digger", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "digger", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tray", label: "番号札を確かめる", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tray" }, volume: 0.7 },
        { type: "subtitle", text: "「No. 41」。本日の出土は、四十点のはず。四十一点目の札に、あなたの筆跡。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "watcher", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "グリッド杭の陰に、調査員。トレンチを指さして、あなたに、手招きしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "watcher", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "watcher", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "site", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テントの外で、土を掘る音が、一斉に、止んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "site", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "digger", visible: true },
        { type: "move", target: "digger", to: [1, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "digger", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "digger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "digger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "発掘現場の出土品",
          text: "「四十一点目、見つけた」\n翌朝、調査記録の出土品一覧に、人骨一体と、あなたの靴の破片が、同じ層から出た、と記された。",
        },
      ],
    })),
  ],
};
