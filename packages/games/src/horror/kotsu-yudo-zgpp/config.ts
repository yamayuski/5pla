import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「片側交互通行の誘導員」の演出データ。
 * 仮設信号 signal の interact 連鎖、人影 worker / car-ghost、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kotsu-yudo-zgpp",
  title: "片側交互通行の誘導員",
  intro: [
    "夜間の道路工事区間。",
    "工事灯のオレンジだけが、路面を照らしている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間の道路工事。誘導員として、仮設信号と誘導棒で、車を片側ずつ通す。", duration: 5 },
        { type: "objective", text: "信号を切り替える" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "signal", label: "信号を切り替える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "signal" }, volume: 0.5 },
        { type: "subtitle", text: "赤。対向の車列が、止まった。……こちらの側に、車列は、ない。", duration: 5 },
        { type: "objective", text: "もう一度、切り替える" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "signal", label: "もう一度、切り替える", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "青。待っていた車が、動き出す音。ヘッドライトは、見えない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "掘削穴の傍に、作業員。ヘルメットが、穴の中を向いたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "signal", label: "最後に、切り替える", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "signal" }, volume: 0.6 },
        { type: "subtitle", text: "赤と青が、同時に点いた。対向車線の暗がりが、じわりと、近い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "car-ghost", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "路面の奥に、ヘッドライトのない車影。エンジンの音だけが、している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "car-ghost", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "car-ghost", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "works", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工事灯が、全部、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "works", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "car-ghost", visible: true },
        { type: "move", target: "car-ghost", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "car-ghost", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "car-ghost" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "car-ghost" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "片側交互通行の誘導員",
          text: "ヘッドライトが、点いた。\n翌朝、道路工事の日報には、誘導員の人数が一名、「事故により欠員」と記載されていた。",
        },
      ],
    })),
  ],
};
