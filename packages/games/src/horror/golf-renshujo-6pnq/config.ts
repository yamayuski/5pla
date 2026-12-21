import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴルフ練習場の夜間打席」の演出データ。
 * カウンタ counter → dama → kyokyu → netto の interact 連鎖、zone 発火の球、人影 uchite / tamaotoko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "golf-renshujo-6pnq",
  title: "ゴルフ練習場の夜間打席",
  intro: [
    "閉場後のゴルフ練習場。",
    "遠くで、打球の音が、一度だけ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.025, 0.04, 0.025], density: 0.03 },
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
        { type: "subtitle", text: "閉場後のゴルフ練習場。打席の球数を、確認する。", duration: 5 },
        { type: "objective", text: "球数カウンタを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "counter", label: "球数カウンタを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "counter" }, volume: 0.6 },
        { type: "subtitle", text: "カウンタが、勝手に、増える。数字の単位が、「球」から、「人」に、変わる。", duration: 5 },
        { type: "objective", text: "マットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dama", label: "マットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dama" }, volume: 0.6 },
        { type: "subtitle", text: "マットに、打球の跡。全てが、あなたの足元へ、向かって、落ちている。", duration: 5 },
        { type: "objective", text: "ボール供給機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyokyu", label: "ボール供給機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyokyu" }, volume: 0.6 },
        { type: "subtitle", text: "供給機から、球が、止まらず、出てくる。全ての球に、目が、描かれている。", duration: 5 },
        { type: "objective", text: "ネット窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "netto", label: "ネット窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "netto" }, volume: 0.6 },
        { type: "subtitle", text: "ネットの向こうで、球が、一つずつ、立ち止まる。戻ってくる球に、顔が、ある。", duration: 5 },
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
        { type: "subtitle", text: "ネットが、大きく、たわむ。無数の球が、一斉に、こちらへ転がり始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "uchite", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣の打席に、ゴルファー。クラブを構えたまま、あなたの方を向いて、スイングを、止めている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "uchite", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "uchite", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tamaotoko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ネットの向こうの暗闇から、球を抱えた人影。無数の球が、足元から、こぼれ落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tamaotoko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tamaotoko", visible: false },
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
        { type: "lights", group: "gr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ネットの闇から、球の転がる音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tamaotoko", visible: true },
        { type: "move", target: "tamaotoko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tamaotoko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tamaotoko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tamaotoko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴルフ練習場の夜間打席",
          text: "「ナイスショット」\n翌朝、練習場のネットに、人の形の、大きな穴が、開いていた。カウンタは、「一人」で、止まっていた。",
        },
      ],
    })),
  ],
};
