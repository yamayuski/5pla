import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「定時制の夜の教室」の演出データ。
 * interact 連鎖、zone 発火、人影 seito / seito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "teijisei-kyoshitsu-nvny",
  title: "定時制の夜の教室",
  intro: [
    "夜の学校。",
    "遠くで、ロッカーの閉まる音。",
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
        { type: "subtitle", text: "夜の学校。二階の教室を、見回る。", duration: 5 },
        { type: "objective", text: "教卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyotaku", label: "教卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyotaku" }, volume: 0.6 },
        { type: "subtitle", text: "出席簿に、一人分、多い名前。名前欄は、空白。出席の印だけ、ついている。", duration: 5 },
        { type: "objective", text: "出席簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shusseki", label: "出席簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "黒板の文字。「きょうの　あたらしい　せいと　を　しょうかいします」。", duration: 5 },
        { type: "objective", text: "黒板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kokuban", label: "黒板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kokuban" }, volume: 0.6 },
        { type: "subtitle", text: "空席の机の上に、真新しい、ノート。あなたの字で、びっしり。", duration: 5 },
        { type: "objective", text: "空席を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "seki", label: "空席を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "seki" }, volume: 0.6 },
        { type: "subtitle", text: "遠くで、チャイム。鳴るはずの、ない時間に。授業が、始まる。", duration: 5 },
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
        { type: "subtitle", text: "教室の中から、チョークの、かつかつ、という音。黒板に、文字が、増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最後列の席に、制服の人影。ノートを取る手を止め、ゆっくり、あなたの方を、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての席に、制服の生徒が、一瞬で、現れる。全員の顔が、黒板の方ではなく、あなたに向いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito2", visible: false },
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
        { type: "lights", group: "tj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "教室の扉が、閉まる。点呼の声が、一人ずつ、順に、あなたに迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito2", visible: true },
        { type: "move", target: "seito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "定時制の夜の教室",
          text: "「出席番号、三十一番」\n翌朝、出席簿の三十一番が、埋まっていた。名前欄には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
