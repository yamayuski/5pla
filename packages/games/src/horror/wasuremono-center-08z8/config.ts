import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遺失物センターの預かり品」の演出データ。
 * interact 連鎖、zone 発火、人影 mochinushi / mochinushi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "wasuremono-center-08z8",
  title: "遺失物センターの預かり品",
  intro: [
    "夜の駅。",
    "遠くで、始発前の清掃の音。",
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
        { type: "subtitle", text: "夜の駅。遺失物センターで、棚卸しをする。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "傘の名札が、全て、同じ名前。あなたの苗字。持ち主は、誰も、取りに来ない。", duration: 5 },
        { type: "objective", text: "預かり棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "azukari", label: "預かり棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "azukari" }, volume: 0.6 },
        { type: "subtitle", text: "預かり棚の奥。あなたが昔、失くした、財布と、鍵と、ぬいぐるみ。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daicho", label: "台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "daicho" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最終行。「預かり物　あなた　発見場所　この部屋」。", duration: 5 },
        { type: "objective", text: "鞄の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaban", label: "鞄の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kaban" }, volume: 0.6 },
        { type: "subtitle", text: "鞄の山の一つから、人の呼吸音。ジッパーが、内側から、ゆっくり、下りる。", duration: 5 },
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
        { type: "subtitle", text: "傘立ての傘が、一本、ぱさり、と倒れる。誰も、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mochinushi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥に、傘を握った人影。あなたに、名札を見せている。「持ち主」と書かれた、あなたの名札を。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mochinushi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mochinushi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mochinushi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての傘が開く。傘の内側から、無数の顔が、あなたを、見下ろしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mochinushi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mochinushi2", visible: false },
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
        { type: "lights", group: "ws", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "傘が、一本ずつ、開きながら、通路を埋めていく。出口が、傘の海に、沈む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ws", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mochinushi2", visible: true },
        { type: "move", target: "mochinushi2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mochinushi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mochinushi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mochinushi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遺失物センターの預かり品",
          text: "「お預かり、でした」\n翌朝、遺失物センターの棚に、あなたの鞄が、一つ、増えていた。取りに来る人は、いなかった。",
        },
      ],
    })),
  ],
};
