import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人駅の下り最終」の演出データ。
 * 時刻表 timetable → ticket → gate → bench の interact 連鎖、zone 発火の消灯、人影 stationmaster / passenger、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "muijin-eki-hyo-gb9s",
  title: "無人駅の下り最終",
  intro: [
    "深夜の無人駅。",
    "虫の声と、蛍光灯の、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.02 },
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
        { type: "subtitle", text: "無人駅の待合室。最終は２３時４０分。まだ、二十分ある。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "timetable", label: "時刻表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "timetable" }, volume: 0.6 },
        { type: "subtitle", text: "最終が２３：３５に、書き換わっている。誰も、触っていない。", duration: 5 },
        { type: "objective", text: "券売機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ticket", label: "券売機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ticket" }, volume: 0.6 },
        { type: "subtitle", text: "券売機が、勝手に、一枚、吐き出す。行き先の駅名は、見たことがない。「戻れません」。", duration: 5 },
        { type: "objective", text: "改札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gate", label: "改札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gate" }, volume: 0.6 },
        { type: "subtitle", text: "改札の鋏の音。無人の改札を、何かが、通り抜けていく。足音は、一人分、多い。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの端に、座った跡。温もりが、あなたの隣まで、近づいている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ホームの電灯が、順に、消える。遠くで、警笛が、鳴る。列車は、まだ、来ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "stationmaster", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "駅員室の窓に、制帽の駅員。無人のはずの駅で、あなたを、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "stationmaster", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "stationmaster", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "passenger", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "時刻表の影から、乗客が、一人、また一人。全員、あなたの、顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "passenger", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "passenger", visible: false },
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
        { type: "lights", group: "eki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レールが、遠くから、鳴り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "passenger", visible: true },
        { type: "move", target: "passenger", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "passenger", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人駅の下り最終",
          text: "「ご乗車ありがとうございました」\n翌朝、無人駅の乗車記録に、あなたの切符が、一枚、残っていた。行き先は、この駅。降りた者は、いなかった。",
        },
      ],
    })),
  ],
};
