import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「天体観測の誤差」の演出データ。
 * interact 連鎖、zone 発火、人影 tb2-hito / tb2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenmondai-bouenkyou-k2-lt6f",
  title: "天体観測の誤差",
  intro: [
    "夜の天文台。",
    "ドームの、機械の、きしみ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "天体観望会の最終日。ひとりで、望遠鏡を覗く。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boenkyo", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "boenkyo" }, volume: 0.6 },
        { type: "subtitle", text: "観測ノートの最新ページ。あなたの字で、「窓が　見ている」", duration: 5 },
        { type: "objective", text: "星図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seizu", label: "星図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "seizu" }, volume: 0.6 },
        { type: "subtitle", text: "望遠鏡が、勝手に、ゆっくり、回って、あなたの背後へ向く。", duration: 5 },
        { type: "objective", text: "観測ノートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "note", label: "観測ノートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "note" }, volume: 0.6 },
        { type: "subtitle", text: "星図の上の星座が、ひとつ、足りない。", duration: 5 },
        { type: "objective", text: "赤いライトを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "akarai", label: "赤いライトを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "akarai" }, volume: 0.6 },
        { type: "subtitle", text: "赤いライトが、一回、まばたきする。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "月の、クレーターの縁に、四角い、小さな明かり。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tb2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの隙間の月明かり、人影。望遠鏡を、逆さまに、覗いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tb2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tb2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tb2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "望遠鏡の筒から、細長い腕が、ずるりと伸びる。人影が、ドームの床を、走る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tb2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tb2-hito2", visible: false },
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
        { type: "lights", group: "tb2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドームのスリットが、閉じていく。望遠鏡が、あなたを、じっと、狙う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tb2-hito2", visible: true },
        { type: "move", target: "tb2-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tb2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tb2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tb2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "天体観測の誤差",
          text: "「観測、ありがとうございました」\n翌朝、望遠鏡の接眼レンズ。覗くと、暗い部屋。窓の前、あなたの、後ろ姿。",
        },
      ],
    })),
  ],
};
