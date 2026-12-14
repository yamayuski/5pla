import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「踏切の急行列車」の演出データ。
 * interact 連鎖、zone 発火、人影 fk-hito / fk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fumikiri-kyuukouressha-l3-5dbb",
  title: "踏切の急行列車",
  intro: [
    "夜の踏切。",
    "警報機の、カンカン、という音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の踏切。遮断機が、下りて、待つ。", duration: 5 },
        { type: "objective", text: "遮断機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shadanki", label: "遮断機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shadanki" }, volume: 0.6 },
        { type: "subtitle", text: "列車の窓に、同じ顔が、並んでいる。それは、あなたの、顔。", duration: 5 },
        { type: "objective", text: "警報機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keihouki", label: "警報機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keihouki" }, volume: 0.6 },
        { type: "subtitle", text: "遮断機が、上がらない。次の列車が、来る。ダイヤは、ない。", duration: 5 },
        { type: "objective", text: "線路を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senro", label: "線路を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "senro" }, volume: 0.6 },
        { type: "subtitle", text: "線路に、靴がひとつ。揃えて、置かれている。あなたの、サイズ。", duration: 5 },
        { type: "objective", text: "駅名標を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hyoushiki", label: "駅名標を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "hyoushiki" }, volume: 0.6 },
        { type: "subtitle", text: "駅名標の、駅名が、あなたの名前。「次は、あなた　停車」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "警報の音。急行列車が通過。窓に、人影が、みっしり。全員、こちらを、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "線路の向こう、制服姿の人影。踏切の中に、立ち、こちらを、向いている。通過する列車を、避けていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "列車が通過。窓という窓の中、あなたの顔。ひとつの窓が割れ、顔が、すっと、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fk-hito2", visible: false },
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
        { type: "lights", group: "fk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "家路の道が、闇に、閉ざされる。踏切の警報が、あなたの鼓動と、同期して、加速する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fk-hito2", visible: true },
        { type: "move", target: "fk-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "踏切の急行列車",
          text: "「ご乗車、ありがとうございます。行き先は、終点です」\n翌朝、踏切に、あなたの靴が、揃えて、置かれていた。警報機が、まだ、小さく、鳴り続けていた。",
        },
      ],
    })),
  ],
};
