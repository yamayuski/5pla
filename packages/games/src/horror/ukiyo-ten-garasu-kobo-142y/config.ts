import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガラス工房の吹き竿」の演出データ。
 * interact 連鎖、zone 発火、人影 garasu-hito / garasu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ukiyo-ten-garasu-kobo-142y",
  title: "ガラス工房の吹き竿",
  intro: [
    "夜のガラス工房。",
    "炉の唸り。",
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
        { type: "subtitle", text: "夜のガラス工房。最後の仕事。", duration: 5 },
        { type: "objective", text: "溶解炉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ro", label: "溶解炉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ro" }, volume: 0.6 },
        { type: "subtitle", text: "炉の中の溶けたガラスが、顔の形に、ゆっくり、盛り上がる。目が、あなたを、追う。", duration: 5 },
        { type: "objective", text: "吹き竿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fuki", label: "吹き竿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fuki" }, volume: 0.6 },
        { type: "subtitle", text: "吹き竿の先に、膨らむ玉。玉の内側に、貼りつく、手の、跡。", duration: 5 },
        { type: "objective", text: "徐冷炉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jorei", label: "徐冷炉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "jorei" }, volume: 0.6 },
        { type: "subtitle", text: "徐冷炉の扉の隙間に、白い息。中で、何かが、ガラス越しに、こちらを見て、いる。", duration: 5 },
        { type: "objective", text: "作品棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tana", label: "作品棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "作品棚のガラス玉。一つ一つ、人の顔。全員、同じ、苦しげな、表情。", duration: 5 },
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
        { type: "subtitle", text: "炉の中で、ぱちん、ぱちん、と、ガラスの弾ける音。何も、入れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "garasu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "炉の明かりの影、職人の人影。吹き竿を、咥えたまま、じっとしている。頬が、異様に、膨らむ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "garasu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "garasu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "garasu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "炉の炎が、一気に、白く、燃え上がる。職人の人影の頭が、風船のように、膨らみ、ガラスのように、透き通る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "garasu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "garasu-hito2", visible: false },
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
        { type: "lights", group: "ug", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工房の扉が、熱で、歪んで、開かなくなる。炉の炎が、あなたの方へ、伸びる。棚のガラス玉が、すべて、あなたを、見ている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ug", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "garasu-hito2", visible: true },
        { type: "move", target: "garasu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "garasu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "garasu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "garasu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガラス工房の吹き竿",
          text: "「あなたも、すきとおる」\n翌朝、工房の作品棚に、新しいガラス玉が一つ。中に、見覚えのある顔が、静かに、閉じ込められていた。",
        },
      ],
    })),
  ],
};
