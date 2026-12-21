import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牡蠣小屋の殻むき」の演出データ。
 * interact 連鎖、zone 発火、人影 kaki-ama / kaki-ama2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kakigoya-sarasara-ls15",
  title: "牡蠣小屋の殻むき",
  intro: [
    "冬の牡蠣小屋。",
    "潮の匂いが、濃くなる。",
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
        { type: "subtitle", text: "冬の牡蠣小屋。夜通し、殻を剥く。", duration: 5 },
        { type: "objective", text: "剥き台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mukidai", label: "剥き台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mukidai" }, volume: 0.6 },
        { type: "subtitle", text: "殻の山の高さが、さっきより、ずっと、高い。剥いていない殻が、増えている。", duration: 5 },
        { type: "objective", text: "殻の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kara", label: "殻の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kara" }, volume: 0.6 },
        { type: "subtitle", text: "氷の箱の中、氷の下から、青白い指が、数本、こちらを、掴もうとしている。", duration: 5 },
        { type: "objective", text: "氷の箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koori", label: "氷の箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "koori" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の数量が、三百から、三百一に。二重線で消した跡、にじんだ文字。", duration: 5 },
        { type: "objective", text: "出荷伝票を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denpyo", label: "出荷伝票を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "剥き台の上の牡蠣が、一斉に、口を、閉じた。しん、と、静まる。", duration: 5 },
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
        { type: "subtitle", text: "殻を開けると、中に、小さな目が、一つ。ぱち、と、瞬いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaki-ama", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、岩場に立つ、海女の人影。頭から、牡蠣殻が、ぼろぼろと、こぼれている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaki-ama", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaki-ama", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaki-ama2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "殻の山が、崩れる。牡蠣殻まみれの腕が、無数に、小屋の壁を突き破る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaki-ama2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaki-ama2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、潮で、膨らんで、開かない。殻の山の奥から、ずる、ずる、と、引きずる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaki-ama2", visible: true },
        { type: "move", target: "kaki-ama2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaki-ama2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaki-ama2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaki-ama2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牡蠣小屋の殻むき",
          text: "「ぜんぶ、むいて」\n翌朝、剥き台には、あなたの名前の伝票と、まだ、湿った、殻が、一つ、残っていた。",
        },
      ],
    })),
  ],
};
