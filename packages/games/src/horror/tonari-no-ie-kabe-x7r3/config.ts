import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「隣室の壁」の演出データ。
 * interact 連鎖、zone 発火、人影 tonari / tonari2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonari-no-ie-kabe-x7r3",
  title: "隣室の壁",
  intro: [
    "夜のアパート。",
    "隣から、かすかな、物音。",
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
        { type: "subtitle", text: "夜の古いアパート。自室で、くつろぐ。", duration: 5 },
        { type: "objective", text: "隣との壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kabe", label: "隣との壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kabe" }, volume: 0.6 },
        { type: "subtitle", text: "壁を叩き返す。向こうも、叩き返す。一回、多く。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの襖が、少しだけ、開いている。閉めたはずの、襖。", duration: 5 },
        { type: "objective", text: "卓袱台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chabudai", label: "卓袱台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chabudai" }, volume: 0.6 },
        { type: "subtitle", text: "卓袱台の湯呑みの茶が、波打つ。壁を叩く、振動で。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado2", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado2" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外に、隣室の窓。電気が、点いている。人影が、こちらを向く。", duration: 5 },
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
        { type: "subtitle", text: "壁の向こうで、こつ、こつ、と、二回、叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tonari", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの襖が、少し開き、隙間から、片目が、覗いている。覗いたまま、まばたきを、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tonari", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tonari", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tonari2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁が、裂ける。隣室から、無数の腕が、伸び、あなたの部屋を、引き裂いていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tonari2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tonari2", visible: false },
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
        { type: "lights", group: "tn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "壁の音が、四方から、迫る。ドアノブが、外から、回される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tonari2", visible: true },
        { type: "move", target: "tonari2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tonari2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "隣室の壁",
          text: "「となり、あいてますよ」\n翌朝、管理人が、空室の隣の押入れで、あなたの、眼鏡を見つけた。",
        },
      ],
    })),
  ],
};
