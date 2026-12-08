import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「理科準備室」の演出データ。
 * 準備室灯 group lab、瓶の緑灯 group jar、標本棚 shelf（interact、数え直しチェーン）、瓶 jar1〜3、人体模型 model / 白衣 teacher。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rika-244h",
  title: "理科準備室",
  intro: [
    "放課後の理科準備室。",
    "標本の数を、数えるだけの仕事。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.014 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.25 },
        { type: "subtitle", text: "放課後の理科準備室。標本の数を台帳と合わせるよう頼まれた。", duration: 5 },
        { type: "objective", text: "標本の数を数える" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "shelf", label: "標本を数える", maxDistance: 3 },
      unless: ["c2"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "12本。台帳と一致。……ひとつ、瓶の中の目が、こちらを向いている気がした。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "shelf", label: "標本を数え直す", maxDistance: 3 },
      requires: ["c1"],
      unless: ["c3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "13本。数え直したら、一本増えている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "shelf", label: "標本を数え直す", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.6 },
        { type: "subtitle", text: "14本。ラベルの字が、あなたの筆跡に、似てきている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "jar",
      when: { type: "look", target: "jar1", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["c1"],
      actions: [
        { type: "subtitle", text: "ラベル：「　　　　　　　　　 　（あなたの名前）　十七歳」。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "model-move",
      when: { type: "lookAway", target: "count", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "model", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "人体模型が、さっきと、違う場所に立っている。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 90 },
      unless: ["c1"],
      actions: [
        { type: "visible", target: "model", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚のほうで、ガラスの触れ合う、小さな音。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "lab", on: false },
        { type: "lights", group: "jar", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "teacher", visible: true },
        { type: "face", target: "teacher" },
        { type: "subtitle", text: "電気が落ち、標本の瓶だけが緑色に光った。背後に、白衣の人が立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "ドアへ" },
      ],
    },
    {
      id: "shut",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "teacher" },
        { type: "face", target: "model" },
        { type: "sound", sound: "slam", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "準備室のドアが、勝手に、閉まった。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "teacher", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["dark"],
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
          title: "理科準備室",
          text: "翌朝、準備室の台帳には、標本が一本増えたと書かれていた。\n新しい瓶のラベルには、昨夜の日付が、あなたの字で書かれていた。",
        },
      ],
    })),
  ],
};
