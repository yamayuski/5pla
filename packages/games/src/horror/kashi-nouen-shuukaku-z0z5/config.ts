import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貸し農園の夜間収穫」の演出データ。
 * interact 連鎖、zone 発火、人影 nouen-hito / nouen-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kashi-nouen-shuukaku-z0z5",
  title: "貸し農園の夜間収穫",
  intro: [
    "夜の市民農園。",
    "土を掘る音。",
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
        { type: "subtitle", text: "夜の市民農園。見張りに立つ。", duration: 5 },
        { type: "objective", text: "畝を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "une", label: "畝を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "une" }, volume: 0.6 },
        { type: "subtitle", text: "さっき確かに、そこにあった大根の列が、一本分、抜けている。穴の形は、手。", duration: 5 },
        { type: "objective", text: "大根を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daikon", label: "大根を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daikon" }, volume: 0.6 },
        { type: "subtitle", text: "大根の、根の先に、細い、指が、生えている。抜くと、土が、温かい。", duration: 5 },
        { type: "objective", text: "鍬を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kuwa", label: "鍬を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kuwa" }, volume: 0.6 },
        { type: "subtitle", text: "鍬の刃に、血ではなく、赤い土。畑の土の色では、ない。", duration: 5 },
        { type: "objective", text: "区画札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kukaku", label: "区画札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kukaku" }, volume: 0.6 },
        { type: "subtitle", text: "区画札の名前が、あなたの名前に、すり替わっている。「収穫まで　あと一日」。", duration: 5 },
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
        { type: "subtitle", text: "畑の端で、ざく、ざく、と、土を、掘る音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nouen-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畝の間に、土まみれの人影。しゃがんで、大根を、抜く動作を、している。頭が、畑に、刺さっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nouen-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nouen-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nouen-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "畝が、一斉に、盛り上がる。土の中から、白い、大根のような脚が、何十本も、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nouen-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nouen-hito2", visible: false },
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
        { type: "lights", group: "kn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸の外、畝が、盛り上がり、道をふさぐ。土の下から、鍬の音が、小屋に、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nouen-hito2", visible: true },
        { type: "move", target: "nouen-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nouen-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nouen-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nouen-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貸し農園の夜間収穫",
          text: "「しゅうかく、のじかん」\n翌朝、十七番区画の畝に、人一人分の、新しい畝ができていた。区画札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
