import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「斎場の控室」の演出データ。
 * interact 連鎖、zone 発火、人影 sanretsu / sanretsu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sougi-kaikan-tsuya-pa5o",
  title: "斎場の控室",
  intro: [
    "夜の斎場の控室。",
    "遠くで、読経の、低い声。",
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
        { type: "subtitle", text: "夜の斎場。通夜の受付を、手伝う。", duration: 5 },
        { type: "objective", text: "芳名帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "houmei", label: "芳名帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "houmei" }, volume: 0.6 },
        { type: "subtitle", text: "芳名帳の名前が、増えている。筆跡は、全て、あなた。日付は、明日。", duration: 5 },
        { type: "objective", text: "遺影を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ei", label: "遺影を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ei" }, volume: 0.6 },
        { type: "subtitle", text: "遺影の写真が、少し、ぼやける。輪郭が、見覚えのある顔に、近づく。", duration: 5 },
        { type: "objective", text: "線香台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senko", label: "線香台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "senko" }, volume: 0.6 },
        { type: "subtitle", text: "線香が、一本、勝手に、折れる。灰が、人の形に、崩れる。", duration: 5 },
        { type: "objective", text: "座布団の列を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "zabuton", label: "座布団の列を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団の列。誰も、座っていないのに、窪みが、増えていく。", duration: 5 },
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
        { type: "subtitle", text: "線香の煙が、まっすぐ、立たない。誰かが、吸い込んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sanretsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "喪服の人影が、一人、座布団に、座っている。深く頭を垂れ、肩が、小刻みに、笑うように、震えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sanretsu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sanretsu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sanretsu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "遺影の顔が、あなたの顔に、変わる。喪服の全員が、一斉に、立ち上がり、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sanretsu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sanretsu2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "読経が、始まる。声は、控室の、四方の壁から。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sanretsu2", visible: true },
        { type: "move", target: "sanretsu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sanretsu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanretsu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanretsu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "斎場の控室",
          text: "「ご愁傷さまです」\n翌朝、斎場の控室の芳名帳に、故人の名前が、書き足されていた。あなたの、名前だった。",
        },
      ],
    })),
  ],
};
