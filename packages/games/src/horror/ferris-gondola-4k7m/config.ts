import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観覧車」の演出データ。
 * ゴンドラ内の灯り group cab、インターホン intercom（調べる）、他のゴンドラの人影 p1〜p4、西窓の外の windowman、
 * 長椅子に座る seatman。フック：sway。閉じ込め型：歩ける範囲はゴンドラ内だけ。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ferris-gondola-4k7m",
  title: "観覧車",
  intro: [
    "閉園間際の遊園地。最後の一周に、ひとりで乗った。",
    "ゴンドラはゆっくり昇っていく。他のゴンドラも、ぜんぶ空いているはずだ。",
  ],
  spawn: { position: [0, 1.6, -0.7], lookAt: [0, 1.4, 1] },
  fog: { color: [0.02, 0.025, 0.04], density: 0.025 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 50, range: 8, color: [1, 0.97, 0.9] },
  walkSpeed: 0.05,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "金属の軋み。窓の外には、ほかのゴンドラの小さな灯りが並んでいる。", duration: 5 },
        { type: "objective", text: "窓の外を見ながら、頂上を過ぎるのを待つ" },
      ],
    },
    {
      id: "call",
      when: { type: "interact", target: "intercom", label: "係員を呼ぶ", maxDistance: 2.4 },
      actions: [
        { type: "sound", sound: "static", at: { node: "intercom" }, volume: 0.7 },
        { type: "sound", sound: "whisper", at: { node: "intercom" }, volume: 0.6 },
        { type: "subtitle", text: "係員「……はい。ご乗車は、五名様ですね。どうぞ、そのままお待ちください」", duration: 7 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "p1-show",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "p1", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "左隣のゴンドラに、人影が座っている。こちらを向いて。", duration: 5 },
      ],
    },
    {
      id: "p1-seen",
      when: { type: "look", target: "p1", maxAngleDeg: 30, maxDistance: 16 },
      requires: ["p1-show"],
      actions: [{ type: "heartbeat", bpm: 74 }],
    },
    {
      id: "p1-away",
      when: { type: "lookAway", target: "p1", minAngleDeg: 70 },
      requires: ["p1-seen"],
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離した間に、人影は増えて、ほかのゴンドラにも乗っていた。", duration: 5 },
      ],
    },
    {
      id: "stop",
      when: { type: "time", at: 120 },
      actions: [
        { type: "custom", name: "sway" },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "cab", on: false },
        { type: "visible", target: "p4", visible: true },
        { type: "subtitle", text: "ガクン、と止まった。頂上のはず。停電で室内灯が消え、全員がこちらを向いている。", duration: 6 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "lights-back",
      when: { type: "after", trigger: "stop", delay: 3 },
      actions: [{ type: "lights", group: "cab", on: true }, { type: "flicker", duration: 1 }],
    },
    {
      id: "window-knock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "visible", target: "windowman", visible: true },
        { type: "sound", sound: "knock", at: { node: "windowman" }, volume: 0.9 },
        { type: "subtitle", text: "コン、コン。西の窓の外、地上五十メートルに、人が立って窓を叩いている。", duration: 6 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "window-gone",
      when: { type: "lookAway", target: "windowman", minAngleDeg: 80 },
      requires: ["window-knock"],
      actions: [{ type: "visible", target: "windowman", visible: false }, { type: "sound", sound: "thud", at: { node: "bench" }, volume: 0.5 }],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "dark",
      when: { type: "time", at: 215 },
      actions: [
        { type: "lights", group: "cab", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "sound", sound: "static", at: { node: "intercom" }, volume: 0.9 },
        { type: "sound", sound: "whisper", at: { node: "intercom" }, volume: 0.9 },
        { type: "subtitle", text: "インターホン「ご乗車ありがとうございました。お降りは、お一人ずつ。お席の方から、どうぞ」", duration: 7 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "objective", text: "後ろの長椅子を確かめる" },
      ],
    },
    {
      id: "seat-show",
      when: { type: "after", trigger: "dark", delay: 14 },
      actions: [
        { type: "visible", target: "seatman", visible: true },
        { type: "sound", sound: "breath", at: { node: "seatman" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "背後の長椅子で、ぎし、と軋む音。さっきまで空いていた席に、誰かが座っている。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "seatman", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["seat-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "seatman" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "seatman", visible: true }, { type: "jumpscare", figure: "seatman" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観覧車",
          text: "翌朝、閉園後の観覧車から回収されたゴンドラの定員表示は「4名」。\n乗降記録には「乗車 五名・降車 一名」とだけ残っていた。",
        },
      ],
    })),
  ],
};
