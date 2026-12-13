import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漫画喫茶の個室ブース」の演出データ。
 * interact 連鎖、zone 発火、人影 manga-kage / manga-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "manga-kissa-booth-q-yg0j",
  title: "漫画喫茶の個室ブース",
  intro: [
    "終夜の漫画喫茶。",
    "ページの音。",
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
        { type: "subtitle", text: "終夜パックの漫画喫茶。通路を歩く。", duration: 5 },
        { type: "objective", text: "本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hondana", label: "本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "本棚の漫画の巻数が、飛んでいる。抜けた巻の位置に、薄暗い、隙間。奥から、視線。", duration: 5 },
        { type: "objective", text: "ドリンクバーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "drink", label: "ドリンクバーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "drink" }, volume: 0.6 },
        { type: "subtitle", text: "ドリンクバーの紙コップに、飲みかけの跡。口紅の、赤。", duration: 5 },
        { type: "objective", text: "受付を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uketsuke", label: "受付を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "受付に、誰もいない。「ブース十二室」の表示が、「十一室」に。", duration: 5 },
        { type: "objective", text: "ブース扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "booth", label: "ブース扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "ブースの扉に、内側から、爪の跡。さっきまで、あなたが、いた席。", duration: 5 },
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
        { type: "subtitle", text: "隣のブースで、ページを、めくる音。ひとつ、めくるたび、あなたの肩が、重くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "manga-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥、ブースの仕切りの上に、頭が、二つ、のぞいている。同じ髪型。同じ角度で、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "manga-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "manga-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "manga-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ブースの仕切りが、すべて、倒れる。同じ髪型の客が、全員、こちらを向き、ページを、めくり続ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "manga-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "manga-kage2", visible: false },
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
        { type: "lights", group: "mk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の自動ドアが、ロックされる。ブースの扉が、順に、きい、と、開いていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "manga-kage2", visible: true },
        { type: "move", target: "manga-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "manga-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "manga-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "manga-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漫画喫茶の個室ブース",
          text: "「つぎの、ページ」\n翌朝、ブース十二番の中には、読みかけの漫画が、伏せてあった。栞が、あなたの、写真だった。",
        },
      ],
    })),
  ],
};
