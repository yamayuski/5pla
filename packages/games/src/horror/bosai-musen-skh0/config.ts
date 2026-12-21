import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防災無線の定時放送」の演出データ。
 * 放送卓 desk / 原稿 script-board / スピーカー塔 tower の interact 連鎖、人影 reader / caller、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bosai-musen-skh0",
  title: "防災無線の定時放送",
  intro: [
    "町役場の放送室。夜勤の当番。",
    "夕方の五時の放送は、もう、終わったはずだ。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.011 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "町役場の夜勤当番。放送室のスピーカーが、一度だけ、ポン、と鳴った。", duration: 5 },
        { type: "objective", text: "放送卓を確かめる" },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "desk", label: "放送卓を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "desk" }, volume: 0.5 },
        { type: "subtitle", text: "今夜の予定表に、午前二時、臨時放送。担当者の欄は、空白。", duration: 5 },
        { type: "objective", text: "原稿を読む" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "script-board", label: "原稿を読む", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "script-board" }, volume: 0.5 },
        { type: "subtitle", text: "読み上げ原稿。町内の住所と、名前。最後の行は、この役場の、住所と、あなたの名前。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "chime",
      when: { type: "time", at: 95 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.7 },
        { type: "subtitle", text: "窓の外、町じゅうから、夕焼け小焼けのメロディ。ひとつ、ひとつ、遅れて、重なって。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "tw",
      when: { type: "interact", target: "tower", label: "スピーカー塔を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tower" }, volume: 0.6 },
        { type: "subtitle", text: "塔のスピーカーが、全部、この部屋を、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "reader", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "卓の向こうのガラスの内側に、人影。マイクに向かって、口だけが、動いている。音は、天井から。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "reader", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "reader", visible: false },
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
        { type: "lights", group: "hoso", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "スピーカーが、あなたの名前を、読み上げた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hoso", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "caller", visible: true },
        { type: "move", target: "caller", to: [-1, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "caller", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caller" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "caller" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防災無線の定時放送",
          text: "「以上、お知らせでした」\n翌朝、町の人は、昨夜の放送は流れなかったと言った。役場の放送記録には、あなたの名前を読み上げる、三分間の音声だけが残っていた。",
        },
      ],
    })),
  ],
};
