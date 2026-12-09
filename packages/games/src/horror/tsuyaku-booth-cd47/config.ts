import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「同時通訳ブース」の演出データ。
 * 操作卓 console の interact 連鎖（チャンネル切り替え）、ホールの人影 listener / speaker、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuyaku-booth-cd47",
  title: "同時通訳ブース",
  intro: [
    "国際会議場の同時通訳ブース。",
    "ヘッドホンの向こうで、誰かが話している。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.008 },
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
        { type: "subtitle", text: "国際会議の翌晩、機材点検。同時通訳ブースのヘッドホンを確かめる。", duration: 5 },
        { type: "objective", text: "操作卓を調べる" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "console", label: "チャンネルを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "console" }, volume: 0.5 },
        { type: "subtitle", text: "ヘッドホンから、講演。「……ご出席の皆さま、本日は」。ガラスの向こうの壇上は、空だ。", duration: 5 },
        { type: "objective", text: "チャンネルを切り替える" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "console", label: "チャンネルを切り替える", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "console" }, volume: 0.7 },
        { type: "subtitle", text: "チャンネル2。英語の通訳が、日本語の原稿を先読みして、あなたの名前を呼んだ。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "l1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "listener", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席の暗がりに、人影。こちらに顔を向けて、座っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "l1-gone",
      when: { type: "lookAway", target: "listener", minAngleDeg: 70 },
      requires: ["l1"],
      actions: [
        { type: "visible", target: "listener", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "console", label: "チャンネルを切り替える", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "console" }, volume: 0.8 },
        { type: "subtitle", text: "チャンネル3。声は、あなた自身の息づかいを、同時に通訳している。一語、先に。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "speaker", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壇上に、講演者。ガラスの向こうで、口だけが、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "speaker", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "speaker", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "lights", group: "booth", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ブースの灯りが、落ちた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "speaker", visible: true },
        { type: "move", target: "speaker", to: [0, 0, 5.2], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "speaker", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "speaker" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "speaker" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "同時通訳ブース",
          text: "「ご清聴、ありがとうございました」\n翌朝の議事録には、あなたの声で通訳された、誰も出席していない講演が、全文、残っていた。",
        },
      ],
    })),
  ],
};
