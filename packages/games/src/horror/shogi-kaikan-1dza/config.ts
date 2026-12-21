import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「対局室の持ち時間」の演出データ。
 * 盤 ban / 対局時計 clock の interact 連鎖、人影 rival / kibitz、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shogi-kaikan-1dza",
  title: "対局室の持ち時間",
  intro: [
    "将棋会館の対局室。",
    "対局時計の赤い数字だけが、動いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.01 },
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
        { type: "subtitle", text: "棋士会館の対局室。夜間の記録係として入った。盤と、対局時計。", duration: 5 },
        { type: "objective", text: "盤を確かめる" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ban", label: "盤面を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ban" }, volume: 0.5 },
        { type: "subtitle", text: "初手のまま。……いや、七六の歩が、一つ進んでいる。", duration: 5 },
        { type: "objective", text: "時計を押す" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "clock", label: "時計を押す", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "clock" }, volume: 0.6 },
        { type: "subtitle", text: "カチッ。残り時間が、四分に変わった。向かいの座布団が、少し、沈んだ。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "kibitz", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壁際の観戦席で、誰かが正座している。盤を、じっと見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "kibitz", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "kibitz", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ban", label: "もう一度、盤面を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ban" }, volume: 0.6 },
        { type: "subtitle", text: "盤上の駒が、さっきより、一手ぶん、前に進んでいる。あなたは、触っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 138 },
      actions: [
        { type: "visible", target: "rival", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "向かいの座布団に、小さな人影。顔は、盤に隠れて見えない。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "rival", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "rival", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "s4",
      when: { type: "interact", target: "clock", label: "時計を押し返す", maxDistance: 3 },
      requires: ["s3"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "clock" }, volume: 0.7 },
        { type: "subtitle", text: "表示は「00:00」。切れ負け。――どちらが？", duration: 5 },
        { type: "heartbeat", bpm: 116 },
        { type: "shake", intensity: 0.03, duration: 1.2 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "taikyoku", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "襖が、全部、閉まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "taikyoku", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rival", visible: true },
        { type: "move", target: "rival", to: [0, 0, 5.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rival", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rival" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rival" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "対局室の持ち時間",
          text: "「負けました」\n翌朝の棋譜用紙に、あなたの筆跡で、投了の一行が書き足されていた。\n日付は、明日だった。",
        },
      ],
    })),
  ],
};
