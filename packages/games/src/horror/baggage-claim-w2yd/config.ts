import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「手荷物受取所」の演出データ。
 * 周回するベルト上の荷物 bag-1〜3 と、赤い自分の荷物 mybag / mybag-2 / mybag-3（調べて取れる）。表示板 board / board-b、
 * 入国側の戸 gate-d、灯り group hall、最後に mybag-3 から這い出る crawler。フック：beltStop / beltFast / showBoard / bagOut。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "baggage-claim-w2yd",
  title: "手荷物受取所",
  intro: [
    "最終便で着いた地方空港。到着ロビーには、もう誰もいない。",
    "預けた赤いスーツケースが出てくるのを待つ。ベルトがゴトゴトと回り続けている。",
  ],
  spawn: { position: [-2.8, 1.6, 2.2], lookAt: [0, 1.0, 8] },
  fog: { color: [0.025, 0.03, 0.03], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.9, 0.95, 1] },
  flashlight: { enabled: false, intensity: 0.55, angleDeg: 42, range: 13, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: [0, 0.5, 8], volume: 0.4 },
        { type: "subtitle", text: "黒い荷物が、ベルトの上をゆっくり周回している。自分のは、まだ出てこない。", duration: 5 },
        { type: "objective", text: "赤いスーツケースを待つ" },
      ],
    },
    {
      id: "mybag-in",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "mybag", visible: true },
        { type: "sound", sound: "chime", at: [0, 2.5, 8], volume: 0.6 },
        { type: "subtitle", text: "（ピンポーン）受取所3番に、お客様のお荷物が出てまいります。", duration: 5 },
        { type: "objective", text: "赤いスーツケースを取る（E）" },
      ],
    },
    {
      id: "take-1",
      when: { type: "interact", target: "mybag", label: "荷物を取る", maxDistance: 2.6 },
      requires: ["mybag-in"],
      actions: [
        { type: "visible", target: "mybag", visible: false },
        { type: "sound", sound: "thud", at: { node: "mybag" }, volume: 0.6 },
        { type: "subtitle", text: "取った。……重い。小さな荷物のはずなのに、中で何かが身じろぎした気がした。", duration: 6 },
        { type: "heartbeat", bpm: 76 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "take-1-auto",
      when: { type: "time", at: 80 },
      unless: ["take-1"],
      actions: [
        { type: "visible", target: "mybag", visible: false },
        { type: "subtitle", text: "赤い荷物が、ベルトの奥へ消えた。取り損ねた。", duration: 4 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "mybag-2-in",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "mybag-2", visible: true },
        { type: "custom", name: "showBoard" },
        { type: "sound", sound: "chime", at: [0, 2.5, 8], volume: 0.6 },
        { type: "subtitle", text: "もう一つ、同じ赤いスーツケース。名札も同じ。表示板は「お客様のお荷物は 三個です」。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "take-2",
      when: { type: "interact", target: "mybag-2", label: "荷物を取る", maxDistance: 2.6 },
      requires: ["mybag-2-in"],
      actions: [
        { type: "visible", target: "mybag-2", visible: false },
        { type: "sound", sound: "rattle", at: { node: "mybag-2" }, volume: 0.6 },
        { type: "subtitle", text: "同じ重さ。同じ名札。なのに、こちらの方が、少しだけあたたかい。", duration: 5 },
      ],
    },
    {
      id: "belt-fast",
      when: { type: "time", at: 140 },
      actions: [
        { type: "custom", name: "beltFast" },
        { type: "sound", sound: "rumble", at: [0, 0.5, 8], volume: 0.9 },
        { type: "sound", sound: "static", at: [0, 2.5, 8], volume: 0.5 },
        { type: "subtitle", text: "アナウンス「……お客様のお荷物は、お客様をお待ちです。お早めに、お引き取りください」", duration: 6 },
        { type: "drone", level: 0.2 },
      ],
    },
    {
      id: "mybag-3-in",
      when: { type: "time", at: 170 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "visible", target: "mybag-3", visible: true },
        { type: "sound", sound: "breath", at: [0, 0.8, 8], volume: 0.6 },
        { type: "subtitle", text: "照明が落ちて、戻った。三つ目の赤い荷物が、ベルトを回っている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    { id: "hall-back", when: { type: "after", trigger: "mybag-3-in", delay: 2.5 }, actions: [{ type: "lights", group: "hall", on: true }, { type: "flicker", duration: 0.8 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 215 },
      actions: [
        { type: "custom", name: "beltStop" },
        { type: "door", door: "gate-d", state: "slam" },
        { type: "door", door: "gate-d", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.9 },
        { type: "lights", group: "hall", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "ベルトが止まった。入国側の戸が閉まり、灯りが消える。三つ目の赤い荷物が、すぐそばに止まっている。", duration: 7 },
        { type: "objective", text: "出口へ向かう" },
      ],
    },
    {
      id: "bag-open",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "custom", name: "bagOut" },
        { type: "visible", target: "crawler", visible: true },
        { type: "sound", sound: "breath", at: { node: "crawler" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ジジジ、とファスナーの音。ふたが開き、中から、髪の長い何かが這い出てくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "crawler", maxAngleDeg: 22, maxDistance: 12 },
      requires: ["bag-open"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "crawler" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "visible", target: "crawler", visible: true }, { type: "jumpscare", figure: "crawler" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "手荷物受取所",
          text: "翌朝、清掃員は受取所3番で持ち主不明の赤いスーツケースを見つけた。\n名札の名前は、昨夜の最終便の乗客名簿の最後の一人と一致した。ファスナーは、内側から閉じられていた。",
        },
      ],
    })),
  ],
};
