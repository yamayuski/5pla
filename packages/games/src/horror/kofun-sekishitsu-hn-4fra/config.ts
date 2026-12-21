import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古墳の石室見学」の演出データ。
 * interact 連鎖、zone 発火、人影 shiki / shiki2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kofun-sekishitsu-hn-4fra",
  title: "古墳の石室見学",
  intro: [
    "夜の古墳の石室。",
    "地中の、土の匂い。",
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
        { type: "subtitle", text: "夜の古墳。石室の、最終点検をする。", duration: 5 },
        { type: "objective", text: "石棺を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sekkan", label: "石棺を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "sekkan" }, volume: 0.6 },
        { type: "subtitle", text: "石棺の蓋の隙間が、さっきより、広い。内側に、爪で引いた、線。", duration: 5 },
        { type: "objective", text: "副葬品ケースを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fukusou", label: "副葬品ケースを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukusou" }, volume: 0.6 },
        { type: "subtitle", text: "副葬品のケースが、空。展示札に、「勾玉、一点。紛失」。", duration: 5 },
        { type: "objective", text: "解説パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel5", label: "解説パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "panel5" }, volume: 0.6 },
        { type: "subtitle", text: "パネルの被葬者の絵が、こちらを、向いて、描かれ直している。", duration: 5 },
        { type: "objective", text: "土器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "doki", label: "土器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "doki" }, volume: 0.6 },
        { type: "subtitle", text: "土器の中から、何かが、囁く。聞き取れない言葉。あなたの名前だけ、はっきり。", duration: 5 },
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
        { type: "subtitle", text: "石室の空気が、湿る。奥から、土を擦る音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shiki", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石室の奥に、古い装束の人影。石棺に、背を向け、ひたすら、頭を、下げ続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shiki", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shiki", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shiki2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石棺の蓋が、轟音とともに、ずれ落ちる。中から、黒い腕が、石室全体を、押し広げるように、伸びた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shiki2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shiki2", visible: false },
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
        { type: "lights", group: "kf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "石棺の蓋が、ゆっくり、ずれていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shiki2", visible: true },
        { type: "move", target: "shiki2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shiki2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiki2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiki2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古墳の石室見学",
          text: "「ひさしぶり」\n翌朝、石室の副葬品ケースに、新しい展示。勾玉と並んで、あなたの腕時計が、収められていた。",
        },
      ],
    })),
  ],
};
