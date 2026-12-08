import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「監視台」の演出データ。
 * 照明 group pool/under、人影 s1〜s3（水面）/ lifeguard（監視台）、扉 entrance。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kanshidai-b2u4",
  title: "監視台",
  intro: [
    "閉館後の市民プール。最後の見回りを任された。",
    "水面を、監視台から見張る。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 10] },
  fog: { color: [0.04, 0.06, 0.08], density: 0.012 },
  ambient: { intensity: 0.25, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉館後の屋内プール。水面は、静かに揺れている。", duration: 5 },
        { type: "objective", text: "監視台のそばで水面を見張る" },
      ],
    },
    {
      id: "board",
      when: { type: "interact", target: "ring-board", label: "浮き輪の数を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "浮き輪 三つ。使用なし。……壁には、二つしか掛かっていない。", duration: 5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "sound", sound: "drip", at: { node: "water" }, volume: 0.4 },
        { type: "subtitle", text: "水面に、人の頭のようなものが浮いている。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "見直すと、波紋だけ。", duration: 3 },
      ],
    },
    {
      id: "whistle",
      when: { type: "interact", target: "whistle", label: "笛を吹く", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.8 },
        { type: "subtitle", text: "ピィィィ。……響いた笛の音に合わせて、水の底から、数回、叩き返す音。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "sound", sound: "breath", at: { node: "water" }, volume: 0.5 },
        { type: "subtitle", text: "水面に、頭が二つ。……三つ？ プールの端のレーンに、等間隔で並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "s3", minAngleDeg: 65 },
      requires: ["s2"],
      actions: [
        { type: "move", target: "s2", to: [-2, 0.35, 8], duration: 2 },
        { type: "move", target: "s3", to: [-2.5, 0.35, 11], duration: 2 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "pool", on: false },
        { type: "lights", group: "under", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "天井の照明が落ちた。プールの底から、青い灯りだけが、水面を照らす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "outline",
      when: { type: "after", trigger: "lights", delay: 3 },
      actions: [
        { type: "visible", target: "lifeguard", visible: true },
        { type: "subtitle", text: "監視台の上に、赤いジャケットの監視員が座っている。……あなたは、さっきまで、そこに座っていた。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
      ],
    },
    {
      id: "lock",
      when: { type: "after", trigger: "outline", delay: 8 },
      actions: [
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.9 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "objective", text: "出口を確かめる" },
        { type: "subtitle", text: "出入口の扉が、閉まった。", duration: 5 },
      ],
    },
    {
      id: "exit-try",
      when: { type: "interact", target: "rules", label: "出口を確かめる", maxDistance: 3 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "rattle", at: { node: "entrance" }, volume: 0.8 },
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "鍵は、監視台の上の人が握っている。水面の三つの頭が、いっせいに、こちらを向いた。", duration: 5 },
      ],
    },
    {
      id: "auto-exit",
      when: { type: "after", trigger: "lock", delay: 34 },
      unless: ["exit-try", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "lifeguard", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["exit-try", "auto-exit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lifeguard" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lifeguard" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "監視台",
          text: "翌朝、プールの水位は一割ほど下がっていた。\n浮き輪が三つ、水面に浮かんでいた。どれも、内側から、誰かが握りしめた形に歪んでいた。",
        },
      ],
    })),
  ],
};
