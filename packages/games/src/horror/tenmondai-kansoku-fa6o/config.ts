import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「天文台のドーム」の演出データ。
 * interact 連鎖、zone 発火、人影 kansokusha / kansokusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenmondai-kansoku-fa6o",
  title: "天文台のドーム",
  intro: [
    "山の天文台のドーム。",
    "冷たい夜気と、星明かり。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "山の天文台。夜間観測を、行う。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boenkyou", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "boenkyou" }, volume: 0.6 },
        { type: "subtitle", text: "記録の同じ座標。毎夜、同じ人影。昨夜より、さらに大きい。日付は、全て、明日。", duration: 5 },
        { type: "objective", text: "観測記録を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kansoku2", label: "観測記録を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kansoku2" }, volume: 0.6 },
        { type: "subtitle", text: "望遠鏡を覗く。人影の顔が、こちらを、向いた。肉眼では、何もない空。", duration: 5 },
        { type: "objective", text: "ドーム操作盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "domeban", label: "ドーム操作盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "domeban" }, volume: 0.6 },
        { type: "subtitle", text: "ドームの開口部が、勝手に、閉じていく。星の光が、細くなる。", duration: 5 },
        { type: "objective", text: "星図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "seizu", label: "星図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seizu" }, volume: 0.6 },
        { type: "subtitle", text: "星図の、人影の座標に、赤い丸。座標は、この、ドームの真上。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの天井が、軋みながら、自動で、回転を始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kansokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドームの隅に、先客の観測者。接眼レンズに、目を押し当てたまま、一晩中、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kansokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kansokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "望遠鏡が、勝手に、あなたの方を向く。接眼レンズから、巨大な目が、覗き返した。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kansokusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kansokusha2", visible: false },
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
        { type: "lights", group: "tn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドームが、閉じ切る。静寂の中、屋根の上から、足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "move", target: "kansokusha2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kansokusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "天文台のドーム",
          text: "「やっと、みつけた」\n翌朝、天文台の観測記録に、新しい天体の発見報告。大きさは、人型。観測者は、あなたの名前。",
        },
      ],
    })),
  ],
};
