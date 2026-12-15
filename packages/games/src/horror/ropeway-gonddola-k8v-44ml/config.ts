import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「終便前のゴンドラ」の演出データ。
 * interact 連鎖、zone 発火、人影 rg-hito / rg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ropeway-gonddola-k8v-44ml",
  title: "終便前のゴンドラ",
  intro: [
    "夜のゴンドラ。",
    "ケーブルの、軋む、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 3.5] },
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
        { type: "subtitle", text: "山頂から、最終のロープウェイで下る。乗客は一人。", duration: 5 },
        { type: "objective", text: "窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "ゴンドラが、がくん、と、止まる。揺れが、収まらない。", duration: 5 },
        { type: "objective", text: "座席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seat", label: "座席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "seat" }, volume: 0.6 },
        { type: "subtitle", text: "非常電話の受話器が、外れている。誰かの、息づかい。", duration: 5 },
        { type: "objective", text: "非常電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa", label: "非常電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "denwa" }, volume: 0.6 },
        { type: "subtitle", text: "運行表示が、「定員　二名」に、変わる。", duration: 5 },
        { type: "objective", text: "運行表示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hyouji", label: "運行表示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、宙に、顔。ゆっくり、こちらを、のぞく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 3.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓ガラスに、手の跡。内側から、つけられている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座席の端、コートの人影。窓の外を、じっと、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "隣の人影が、振り向く。顔が、窓の外の闇と、つながっている。ゴンドラが、揺れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rg-hito2", visible: false },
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
        { type: "lights", group: "rg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ゴンドラの照明が、落ちる。扉が、がたがた、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rg-hito2", visible: true },
        { type: "move", target: "rg-hito2", to: [0.0, 0.0, 3.15], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "終便前のゴンドラ",
          text: "「ご乗車、ありがとうございました」\n翌朝、麓の駅。ゴンドラは無人。座席に、あなたの、眼鏡だけ。",
        },
      ],
    })),
  ],
};
