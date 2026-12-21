import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「米倉庫の米俵」の演出データ。
 * interact 連鎖、zone 発火、人影 km-hito / km-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "komekura-nezumi-w6-9bhy",
  title: "米倉庫の米俵",
  intro: [
    "夜の倉庫。",
    "米の、擦れ合う、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "棚卸しの手伝い。夜の倉庫で、俵を数える。", duration: 5 },
        { type: "objective", text: "米俵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tawara", label: "米俵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tawara" }, volume: 0.6 },
        { type: "subtitle", text: "計量台の針が、人の体重で、止まる。「六十キロ」", duration: 5 },
        { type: "objective", text: "計量台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keiryo", label: "計量台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "keiryo" }, volume: 0.6 },
        { type: "subtitle", text: "籾摺り機が、ひとりでに、回り出す。", duration: 5 },
        { type: "objective", text: "籾摺り機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "momi", label: "籾摺り機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "momi" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の窓に、人影。帳簿を、めくっている。", duration: 5 },
        { type: "objective", text: "事務所の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado", label: "事務所の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "俵の山のへこみ。誰かが、さっきまで、いた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "数え直すたびに、一俵、増える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "km-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "倉庫の最奥、藁を被った人影。俵の山の、上に、座っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "km-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "km-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "km-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "藁の人影が、俵の山から、崩れ落ちる。無数の俵が、あなたの方へ、転がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "km-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "km-hito2", visible: false },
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
        { type: "lights", group: "km", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "倉庫の大扉が、閉まる。俵の山が、出口へ、崩れ落ちていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "km-hito2", visible: true },
        { type: "move", target: "km-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "km-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "km-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "km-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "米倉庫の米俵",
          text: "「出荷、完了」\n翌朝、積み込まれた米俵の山。一つだけ、重すぎる俵が、混じる。",
        },
      ],
    })),
  ],
};
