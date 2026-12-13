import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「七草粥の台所」の演出データ。
 * interact 連鎖、zone 発火、人影 nanakusa-oba / nanakusa-oba2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nanakusa-kayu-katte-b376",
  title: "七草粥の台所",
  intro: [
    "夜の台所。",
    "包丁の音。",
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
        { type: "subtitle", text: "一月六日。七草を、刻む。", duration: 5 },
        { type: "objective", text: "まな板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "manaita", label: "まな板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "manaita" }, volume: 0.6 },
        { type: "subtitle", text: "籠の草が、八種。見たことのない、赤い、葉が、混ざっている。", duration: 5 },
        { type: "objective", text: "土鍋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "donabe", label: "土鍋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "donabe" }, volume: 0.6 },
        { type: "subtitle", text: "土鍋の湯が、沸いていないのに、泡立つ。底に、髪の房。", duration: 5 },
        { type: "objective", text: "七草籠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kago", label: "七草籠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "包丁が一本、足りない。まな板の、すぐ横に、血のような、汁の跡。", duration: 5 },
        { type: "objective", text: "包丁立てを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "houchou", label: "包丁立てを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "houchou" }, volume: 0.6 },
        { type: "subtitle", text: "七草の唄が、遠くから、聞こえる。数え歌の、七の次を、歌っている。", duration: 5 },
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
        { type: "subtitle", text: "とん、とん、と、包丁の音が、一拍、多い。誰かが、あなたの後ろで、刻んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nanakusa-oba", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "台所の入口、割烹着の影。顔は見えない。包丁の音と、同じ拍子で、体が、揺れる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nanakusa-oba", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nanakusa-oba", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nanakusa-oba2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "土鍋の蓋が、跳ねる。割烹着の影が、無数の包丁を持って、台所の壁一面に、並ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nanakusa-oba2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nanakusa-oba2", visible: false },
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
        { type: "lights", group: "nk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "勝手口が、内側から、閉ざされる。壁の影から、とん、とん、と、刻む音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nanakusa-oba2", visible: true },
        { type: "move", target: "nanakusa-oba2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nanakusa-oba2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nanakusa-oba2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nanakusa-oba2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "七草粥の台所",
          text: "「はちくさ、め」\n翌朝、粥の鍋には、あなたの髪と、八種目の、赤い草が、浮いていた。",
        },
      ],
    })),
  ],
};
