import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古書の修復室」の演出データ。
 * interact 連鎖、zone 発火、人影 mushi / mushi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoshuu-shiryou-rgej",
  title: "古書の修復室",
  intro: [
    "図書館の修復室。",
    "遠くで、紙の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "図書館の修復室。古書の、補修をする。", duration: 5 },
        { type: "objective", text: "修復台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shufuku", label: "修復台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shufuku" }, volume: 0.6 },
        { type: "subtitle", text: "古書の挿絵の人物が、昨日と、違う場所に、立っている。顔が、こちらを、向く。", duration: 5 },
        { type: "objective", text: "古書を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kosho", label: "古書を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kosho" }, volume: 0.6 },
        { type: "subtitle", text: "補修した頁の、余白に、あなたの、名前と、日付。墨が、まだ、濡れている。", duration: 5 },
        { type: "objective", text: "糊と刷毛を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nori", label: "糊と刷毛を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nori" }, volume: 0.6 },
        { type: "subtitle", text: "糊が、乾かない。紙を貼るたび、下から、小さな指が、押し返す。", duration: 5 },
        { type: "objective", text: "書見台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shokendai", label: "書見台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shokendai" }, volume: 0.6 },
        { type: "subtitle", text: "書見台の頁に、あなたの、姿の、挿絵。背後に、もう一人、描かれている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "紙の擦れる音が、ひとりでに、始まる。どこかで、ページが、めくられている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mushi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書見台の影に、和服の人。古書を、膝の上に、広げ、絵の中の人物に、話しかけている。顔は、紙のように、白い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mushi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mushi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mushi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての古書のページが、一斉にめくれる。挿絵の人物が、紙から、立ち上がり、無数に、部屋に、溢れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mushi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mushi2", visible: false },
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
        { type: "lights", group: "hsy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書見台の頁が、風もないのに、一枚、めくれる。背後の気配が、紙の中から、抜け出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hsy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mushi2", visible: true },
        { type: "move", target: "mushi2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mushi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mushi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mushi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古書の修復室",
          text: "「続きは、また、こちらで」\n翌日、修復室の古書に、新しい挿絵が一枚増えていた。絵の中の人は、あなたに、そっくりで、こちらを、見つめていた。",
        },
      ],
    })),
  ],
};
