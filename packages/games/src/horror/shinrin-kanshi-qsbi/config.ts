import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山火事監視の望楼」の演出データ。
 * 双眼鏡 sougan → musen6 → kishou → siren3 の interact 連鎖、zone 発火の足音、人影 tourou / sanzoku、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinrin-kanshi-qsbi",
  title: "山火事監視の望楼",
  intro: [
    "夏の終わりの山。",
    "遠くで、梟の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.03, 0.025], density: 0.04 },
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
        { type: "subtitle", text: "夏の終わりの山。火の見櫓の、夜の当番。", duration: 5 },
        { type: "objective", text: "双眼鏡を覗く" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sougan", label: "双眼鏡を覗く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "遠くの尾根に、灯りが三つ。昨日は、二つだった。登山道を、こちらへ、登っている。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "musen6", label: "無線を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen6" }, volume: 0.6 },
        { type: "subtitle", text: "無線。「こちら、第二監視所。そちらへ、向かう。足音が、揃っていない」。", duration: 5 },
        { type: "objective", text: "気象日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kishou", label: "気象日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kishou" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の今夜の欄。「風、なし。人影、七。接近」。筆跡は、前任者。名前は、消されている。", duration: 5 },
        { type: "objective", text: "サイレンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "siren3", label: "サイレンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "siren3" }, volume: 0.6 },
        { type: "subtitle", text: "サイレンのハンドルが、ひとりでに、回る。遠くの灯りが、一斉に、止まった。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "櫓の下から、階段を踏む足音。一段ごとに、板が、きしむ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tourou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、櫓の手すりに、提灯を持った人影。登ってきた階段は、一本しかない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tourou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tourou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sanzoku", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "床板の隙間から、煤けた手が、這い上がる。頭に、提灯。顔の火傷は、赤く、光っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sanzoku", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sanzoku", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段の足音が、櫓の床の、すぐ下まで来る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sanzoku", visible: true },
        { type: "move", target: "sanzoku", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sanzoku", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanzoku" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanzoku" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山火事監視の望楼",
          text: "「火の用心」\n翌朝、望楼の日誌には、新しい行が足されていた。「人影、八。うち一つ、櫓の上」。筆跡は、あなたのものだった。",
        },
      ],
    })),
  ],
};
