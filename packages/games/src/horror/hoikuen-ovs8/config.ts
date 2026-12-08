import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お昼寝の数」の演出データ。
 * ホール照明 group hall、お昼寝室 group nap、布団 lump-1〜9、人影 kid / sensei、扉 nap-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-ovs8",
  title: "お昼寝の数",
  intro: [
    "夜間保育の当直。子どもたちは、もう寝ている。",
    "名簿の数と、布団の数を、確かめて回る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.04, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間保育の当直。名簿は八人。みんな、寝ている。", duration: 5 },
        { type: "objective", text: "布団を数えて見回る" },
      ],
    },
    {
      id: "count1",
      when: { type: "interact", target: "roster", label: "名簿を確認する", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "八名。お迎えは、まだ一人も来ていない。", duration: 5 },
      ],
    },
    {
      id: "count-first",
      when: { type: "zone", center: [0, 1.5, 9], radius: 3 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "布団の膨らみは、八つ。寝息が重なって、きれいに揃っている。", duration: 5 },
      ],
    },
    {
      id: "nine",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "lump-9", visible: true },
        { type: "sound", sound: "breath", at: { node: "lump-9" }, volume: 0.5 },
        { type: "subtitle", text: "もう一度、数える。……九つ。真ん中の列に、新しい膨らみ。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "nine-look",
      when: { type: "look", target: "lump-9", maxAngleDeg: 30, maxDistance: 7 },
      requires: ["nine"],
      actions: [
        { type: "subtitle", text: "寝息だけが、子どもにしては、深くて長い。", duration: 4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "shift",
      when: { type: "lookAway", target: "lump-9", minAngleDeg: 80 },
      requires: ["nine"],
      actions: [
        { type: "visible", target: "lump-9", visible: false },
        { type: "visible", target: "lump-8", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "背を向けた間に、二つ、消えた。数え直すたびに、どれが本物か分からなくなる。", duration: 5 },
      ],
    },
    {
      id: "shift-back",
      when: { type: "after", trigger: "shift", delay: 8 },
      actions: [
        { type: "visible", target: "lump-8", visible: true },
        { type: "visible", target: "lump-9", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "布団が、さっきより一枚あなたに近い。", duration: 4 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "nap", on: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "drone", level: 0.25 },
        { type: "subtitle", text: "電気が落ちた。暗闇の中で、小さな足音が一人分、走り回る。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lights-on",
      when: { type: "after", trigger: "lights", delay: 4 },
      actions: [
        { type: "lights", group: "nap", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei", visible: true },
        { type: "subtitle", text: "保育士さんが入口に立っている。……当直は、あなた一人のはず。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "sensei-gone",
      when: { type: "lookAway", target: "sensei", minAngleDeg: 70 },
      requires: ["lights-on"],
      actions: [
        { type: "visible", target: "sensei", visible: false },
        { type: "door", door: "nap-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "nap-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "入口の扉が、閉まった。外から、鍵の音。", duration: 4 },
        { type: "objective", text: "布団を確かめる" },
      ],
    },
    {
      id: "check-nine",
      when: { type: "interact", target: "lump-9", label: "布団をめくる", maxDistance: 3 },
      requires: ["sensei-gone"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "visible", target: "lump-9", visible: false },
        { type: "sound", sound: "breath", at: { node: "lump-9" }, volume: 0.9 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "掛け布団の下には、誰もいない。……その代わり、後ろから、とん、と肩をつつかれた。", duration: 5 },
      ],
    },
    {
      id: "auto-kid",
      when: { type: "after", trigger: "sensei-gone", delay: 34 },
      unless: ["check-nine", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "visible", target: "lump-9", visible: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 138 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "布団がめくれて、小さな影がむくりと起き上がる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kid", maxAngleDeg: 20, maxDistance: 10 },
      requiresAny: ["check-nine", "auto-kid"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お昼寝の数",
          text: "保護者に連絡すると、「うちの子は、もう迎えに来ています」と全員が答えた。\n翌朝の名簿は、八人のまま。ただ、お昼寝室には九つ目の布団が敷かれていた。",
        },
      ],
    })),
  ],
};
