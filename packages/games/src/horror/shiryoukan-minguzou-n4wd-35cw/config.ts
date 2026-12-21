import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郷土資料館の民具蔵」の演出データ。
 * interact 連鎖、zone 発火、人影 minzoku-hito / minzoku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiryoukan-minguzou-n4wd-35cw",
  title: "郷土資料館の民具蔵",
  intro: [
    "資料館の収蔵庫。",
    "糸車の軋み。",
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
        { type: "subtitle", text: "資料館の収蔵庫。点検に入る。", duration: 5 },
        { type: "objective", text: "糸車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "itoguruma", label: "糸車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "itoguruma" }, volume: 0.6 },
        { type: "subtitle", text: "糸車の糸が、あなたの袖に、一本、巻きついている。外しても、また。", duration: 5 },
        { type: "objective", text: "唐箕を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "touchi", label: "唐箕を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "touchi" }, volume: 0.6 },
        { type: "subtitle", text: "唐箕の中から、籾殻ではなく、小さな歯が、こぼれる。", duration: 5 },
        { type: "objective", text: "展示札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "satsu", label: "展示札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "satsu" }, volume: 0.6 },
        { type: "subtitle", text: "展示札の説明文が、「この家の主人、夜になると、帰らない」。あなたの、住所。", duration: 5 },
        { type: "objective", text: "木箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hako", label: "木箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hako" }, volume: 0.6 },
        { type: "subtitle", text: "木箱の蓋の裏に、爪の引っかき傷。内側から。", duration: 5 },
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
        { type: "subtitle", text: "きい、きい、と、車輪の音。展示ケースの中の、糸車が、回っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "minzoku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示棚の間、野良着の人影。糸車を回している。糸の先は、あなたの方へ、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "minzoku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "minzoku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "minzoku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "糸車の音が、止まる。野良着の人影が、あなたの目の前。顔のあるべき所に、展示札が、貼られている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "minzoku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "minzoku-hito2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "収蔵庫の電気が、一斉に落ちる。展示ケースの扉が、すべて、内側から、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "minzoku-hito2", visible: true },
        { type: "move", target: "minzoku-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "minzoku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "minzoku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "minzoku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郷土資料館の民具蔵",
          text: "「あんたも、しなもの」\n翌朝、資料館の新しい展示札には、あなたの名前と、年代不詳、の文字。ケースの中の人形の顔は、あなたに、似ていた。",
        },
      ],
    })),
  ],
};
