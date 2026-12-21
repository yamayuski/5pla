import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「沼の渡し小屋」の演出データ。
 * 鐘 kane → jikoku → sanbashi → kai の interact 連鎖、zone 発火の霧、人影 sendou / numahito、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "numa-watashibune-rtpt",
  title: "沼の渡し小屋",
  intro: [
    "霧の沼のほとり。",
    "遠くで、水鳥の鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.05 },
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
        { type: "subtitle", text: "霧の沼のほとり。渡し小屋で、最終便を、待つ。", duration: 5 },
        { type: "objective", text: "鐘を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kane", label: "鐘を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kane" }, volume: 0.6 },
        { type: "subtitle", text: "鐘を鳴らす。霧の向こうで、鐘が、鳴り返す。もう一度、鳴らす。二回、返ってくる。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jikoku", label: "時刻表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jikoku" }, volume: 0.6 },
        { type: "subtitle", text: "時刻表の最終便。今日の日付で、「到着：不明」。行先は、あなたの出身の、町名。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sanbashi", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sanbashi" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の沼に、渡し船が、一艘。乗っているのは、あなた。こちらを、見ている。", duration: 5 },
        { type: "objective", text: "櫂を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kai", label: "櫂を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kai" }, volume: 0.6 },
        { type: "subtitle", text: "櫂が、濡れている。昨夜、誰かが使った。柄に、小さな、手の跡。", duration: 5 },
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
        { type: "subtitle", text: "霧が、小屋の中へ、流れ込む。鐘が、四方から、鳴り始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sendou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の桟橋に、船頭の影。笠を深くかぶって、背を向けたまま、水面を、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sendou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sendou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "numahito", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "沼の底から、水草をまとった人影が、窓を越えて、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "numahito", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "numahito", visible: false },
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
        { type: "lights", group: "nm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "桟橋の板を、濡れた足が、ゆっくり、踏んでくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "numahito", visible: true },
        { type: "move", target: "numahito", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "numahito", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "numahito" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "numahito" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "沼の渡し小屋",
          text: "「最終便が出ます」\n翌朝、桟橋に、小さな渡し船が、浮いていた。乗っていたのは、あなたの靴。渡し賃の六文銭が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
