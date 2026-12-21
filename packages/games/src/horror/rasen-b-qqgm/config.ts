import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「螺旋階段の踊り場」の演出データ。
 * interact 連鎖、zone 発火、人影 rs-hito / rs-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rasen-b-qqgm",
  title: "螺旋階段の踊り場",
  intro: [
    "夜の塔の螺旋階段。",
    "石に響く足音、風。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "塔の見学。螺旋階段を、上りはじめる。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "後ろの足音が、一段、近づく。", duration: 5 },
        { type: "objective", text: "踊り場の窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mado", label: "踊り場の窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "燭台の炎が、下へ、傾く。", duration: 5 },
        { type: "objective", text: "燭台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shokudai", label: "燭台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shokudai" }, volume: 0.6 },
        { type: "subtitle", text: "踊り場の窓に、背後の人影が、映る。", duration: 5 },
        { type: "objective", text: "荷箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nibako", label: "荷箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "nibako" }, volume: 0.6 },
        { type: "subtitle", text: "荷箱が、内側から、軽く叩かれる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "手すりの埃に、手形が、上へ。あなたの手と、同じ大きさ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rs-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "上の踊り場。階段の影が、人の形に、起き上がり、手すりを、握っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rs-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rs-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rs-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "影が、手すりを、跳び越え、頭上から、覆いかぶさってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rs-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rs-hito2", visible: false },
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
        { type: "lights", group: "rs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "下り口が、石の壁に、変わる。階段の幅が、縮み、灯りが、下から、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rs-hito2", visible: true },
        { type: "move", target: "rs-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rs-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rs-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rs-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "螺旋階段の踊り場",
          text: "「ずっと、後ろに、いたよ」\n翌朝、塔の階段に、百三段目の、足跡。上りだけ、一組。",
        },
      ],
    })),
  ],
};
