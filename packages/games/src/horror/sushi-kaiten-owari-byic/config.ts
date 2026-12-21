import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回転寿司の最後の一皿」の演出データ。
 * interact 連鎖、zone 発火、人影 itamae / itamae2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sushi-kaiten-owari-byic",
  title: "回転寿司の最後の一皿",
  intro: [
    "閉店後の寿司屋。",
    "冷蔵庫の唸りだけが、響く。",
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
        { type: "subtitle", text: "閉店後の回転寿司。レーンを洗浄する。", duration: 5 },
        { type: "objective", text: "レーンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lane", label: "レーンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "lane" }, volume: 0.6 },
        { type: "subtitle", text: "レーンに、皿が一枚。蓋付き。「お客様のご注文の品」。蓋は、開けられない。", duration: 5 },
        { type: "objective", text: "醤油差しを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shoyu", label: "醤油差しを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shoyu" }, volume: 0.6 },
        { type: "subtitle", text: "タブレットの注文履歴。「お一人様　後ろの席　三名」。", duration: 5 },
        { type: "objective", text: "注文タブレットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tablet", label: "注文タブレットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tablet" }, volume: 0.6 },
        { type: "subtitle", text: "醤油差しの醤油が、全部、血の色。注ぎ口から、髪の毛が、一本。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suisou", label: "水槽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "suisou" }, volume: 0.6 },
        { type: "subtitle", text: "水槽の魚が、全部、こちらを向く。目だけが、人の目。", duration: 5 },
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
        { type: "subtitle", text: "止まっているはずのレーンから、かたん、と小さな音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "itamae", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "レーンの向こうの厨房に、白い板前服の人影。顔の位置に、寿司桶の蓋。握る手だけが、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "itamae", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "itamae", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "itamae2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "レーンが猛烈に回転し、皿が飛び交う。板前の蓋が外れ、大きく裂けた口が、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "itamae2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "itamae2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レーンの回転が、速くなる。皿が、出口の前に、積み上がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "itamae2", visible: true },
        { type: "move", target: "itamae2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "itamae2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回転寿司の最後の一皿",
          text: "「へい、お待ち」\n翌朝、レーンの最後の皿の上に、あなたの腕時計が、握られていた。",
        },
      ],
    })),
  ],
};
