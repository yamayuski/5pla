import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「炭焼き小屋の窯守」の演出データ。
 * interact 連鎖、zone 発火、人影 sumi-kage / sumi-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sumiyaki-goya-kamado-cn8i",
  title: "炭焼き小屋の窯守",
  intro: [
    "山の炭焼き小屋。",
    "炭の、はぜる音。",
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
        { type: "subtitle", text: "山の炭焼き小屋。窯の火を、守る。", duration: 5 },
        { type: "objective", text: "炭窯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sumigama", label: "炭窯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sumigama" }, volume: 0.6 },
        { type: "subtitle", text: "薪の数が、足りない。一本、窯に、入れた覚えが、ない。誰かが、焚べた。", duration: 5 },
        { type: "objective", text: "薪を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "maki", label: "薪を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "maki" }, volume: 0.6 },
        { type: "subtitle", text: "煙突口の煙が、小屋の中へ、逆流する。煙が、人の指の形に、伸びる。", duration: 5 },
        { type: "objective", text: "煙突口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "entotsu", label: "煙突口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "entotsu" }, volume: 0.6 },
        { type: "subtitle", text: "火の番帳に、煤の指跡。「ひとり、足りない」。", duration: 5 },
        { type: "objective", text: "火の番帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hinoban", label: "火の番帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hinoban" }, volume: 0.6 },
        { type: "subtitle", text: "窯の中から、こつ、こつ、と、内側を叩く音。", duration: 5 },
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
        { type: "subtitle", text: "煙の色が、青に、変わった。窯の中で、ぱち、と、骨のような音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sumi-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "煙の向こうに、炭のように、黒い人影。立ち尽くして、いる。輪郭が、煙と、一緒に、揺れる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sumi-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sumi-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sumi-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窯の扉が、開く。真っ赤な炭の中から、黒焦げの腕が、這い出し、あなたの足首を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sumi-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sumi-kage2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、煙で、見えない。窯の扉が、内側から、ゆっくり、軋んで、開き始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sumi-kage2", visible: true },
        { type: "move", target: "sumi-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sumi-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sumi-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sumi-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "炭焼き小屋の窯守",
          text: "「あつかった、ぞ」\n翌朝、窯からは、炭が、一本、出た。人の背丈ほどの、長さで、あなたの服の、ボタンが、焼き付いていた。",
        },
      ],
    })),
  ],
};
