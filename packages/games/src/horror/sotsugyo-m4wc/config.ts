import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「二百一脚」の演出データ。
 * 体育館灯 group gym、演台灯 group podium、椅子の数 n200〜n203（切り替え）、数え直す看板 count1〜3（interact）、人影 s1〜s4 / principal。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sotsugyo-m4wc",
  title: "二百一脚",
  intro: [
    "卒業式の前の夜、パイプ椅子を二百脚、体育館に並べ終えた。",
    "数え直しを、頼まれている。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.006 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "卒業式の前の夜、パイプ椅子を二百脚、体育館に並べ終えた。", duration: 5 },
        { type: "objective", text: "椅子の数を、数え直す" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "count1", label: "椅子を数える", maxDistance: 3 },
      unless: ["c2"],
      actions: [
        { type: "visible", target: "n200", visible: false },
        { type: "visible", target: "n201", visible: true },
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "二百一脚。……一つ、多い。どこに、紛れ込んだのだろう。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 50 },
      unless: ["c1"],
      actions: [
        { type: "visible", target: "n200", visible: false },
        { type: "visible", target: "n201", visible: true },
        { type: "subtitle", text: "椅子の数が、増えている。数え直していない、のに。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 80 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "後ろの列の椅子に、誰かが座っている。卒業生だろうか。……前夜の体育館に、生徒は、いない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "椅子が、きしんだ。座っていた人影は、別の列に、いる。", duration: 5 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "count2", label: "椅子を数える", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "n201", visible: false },
        { type: "visible", target: "n202", visible: true },
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "s3", visible: true },
        { type: "subtitle", text: "二百二脚。数え直すたびに、座っている人が、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "gym", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "s4", visible: true },
        { type: "visible", target: "n202", visible: false },
        { type: "visible", target: "n203", visible: true },
        { type: "face", target: "s1" },
        { type: "face", target: "s2" },
        { type: "face", target: "s3" },
        { type: "face", target: "s4" },
        { type: "subtitle", text: "照明が落ちた。座っている全員が、こちらを向き、看板の数字が、空欄になる。「卒業生　201名」", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "最後列の椅子を、確かめる" },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "count3", label: "最後列を数える", maxDistance: 3 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "podium", on: true },
        { type: "visible", target: "principal", visible: true },
        { type: "face", target: "principal" },
        { type: "sound", sound: "whisper", at: { node: "principal" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "一番後ろの椅子は、温かい。壇上のスポットが点き、校長のような人が、あなたの名前を、読み上げる。", duration: 5 },
      ],
    },
    {
      id: "c3-auto",
      when: { type: "time", at: 205 },
      unless: ["c3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "podium", on: true },
        { type: "visible", target: "principal", visible: true },
        { type: "face", target: "principal" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "壇上のスポットが点いた。人が、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "principal", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["c3", "c3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "principal" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "principal" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "二百一脚",
          text: "翌日の卒業式の名簿は、二百名。卒業証書は、二百一枚、用意されていた。\n余った一枚には、あなたの名前が、すでに、書かれていた。",
        },
      ],
    })),
  ],
};
