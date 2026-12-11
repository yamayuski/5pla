import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「引っ越し前夜の空き部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 zanshi / zanshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hikkoshi-nizukuri-hrlm",
  title: "引っ越し前夜の空き部屋",
  intro: [
    "引っ越し前夜の部屋。",
    "遠くで、電車の音。",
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
        { type: "subtitle", text: "引っ越し前夜。空き部屋を、最終確認する。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dambo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dambo" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールの中に、あなたの、使い古した服。引っ越し先ではなく、この部屋で、ずっと暮らしていた、誰かの。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの奥に、小さな手形が、びっしり。高さが、少しずつ、上がっている。", duration: 5 },
        { type: "objective", text: "壁の傷を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kizu", label: "壁の傷を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kizu" }, volume: 0.6 },
        { type: "subtitle", text: "壁の傷の高さ。身長の記録が、あなたの背で、止まっている。日付は、明日。", duration: 5 },
        { type: "objective", text: "鍵の束を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagi", label: "鍵の束を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagi" }, volume: 0.6 },
        { type: "subtitle", text: "鍵の束が、一本、増えている。タグには、「内側用」。", duration: 5 },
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
        { type: "subtitle", text: "畳の上に、足音もなく、荷物を引きずる音。押入れの中で。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zanshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの隙間から、細い人影。段ボールの中から這い出し、前の住人の顔で、あなたに、会釈する。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zanshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zanshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zanshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れ、壁、床下から、無数の「前の住人」が、湧き出す。部屋は、荷物ごと、あなたの方へ、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zanshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zanshi2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の隅から、荷物が、一つずつ、現れる。出口の扉の前に、積み上がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zanshi2", visible: true },
        { type: "move", target: "zanshi2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zanshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zanshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zanshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "引っ越し前夜の空き部屋",
          text: "「ここが、うちだよ」\n翌朝、立会いの不動産屋が、無人の部屋に、あなたの鍵だけを、見つけた。",
        },
      ],
    })),
  ],
};
