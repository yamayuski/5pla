import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ブラウン管の砂嵐」の演出データ。
 * テレビ tv / つまみ knob / 座布団 zabuton の interact 連鎖、人影 behind / tall、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "braun-kan-tv-r3fz",
  title: "ブラウン管の砂嵐",
  intro: [
    "停電のあとの、実家の居間。",
    "ブラウン管の青白い光が、畳を照らしている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.0, 10] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "停電のあとの、実家の居間。物置から出てきた古いブラウン管テレビが、勝手に、映った。", duration: 5 },
        { type: "objective", text: "テレビを見る" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tv", label: "テレビの画面を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "tv" }, volume: 0.7 },
        { type: "subtitle", text: "砂嵐の向こうに、この居間の映像。真上から。……ちゃぶ台の前に、座る、あなたの後ろ姿。", duration: 5 },
        { type: "objective", text: "つまみを回す" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "knob", label: "チャンネルを回す", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "knob" }, volume: 0.8 },
        { type: "subtitle", text: "チャンネルが変わった。映像は、さっきより、近い。座るあなたの、背後に、人影。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "座布団の後ろに、人影。背を向けて、立っている。テレビの映像と、同じ位置。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "behind", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "behind", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、まだ、温かい。画面の中の人影が、一歩、近づいた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "ta1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "tall", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廊下側に、天井に頭がつきそうな、背の高い影。画面の中では、あなたの真後ろ。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "ta1-gone",
      when: { type: "lookAway", target: "tall", minAngleDeg: 70 },
      requires: ["ta1"],
      actions: [
        { type: "visible", target: "tall", visible: false },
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
        { type: "lights", group: "living", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テレビの画面が、真っ白に、光った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "living", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tall", visible: true },
        { type: "move", target: "tall", to: [0, 0, 5.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tall", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ブラウン管の砂嵐",
          text: "「おや、もう、一人、見てる」\n翌朝、実家の居間のテレビの電源は、抜けていた。ブラウン管の表面に、手形が、内側から、残っていた。",
        },
      ],
    })),
  ],
};
