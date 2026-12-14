import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雪かきの朝」の演出データ。
 * interact 連鎖、zone 発火、人影 yk-hito / yk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yukikaki-asa-n7-s1ig",
  title: "雪かきの朝",
  intro: [
    "雪の夜明け前。",
    "雪を踏む、きゅっという音。",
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
        { type: "subtitle", text: "大雪の夜明け前。玄関前の雪かきを、始める。", duration: 5 },
        { type: "objective", text: "雪かきスコップを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shovel", label: "雪かきスコップを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "shovel" }, volume: 0.6 },
        { type: "subtitle", text: "雪だるまの顔が、毎回、こちらを、向いている。目の石が、増えている。", duration: 5 },
        { type: "objective", text: "雪だるまを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daruma", label: "雪だるまを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "daruma" }, volume: 0.6 },
        { type: "subtitle", text: "車の雪の上に、手形。内側から、押された跡。窓が、曇っている。", duration: 5 },
        { type: "objective", text: "雪に埋もれた車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kuruma", label: "雪に埋もれた車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "玄関灯が、ちらつく。足跡が、一歩ごとに、新しく、増えていく。", duration: 5 },
        { type: "objective", text: "玄関灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lamp", label: "玄関灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lamp" }, volume: 0.6 },
        { type: "subtitle", text: "雪の下から、かすかな、うめき声。かくれんぼ、の、数える声。", duration: 5 },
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
        { type: "subtitle", text: "かいた覚えのない、雪の道。玄関へ、向かう、足跡が、一人分。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雪の向こう、黒いコートの人影。雪かきスコップで、あなたの足跡を、ひとつずつ、消している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雪だるまが崩れ、中から、凍った人影が、立つ。スコップが、振り上げられる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yk-hito2", visible: false },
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
        { type: "lights", group: "yk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の戸が、雪の重みで、閉ざされる。降る雪が、吹雪に変わり、足跡を、飲み込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yk-hito2", visible: true },
        { type: "move", target: "yk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雪かきの朝",
          text: "「みつけた」\n翌朝、雪は晴れ上がった。玄関前の雪の下から、あなたの手袋が、片方、のぞいていた。",
        },
      ],
    })),
  ],
};
