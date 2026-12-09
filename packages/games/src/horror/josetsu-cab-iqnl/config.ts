import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「除雪車、午前三時の待避所」の演出データ。
 * 無線機 radio / 雪の壁 wall-a, wall-b / ブレード lever の interact 連鎖、人影 walker / snowman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "josetsu-cab-iqnl",
  title: "除雪車、午前三時の待避所",
  intro: [
    "豪雪の山道。除雪車の運転席。",
    "ワイパーが、白い闇を、掻いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.7, 0.76, 0.84], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "豪雪の山道。除雪車の運転席。午前三時。待避所で、一度、エンジンを止める。", duration: 5 },
        { type: "objective", text: "無線機を確かめる" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "radio", label: "無線機を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "ザッ。「こちら、本部。そちらの、除雪済み区間に、人が、いるはずがない」", duration: 5 },
        { type: "objective", text: "前方の雪の壁を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "wall-a", label: "雪の壁を見る", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "wall-a" }, volume: 0.6 },
        { type: "subtitle", text: "雪の壁が、人の形に、盛り上がっている。中で、何かが、息をしている。", duration: 5 },
        { type: "objective", text: "ブレードを下ろす" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "lever", label: "ブレードを下ろす", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "lever" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "subtitle", text: "ブレードが、雪を削る。中から、赤い、手袋が、出てきた。無線が、勝手に、ニュースを読み始める。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待避所の端に、防寒着の人影。ずっと、除雪車の、ライトに、照らされている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "wall-b", label: "もう一つの壁を見る", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "wall-b" }, volume: 0.6 },
        { type: "subtitle", text: "壁の中に、同じ防寒着の、手。あなたの、服と、同じ色。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 145 },
      actions: [
        { type: "visible", target: "snowman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雪の壁が、崩れた。奥に、白い、人影。顔だけ、凍っていない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "snowman", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "snowman", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sekisetsu", on: false },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.06, duration: 3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "運転席の扉が、外から、凍りついた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sekisetsu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "snowman", visible: true },
        { type: "move", target: "snowman", to: [-1, 0, 4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "snowman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snowman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snowman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "除雪車、午前三時の待避所",
          text: "「やっと、除雪が、終わった」\n春、雪解けの待避所で、除雪車が見つかった。運転席の、ハンドルには、凍った人の指の跡が、残っていた。",
        },
      ],
    })),
  ],
};
