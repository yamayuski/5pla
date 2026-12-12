import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「羊の放牧小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 hitsuji-h / hitsuji-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hitsuji-hogyu-goya-j065",
  title: "羊の放牧小屋",
  intro: [
    "夜の牧場の羊舎。",
    "羊の、息づかい。",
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
        { type: "subtitle", text: "夜の牧場の羊舎。頭数を、数える。", duration: 5 },
        { type: "objective", text: "柵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "saku", label: "柵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "頭数が、一頭、多い。数え直すたび、一頭、増える。増えた羊の、足が、長い。", duration: 5 },
        { type: "objective", text: "干し草を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hoshikusa", label: "干し草を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hoshikusa" }, volume: 0.6 },
        { type: "subtitle", text: "干し草の中に、人の寝た跡。毛布に、羊毛が、からみついている。", duration: 5 },
        { type: "objective", text: "鈴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "suzu3", label: "鈴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "suzu3" }, volume: 0.6 },
        { type: "subtitle", text: "鈴の音が、近づく。首に、鈴をつけた、何かが、あなたの周りを、回っている。", duration: 5 },
        { type: "objective", text: "毛刈り台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kegari", label: "毛刈り台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kegari" }, volume: 0.6 },
        { type: "subtitle", text: "毛刈り台に、毛皮が、一枚。人の形に、刈られている。", duration: 5 },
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
        { type: "subtitle", text: "羊が、一斉に、こちらを、向く。数十の、横長の瞳孔。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hitsuji-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "柵の中に、羊の群れ。一頭だけ、二本足で、立っている。毛皮の下から、人の顔が、のぞいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hitsuji-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hitsuji-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hitsuji-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "羊の群れが、一斉に、二本足で、立ち上がる。毛皮が、割れ、無数の人の顔が、笑って、あなたに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hitsuji-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hitsuji-h2", visible: false },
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
        { type: "lights", group: "hj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "羊が、通路を、ぎっしり、埋める。出口への道が、毛の海に、なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hitsuji-h2", visible: true },
        { type: "move", target: "hitsuji-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hitsuji-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitsuji-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitsuji-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "羊の放牧小屋",
          text: "「一匹、足りない」\n翌朝、羊は、一頭、増えていた。毛皮の下から、あなたの腕時計の音が、聞こえた。",
        },
      ],
    })),
  ],
};
