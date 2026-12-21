import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨物列車の車掌室」の演出データ。
 * 点検表 tenken7 → kamusen → koho9 → shingo6 の interact 連鎖、zone 発火の軋み、人影 shashou / shashou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamotsu-sharyo-koshou-2ygk",
  title: "貨物列車の車掌室",
  intro: [
    "夜の貨物列車。",
    "レールの継ぎ目の音が、一定の間隔で、続く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.04 },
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
        { type: "subtitle", text: "夜の貨物列車。連結状況を確認する。", duration: 5 },
        { type: "objective", text: "点検表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenken7", label: "点検表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenken7" }, volume: 0.6 },
        { type: "subtitle", text: "編成の欄。「四十二両」。昨日は四十一、その前は四十。数字の隣に、手形が、押されている。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kamusen", label: "無線を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kamusen" }, volume: 0.6 },
        { type: "subtitle", text: "無線の向こうの運転士。「こちらは、先頭だけ。車掌、お前は、誰だ」。", duration: 5 },
        { type: "objective", text: "後方窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koho9", label: "後方窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "koho9" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の後続に、見知らぬ貨車が、連結されていく。扉の隙間から、手が、揺れている。", duration: 5 },
        { type: "objective", text: "信号灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shingo6", label: "信号灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shingo6" }, volume: 0.6 },
        { type: "subtitle", text: "信号の赤が、点滅する。その度、車内の足音が、一歩、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "貨車の連結器が、一斉に、軋む。車輪の音が、人の悲鳴に、重なって聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shashou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "後方窓の外、連結器の上に、カンテラを持った車掌の影。窓の外から、点検を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shashou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shashou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shashou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "後方窓の外から、無数の貨車の影を背負って、這い上がる人影が、手を窓に、掛ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shashou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shashou2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "後ろの貨車から、扉の開く音が、順に、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shashou2", visible: true },
        { type: "move", target: "shashou2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shashou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨物列車の車掌室",
          text: "「編成　42両」\n翌朝の車庫で、貨物列車の最後尾に、見覚えのない貨車が、一両、増えていた。扉の内側に、あなたの車掌帽が、掛かっていた。",
        },
      ],
    })),
  ],
};
