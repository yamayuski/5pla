import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「風呂敷の引っ越し」の演出データ。
 * interact 連鎖、zone 発火、人影 kekkai-hito / kekkai-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "furoshiki-hikkoshi-x29x",
  title: "風呂敷の引っ越し",
  intro: [
    "夜の空き家。",
    "畳が、ぎし、と、鳴る。",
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
        { type: "subtitle", text: "夜の空き家。荷を、包む。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの奥、古い風呂敷が、積まれている。どれも、人の形に、膨らんでいる。", duration: 5 },
        { type: "objective", text: "風呂敷包みを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsutsumi", label: "風呂敷包みを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsutsumi" }, volume: 0.6 },
        { type: "subtitle", text: "包みの膨らみが、増している。結び目から、髪が、一筋、はみ出る。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "danbo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールの中身が、全部、風呂敷包みに、入れ替わっている。", duration: 5 },
        { type: "objective", text: "柱時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "柱時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "柱時計が、逆に、回る。引き渡しの時刻まで、あと、一時間。", duration: 5 },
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
        { type: "subtitle", text: "包みの結び目が、きゅ、と、独りでに、締まった。中で、何かが、身じろぎする。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kekkai-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "襖の隙間、畳に正座する影。風呂敷で、顔を、包んでいる。結び目が、きつく、締まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kekkai-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kekkai-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kekkai-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "風呂敷が、はらり、と、ほどける。中身は、顔ではなく、無数の、結び目だった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kekkai-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kekkai-hito2", visible: false },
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
        { type: "lights", group: "fh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "座敷の襖が、全て、内から、結ばれたように、開かない。包みが、畳を、這ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kekkai-hito2", visible: true },
        { type: "move", target: "kekkai-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kekkai-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kekkai-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kekkai-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "風呂敷の引っ越し",
          text: "「つつんで、あげる」\n翌朝、座敷には、引っ越し屋が、見つけた、風呂敷包みが一つ。人の背丈ほどあった。",
        },
      ],
    })),
  ],
};
