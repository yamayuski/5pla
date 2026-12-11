import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「猟師小屋の罠と足跡」の演出データ。
 * 見回り帳 mimawari → wana → kegawa → irori3 の interact 連鎖、zone 発火の足音、人影 ryoushi / ryoushi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiro-yama-kamoshika-699s",
  title: "猟師小屋の罠と足跡",
  intro: [
    "雪の降る山の猟師小屋。",
    "遠くで、雪の落ちる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.04 },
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
        { type: "subtitle", text: "雪の山の猟師小屋。罠の見回り帳を、確認する。", duration: 5 },
        { type: "objective", text: "見回り帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mimawari", label: "見回り帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mimawari" }, volume: 0.6 },
        { type: "subtitle", text: "帳面の獲物欄。「人　二」。罠の位置は、小屋の戸口。日付は、今夜。", duration: 5 },
        { type: "objective", text: "罠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "wana", label: "罠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "wana" }, volume: 0.6 },
        { type: "subtitle", text: "罠が、勝手に、作動する。バネが外れた先に、人の足首の、凍った型。", duration: 5 },
        { type: "objective", text: "毛皮を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kegawa", label: "毛皮を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kegawa" }, volume: 0.6 },
        { type: "subtitle", text: "吊るされた毛皮の下に、人の髪。毛皮は、獣ではなく、剥がれた、人の背。", duration: 5 },
        { type: "objective", text: "囲炉裏を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "irori3", label: "囲炉裏を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "irori3" }, volume: 0.6 },
        { type: "subtitle", text: "囲炉裏の火が、消える。灰の中に、足跡が、一つ、二つ、あなたの方へ、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の外の雪を、踏む足音。一歩ごとに、戸が、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryoushi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の雪の上に、猟師。銃を構え、小屋の方を、狙っている。銃口は、あなたの、胸の高さ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryoushi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryoushi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryoushi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "戸が、外から、蹴破られ、雪まみれの猟師が、押し入る。毛皮の下は、人の、骨。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryoushi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryoushi2", visible: false },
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
        { type: "lights", group: "sy4", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "戸の外の足音が、ぴたりと、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy4", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryoushi2", visible: true },
        { type: "move", target: "ryoushi2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryoushi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoushi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoushi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "猟師小屋の罠と足跡",
          text: "「獲物、一」\n翌朝、猟師小屋の見回り帳に、一行足されていた。「人　三」。罠の前の雪には、あなたの足跡が、戸口へ、続いていた。",
        },
      ],
    })),
  ],
};
