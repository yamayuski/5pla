import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「玄関のたたき」の演出データ。
 * interact 連鎖、zone 発火、人影 gest / gest2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kourei-kaji-genkan-x2j6",
  title: "玄関のたたき",
  intro: [
    "夜の実家。",
    "遠くで、玄関の軋み。",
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
        { type: "subtitle", text: "夜の実家の玄関。靴を、並べ直す。", duration: 5 },
        { type: "objective", text: "靴箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "getabako", label: "靴箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "getabako" }, volume: 0.6 },
        { type: "subtitle", text: "たたきに、見知らぬ靴。サイズは、あなたと、同じ。泥が、まだ、湿っている。", duration: 5 },
        { type: "objective", text: "たたきの靴を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kutsu", label: "たたきの靴を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kutsu" }, volume: 0.6 },
        { type: "subtitle", text: "靴箱の最上段に、家族の靴が、人数分。ただし、一足、多い。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kasa3", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kasa3" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、濡れている。外は、今夜、晴れていた。", duration: 5 },
        { type: "objective", text: "玄関の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "genkan", label: "玄関の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "genkan" }, volume: 0.6 },
        { type: "subtitle", text: "玄関の鍵が、かちゃり、と、回る。内側から、回る。", duration: 5 },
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
        { type: "subtitle", text: "玄関の外から、誰かの、靴音。止まって、じっと、している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gest", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、玄関を見つめる、人影。家族の誰にも、似ていない。靴を、履いたまま、上がっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gest", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gest", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gest2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "靴箱の全ての扉が、一斉に、開く。靴を履いた人影が、土足で、廊下を、突進する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gest2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gest2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の扉が、開く。誰もいない外から、靴音だけが、入ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gest2", visible: true },
        { type: "move", target: "gest2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gest2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gest2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gest2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "玄関のたたき",
          text: "「ただいま」\n翌朝、家族は、玄関の靴が一足、増えているのを、不思議がった。見覚えは、なかった。",
        },
      ],
    })),
  ],
};
