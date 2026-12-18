import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「理科準備室の人体模型」の演出データ。
 * interact 連鎖、zone 発火、人影 rk-hito / rk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rika-s-a2-no0l",
  title: "理科準備室の人体模型",
  intro: [
    "夜の理科準備室。",
    "薬品の匂い、蛍光灯の唸り。",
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
        { type: "subtitle", text: "放課後の片付け。人体模型の臓器を、確かめる。", duration: 5 },
        { type: "objective", text: "人体模型を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mokei", label: "人体模型を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mokei" }, volume: 0.6 },
        { type: "subtitle", text: "標本棚の瓶が、一つ、揺れる。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hyouhon", label: "標本棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "hyouhon" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡の接眼部から、人の息遣い。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kenbi", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kenbi" }, volume: 0.6 },
        { type: "subtitle", text: "実験台の下で、何かが、床を、擦る。", duration: 5 },
        { type: "objective", text: "実験台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jikken", label: "実験台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "jikken" }, volume: 0.6 },
        { type: "subtitle", text: "人体模型の足が、半歩、動く。", duration: 5 },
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
        { type: "subtitle", text: "模型の胸は、空洞。心臓だけが、まだ、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "実験台の向こう。皮膚の剥がれた人影が、顕微鏡を、覗いたまま、首だけ、こちらへ、回す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "標本瓶が、棚から、一斉に、落ち、皮膚のない人影が、割れた硝子の上を、駆け寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rk-hito2", visible: false },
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
        { type: "lights", group: "rk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "準備室の戸に、内側から、鍵が、かかる。蛍光灯が、一本ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rk-hito2", visible: true },
        { type: "move", target: "rk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "理科準備室の人体模型",
          text: "「かえして」\n翌朝、理科室の模型の胸に、新しい、臓器が、一式、収まっている。あなたの席は、空いている。",
        },
      ],
    })),
  ],
};
