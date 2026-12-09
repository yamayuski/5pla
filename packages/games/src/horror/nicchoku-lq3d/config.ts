import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「日直」の演出データ。
 * 教室灯 group room、黒板 bb0〜bb3（切り替え）、黒板消しの看板 eraser と日誌 diary（interact）、扉 class-door、人影 student / teacher。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nicchoku-lq3d",
  title: "日直",
  intro: [
    "放課後の教室。今日の日直は、あなた。",
    "黒板を消して、日誌を書いて、鍵を確かめて帰る。それだけ。",
  ],
  spawn: { position: [0, 1.6, -1.5], lookAt: [0, 1.5, 9] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.012 },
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
        { type: "subtitle", text: "放課後。日直は、黒板を消して、日誌を書いて、窓の鍵を確かめるだけ。", duration: 5 },
        { type: "objective", text: "黒板を消す" },
      ],
    },
    {
      id: "erase",
      when: { type: "interact", target: "eraser", label: "黒板を消す", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "bb0", visible: false },
        { type: "visible", target: "bb1", visible: true },
        { type: "subtitle", text: "黒板を消した。……消し終えたはずの黒板に、出席番号が、四つ。書いた覚えは、ない。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "auto-bb",
      when: { type: "time", at: 40 },
      unless: ["erase"],
      actions: [
        { type: "visible", target: "bb0", visible: false },
        { type: "visible", target: "bb1", visible: true },
        { type: "sound", sound: "knock", at: { node: "bb1" }, volume: 0.4 },
        { type: "subtitle", text: "黒板に、チョークの音。振り向くと、出席番号が、四つ。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "diary",
      when: { type: "interact", target: "diary", label: "日誌を書く", maxDistance: 3 },
      requires: ["erase"],
      unless: ["bb2"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "日誌には、すでに今日の日付で、あなたの名前が書かれている。筆跡も、あなたのもの。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "bb2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "bb1", visible: false },
        { type: "visible", target: "bb2", visible: true },
        { type: "sound", sound: "knock", at: { node: "bb2" }, volume: 0.6 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "出席番号が、八つに増えた。教室には、自分しかいない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "student",
      when: { type: "time", at: 130 },
      actions: [
        { type: "visible", target: "student", visible: true },
        { type: "subtitle", text: "最後列の席に、誰かが座っている。うつむいて、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "student-gone",
      when: { type: "lookAway", target: "student", minAngleDeg: 65 },
      requires: ["student"],
      actions: [
        { type: "visible", target: "student", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "door", door: "class-door", state: "close" },
        { type: "door", door: "class-door", state: "lock" },
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "bb2", visible: false },
        { type: "visible", target: "bb3", visible: true },
        { type: "subtitle", text: "教室の扉が閉まり、鍵がかかった。黒板に、あなたの出席番号が、書き足された。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "黒板を確かめる" },
      ],
    },
    {
      id: "board-look",
      when: { type: "look", target: "bb3", maxAngleDeg: 30, maxDistance: 12 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "teacher", visible: true },
        { type: "face", target: "teacher" },
        { type: "sound", sound: "whisper", at: { node: "teacher" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "黒板の前に、先生が立っている。ずっと、そこにいたような顔で。", duration: 5 },
      ],
    },
    {
      id: "teacher-auto",
      when: { type: "after", trigger: "lock", delay: 34 },
      unless: ["board-look", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "teacher", visible: true },
        { type: "face", target: "teacher" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "黒板の前に、先生が立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "teacher", maxAngleDeg: 22, maxDistance: 12 },
      requiresAny: ["board-look", "teacher-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "日直",
          text: "翌朝の日直は、黒板に、前日と同じ出席番号が並んでいるのを見つけた。\n一番下の番号の持ち主は、先月から、欠席扱いだった。",
        },
      ],
    })),
  ],
};
