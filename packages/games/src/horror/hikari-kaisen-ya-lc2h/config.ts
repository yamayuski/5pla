import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「光ファイバー工事の夜」の演出データ。
 * interact 連鎖、zone 発火、人影 hikari-kage / hikari-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hikari-kaisen-ya-lc2h",
  title: "光ファイバー工事の夜",
  intro: [
    "夜の路上工事。",
    "機械の、低い唸り。",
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
        { type: "subtitle", text: "夜間の路上工事。光回線を、つなぐ。", duration: 5 },
        { type: "objective", text: "融着機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yuuchaku", label: "融着機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "yuuchaku" }, volume: 0.6 },
        { type: "subtitle", text: "測定器の反射が、人の影の形。ケーブルの途中に、何かが、立っている。", duration: 5 },
        { type: "objective", text: "ケーブルドラムを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "drum", label: "ケーブルドラムを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "drum" }, volume: 0.6 },
        { type: "subtitle", text: "ケーブルドラムが、勝手に、巻き取られる。穴の中へ、引かれていく。", duration: 5 },
        { type: "objective", text: "測定器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sokuteiki", label: "測定器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "sokuteiki" }, volume: 0.6 },
        { type: "subtitle", text: "融着機の画面に、小さな、顔。瞬きを、している。", duration: 5 },
        { type: "objective", text: "工事札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fuda", label: "工事札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "工事札が、一枚、増えている。「立入禁止　内側から」。", duration: 5 },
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
        { type: "subtitle", text: "ケーブルの先から、光が、返ってきた。何も、つないでいない。向こうに、誰かが、いる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hikari-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "マンホールの穴から、手が、伸びている。指先に、光ファイバーを、絡めている。穴は、ゆっくり、広がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hikari-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hikari-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hikari-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "マンホールから、眩しい光が、噴き出す。光の中に、無数の目と、無数の手が、並ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hikari-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hikari-kage2", visible: false },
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
        { type: "subtitle", text: "作業車の扉が、ひとりでに、閉まる。マンホールから、光が、走り、車内の全ケーブルが、脈打つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hikari-kage2", visible: true },
        { type: "move", target: "hikari-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hikari-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hikari-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hikari-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "光ファイバー工事の夜",
          text: "「つながった、ね」\n翌朝、回線は、開通していた。ただし、行き先の端末が、毎晩、あなたの寝室だった。",
        },
      ],
    })),
  ],
};
