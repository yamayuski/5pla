import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養鶏場の夜明け前」の演出データ。
 * interact 連鎖、zone 発火、人影 niwatori-h / niwatori-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "youkei-kaitou-gaeri-jaqj",
  title: "養鶏場の夜明け前",
  intro: [
    "夜明け前の養鶏場。",
    "鶏の、羽ばたく音。",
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
        { type: "subtitle", text: "夜明け前の養鶏場。卵を、集荷する。", duration: 5 },
        { type: "objective", text: "卵トレーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tamago", label: "卵トレーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tamago" }, volume: 0.6 },
        { type: "subtitle", text: "卵トレーの卵が、一つ、割れている。中身は、黄身ではなく、小さな、目。", duration: 5 },
        { type: "objective", text: "ケージを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cage", label: "ケージを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの鶏が、全て、同じ方向を、向いている。向いている先は、あなたの背後。", duration: 5 },
        { type: "objective", text: "選卵機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sentaku", label: "選卵機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "sentaku" }, volume: 0.6 },
        { type: "subtitle", text: "選卵機が、動く。流れてくる卵の殻に、細かな、ひび。内側から、叩く音。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ondo2", label: "温度計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ondo2" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、孵卵の温度、三十七度で、止まる。部屋全体が、温かい。", duration: 5 },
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
        { type: "subtitle", text: "鶏舎の鶏が、一斉に、鳴き止む。完全な、静寂。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "niwatori-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの列の奥に、鶏の頭を、載せた人影。ゆっくり、首を、傾けながら、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "niwatori-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "niwatori-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "niwatori-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージが、開く。羽ばたく大群と共に、巨大な鶏頭の影が、鋭い嘴を、振り下ろす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "niwatori-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "niwatori-h2", visible: false },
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
        { type: "lights", group: "yg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鶏が、一羽ずつ、一斉に、鳴き始める。集荷場の扉に、無数の羽が、押し寄せる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "niwatori-h2", visible: true },
        { type: "move", target: "niwatori-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "niwatori-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "niwatori-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "niwatori-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養鶏場の夜明け前",
          text: "「うまれる」\n翌朝、集荷場の卵は、一つ、減っていた。割れた殻の中から、あなたに、似た、小さな顔が、覗いていた。",
        },
      ],
    })),
  ],
};
