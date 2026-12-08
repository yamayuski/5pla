import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「庫内」の演出データ。
 * 温度表示 temp / temp-b / temp-c、庫内灯 group cold、パレット pallet（突き当たり。調べる）、扉 freezer-door、
 * 霜まみれの作業員 frozen1〜3。フック：breath。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "freezer-warehouse-d9tl",
  title: "庫内",
  intro: [
    "冷凍倉庫の夜勤。ピッキング指示のパレットを、最奥の棚から取ってくるだけの仕事だ。",
    "庫内は零下二十五度。入室は三十分まで、と扉に書いてある。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.3, 14] },
  fog: { color: [0.55, 0.65, 0.7], density: 0.03 },
  ambient: { intensity: 0.14, color: [0.8, 0.92, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 14, color: [0.95, 1, 1] },
  walkSpeed: 0.08,
  droneLevel: 0.06,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "custom", name: "breath" },
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "吐く息が白く凍る。ラックの影が、通路に格子の縞を落としている。", duration: 5 },
        { type: "objective", text: "突き当たりのパレットを確認する" },
      ],
    },
    {
      id: "pallet-check",
      when: { type: "interact", target: "pallet", label: "パレットを確認する", maxDistance: 2.6 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pallet" }, volume: 0.6 },
        { type: "subtitle", text: "「パレット No.0」。中身は、段ボールではなく、氷漬けの……作業着だった。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
        { type: "objective", text: "扉へ戻る" },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "temp-b",
      when: { type: "time", at: 55 },
      actions: [
        { type: "visible", target: "temp", visible: false },
        { type: "visible", target: "temp-b", visible: true },
        { type: "sound", sound: "buzz", at: [0, 2.3, 0.2], volume: 0.5 },
        { type: "subtitle", text: "入口の温度表示が「-40℃」に変わった。入室の制限時間の欄が、空白になっている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "frozen2-show",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "frozen2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ラックの途中に、霜だらけの作業員が立っている。まつげまで凍りついて、こちらを向いたまま。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "frozen2-gone",
      when: { type: "lookAway", target: "frozen2", minAngleDeg: 70 },
      requires: ["frozen2-show"],
      actions: [
        { type: "visible", target: "frozen2", visible: false },
        { type: "visible", target: "frozen1", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離すと、別の位置に、同じ姿の作業員が立っている。", duration: 4 },
      ],
    },
    {
      id: "lights-flicker",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "cold", on: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.8 },
        { type: "flashlight", state: "on" },
        { type: "subtitle", text: "庫内灯が落ちた。扉の方向から、重い物を引きずる音がする。", duration: 5 },
        { type: "drone", level: 0.2 },
      ],
    },
    { id: "lights-back", when: { type: "after", trigger: "lights-flicker", delay: 3 }, actions: [{ type: "lights", group: "cold", on: true }, { type: "flicker", duration: 1 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "door-shut",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "freezer-door", state: "slam" },
        { type: "door", door: "freezer-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 1 },
        { type: "visible", target: "temp-b", visible: false },
        { type: "visible", target: "temp-c", visible: true },
        { type: "lights", group: "cold", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "断熱扉が閉まり、庫内灯がすべて消えた。温度表示は「-273℃ 在室 二名」。非常ボタンの方へ。", duration: 7 },
      ],
    },
    {
      id: "frozen3-show",
      when: { type: "after", trigger: "door-shut", delay: 8 },
      actions: [
        { type: "visible", target: "frozen3", visible: true },
        { type: "move", target: "frozen3", to: [0, 0, 12], duration: 20 },
        { type: "sound", sound: "breath", at: { node: "frozen3" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "ライトの先、突き当たりのパレットの前に、赤い作業着の人影。氷を踏み砕きながら、近づいてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "frozen3", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["frozen3-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "frozen3" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "frozen3", visible: true }, { type: "jumpscare", figure: "frozen3" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "庫内",
          text: "翌朝、日勤の作業員が扉を開けると、庫内の入室記録は「入室二名・退室一名」だった。\nパレットNo.0には、昨日の夜勤の作業着が、霜をまとって座っていた。",
        },
      ],
    })),
  ],
};
