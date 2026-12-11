import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「証明写真ボックス」の演出データ。
 * interact 連鎖、zone 発火、人影 shashin / shashin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoumei-photo-booth-owqu",
  title: "証明写真ボックス",
  intro: [
    "夜のモールの片隅。",
    "遠くで、エスカレーターの停止音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜のモール。証明写真機で、写真を撮る。", duration: 5 },
        { type: "objective", text: "撮影ボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "booth", label: "撮影ボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "一枚目の写真。あなたの背後のカーテンが、少し、開いている。", duration: 5 },
        { type: "objective", text: "料金投入口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "coin", label: "料金投入口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "coin" }, volume: 0.6 },
        { type: "subtitle", text: "二枚目の写真。カーテンの隙間に、目が、一つ。", duration: 5 },
        { type: "objective", text: "出力口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shutsu", label: "出力口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shutsu" }, volume: 0.6 },
        { type: "subtitle", text: "三枚目の写真。あなたは、写っていない。カーテンの影だけ。", duration: 5 },
        { type: "objective", text: "案内ポスターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "poster", label: "案内ポスターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "poster" }, volume: 0.6 },
        { type: "subtitle", text: "案内ポスターの「撮影は一人で」が、「二人で」に、書き換わる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "フラッシュが、焚かれる。まだ、シャッターは、押していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shashin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ボックスのカーテンの下に、足が、二本。撮影機の前に立つあなたの、背中の方を、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shashin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shashin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shashin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての写真が、一斉に出力される。どれにも、あなたの肩越しに、同じ顔が、近づいていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shashin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shashin2", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ボックスのカーテンが、内側から、ゆっくり、引き開けられる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shashin2", visible: true },
        { type: "move", target: "shashin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shashin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "証明写真ボックス",
          text: "「はい、笑って」\n翌朝、証明写真機から、一枚の写真が見つかった。笑うあなたの背後で、同じ顔が、笑っていた。",
        },
      ],
    })),
  ],
};
