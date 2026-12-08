import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「実車」の演出データ。
 * 料金メーター meter-a/b/c、ミラー mirror、運転席の driver（最初から座っている）、隣席の sidepax、灯り group cab、
 * 窓の外を流れる街灯（フック fast で加速、stopRoad で停止）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taxi-meter-r9ub",
  title: "実車",
  intro: [
    "終電を逃して、駅前でタクシーを拾った。運転手は無口で、行き先を一度聞いただけだった。",
    "窓の外を、街灯が一定の間隔で流れていく。メーターは、静かに回っている。",
  ],
  spawn: { position: [-0.1, 1.2, -0.9], lookAt: [0, 1.2, 1.4] },
  fog: { color: [0.02, 0.02, 0.03], density: 0.03 },
  ambient: { intensity: 0.1, color: [1, 0.9, 0.75] },
  flashlight: { enabled: false, intensity: 0.4, angleDeg: 50, range: 5, color: [1, 0.95, 0.85] },
  walkSpeed: 0.035,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.35 },
        { type: "subtitle", text: "エンジンの低い振動。ミラーに、運転手の目だけが映っている。", duration: 5 },
        { type: "objective", text: "着くまで、おとなしく座っている" },
      ],
    },
    {
      id: "rules-read",
      when: { type: "look", target: "rules", maxAngleDeg: 30, maxDistance: 3 },
      actions: [{ type: "subtitle", text: "「運転手の顔を、見つめないでください」。……こんな貼り紙は、普通ない。", duration: 5 }],
    },
    // ---- 小さな異変 ----
    {
      id: "meter-b",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "meter-a", visible: false },
        { type: "visible", target: "meter-b", visible: true },
        { type: "sound", sound: "chime", at: { node: "meter-b" }, volume: 0.5 },
        { type: "subtitle", text: "メーターが「7,300円」。まだ、ほんの十分しか走っていない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "radio",
      when: { type: "time", at: 80 },
      actions: [
        { type: "sound", sound: "static", at: { node: "mirror" }, volume: 0.6 },
        { type: "sound", sound: "whisper", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "カーラジオ「……昨夜、駅前でタクシーに乗った男性が、行方不明に……運転手は、乗せていないと」", duration: 7 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "mirror-look",
      when: { type: "look", target: "mirror", maxAngleDeg: 12, maxDistance: 3 },
      requires: ["radio"],
      actions: [{ type: "subtitle", text: "ミラーの中の運転手の目が、じっとこちらを見ている。いつから、見ていた？", duration: 5 }, { type: "heartbeat", bpm: 92 }],
    },
    {
      id: "side-show",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "sidepax", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "breath", at: { node: "sidepax" }, volume: 0.6 },
        { type: "subtitle", text: "隣の席に、白い服の誰かが座っている。乗ってきた音は、しなかった。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "side-gone",
      when: { type: "lookAway", target: "sidepax", minAngleDeg: 80 },
      requires: ["side-show"],
      actions: [{ type: "visible", target: "sidepax", visible: false }, { type: "sound", sound: "thud", at: "behind", volume: 0.5 }],
    },
    {
      id: "shortcut",
      when: { type: "time", at: 160 },
      actions: [
        { type: "custom", name: "fast" },
        { type: "visible", target: "meter-b", visible: false },
        { type: "visible", target: "meter-c", visible: true },
        { type: "sound", sound: "rumble", at: "player", volume: 0.8 },
        { type: "subtitle", text: "運転手「近道しますね」。街灯の流れる速さが、倍になった。メーターは「73,000円」。", duration: 6 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 205 },
      actions: [
        { type: "custom", name: "stopRoad" },
        { type: "sound", sound: "slam", at: "player", volume: 0.8 },
        { type: "sound", sound: "rattle", at: "player", volume: 0.6 },
        { type: "lights", group: "cab", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.08, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 1 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "急停車。ドアロックの音が、四つ、続けて鳴った。窓の外は、もう何も流れていない。", duration: 6 },
      ],
    },
    {
      id: "turn",
      when: { type: "after", trigger: "lock", delay: 9 },
      actions: [
        { type: "face", target: "driver" },
        { type: "sound", sound: "breath", at: { node: "driver" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "運転手「お客さん、着きましたよ」。シートの向こうで、首だけが、ゆっくりと振り向く。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 25, maxDistance: 4 },
      requires: ["turn"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "driver" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "driver" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "実車",
          text: "翌朝、駅前に止まっていたタクシーの後部座席には、七万三千円分の料金表示だけが点灯していた。\n運転手は三年前から、その車に乗ったまま、行方がわからないという。",
        },
      ],
    })),
  ],
};
