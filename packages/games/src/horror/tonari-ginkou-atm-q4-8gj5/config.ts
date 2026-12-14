import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地下駐輪場の自転車番号」の演出データ。
 * interact 連鎖、zone 発火、人影 ci-hito / ci-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonari-ginkou-atm-q4-8gj5",
  title: "地下駐輪場の自転車番号",
  intro: [
    "夜の駐輪場。",
    "ベルの、遠い音。",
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
        { type: "subtitle", text: "帰宅して、地下駐輪場に自転車を停める。", duration: 5 },
        { type: "objective", text: "自転車ラックを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rakku", label: "自転車ラックを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "rakku" }, volume: 0.6 },
        { type: "subtitle", text: "ラックの札が、全部、あなたの部屋番号。ベルが、一つずつ、鳴る。", duration: 5 },
        { type: "objective", text: "管理人室の窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "madoguchi", label: "管理人室の窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "madoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "管理人室の窓。誰もいないはずなのに、湯呑みから、湯気。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板に、貼り紙。「夜間　地下に降りた方は　戻れません」", duration: 5 },
        { type: "objective", text: "配電盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haiden", label: "配電盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "配電盤の蓋が、内側から、叩かれる。", duration: 5 },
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
        { type: "subtitle", text: "自分の自転車の番号札が、別の番号に、替わっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ci-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "駐輪場の最奥、フードの人影。自転車の、ベルを、一台ずつ、鳴らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ci-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ci-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ci-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ラックの自転車が、一斉に倒れ、人影が、ベルを鳴らしながら、突進する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ci-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ci-hito2", visible: false },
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
        { type: "lights", group: "ci", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の防火扉が、降りる。蛍光灯が、奥から、一列ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ci", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ci-hito2", visible: true },
        { type: "move", target: "ci-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ci-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ci-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ci-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地下駐輪場の自転車番号",
          text: "「番号札のない自転車は、撤去します」\n翌朝、管理人が、ラックの端に、あなたの自転車を見つける。サドルは、まだ、温かい。",
        },
      ],
    })),
  ],
};
