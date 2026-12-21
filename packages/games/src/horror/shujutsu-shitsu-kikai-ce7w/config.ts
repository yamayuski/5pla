import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「手術室の器械台」の演出データ。
 * interact 連鎖、zone 発火、人影 shujutsui / shujutsui2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shujutsu-shitsu-kikai-ce7w",
  title: "手術室の器械台",
  intro: [
    "夜の手術室。",
    "器械の、触れ合う音。",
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
        { type: "subtitle", text: "夜の手術室。器械の数を、確認する。", duration: 5 },
        { type: "objective", text: "器械台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kikaidai", label: "器械台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kikaidai" }, volume: 0.6 },
        { type: "subtitle", text: "器械台の鉗子が、一本、足りない。数え直すと、また、一本。足りない数が、増えていく。", duration: 5 },
        { type: "objective", text: "無影灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "muei", label: "無影灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "muei" }, volume: 0.6 },
        { type: "subtitle", text: "無影灯が、ゆっくり、あなたの方を、向く。眩しい光の中で、影が、できない。", duration: 5 },
        { type: "objective", text: "手術台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shujutsudai", label: "手術台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shujutsudai" }, volume: 0.6 },
        { type: "subtitle", text: "手術台に、人の形の、へこみ。シーツに、新しい、血の跡。", duration: 5 },
        { type: "objective", text: "手洗い場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tearai", label: "手洗い場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tearai" }, volume: 0.6 },
        { type: "subtitle", text: "手洗い場の水が、勝手に、流れる。水が、赤く、染まっていく。", duration: 5 },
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
        { type: "subtitle", text: "無影灯が、一瞬、ぱっと、点く。すぐに、消えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shujutsui", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "手術室の隅に、緑の手術衣の人影。マスクの上の目が、器械台を、数えている。手は、血で、濡れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shujutsui", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shujutsui", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shujutsui2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "無影灯が、爆ぜる。手術台から、手術衣の人影が、メスを持って、起き上がり、あなたに、覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shujutsui2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shujutsui2", visible: false },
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
        { type: "lights", group: "sj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "手術室の自動扉が、閉まる。無影灯が、一つずつ、消え、手術台だけが、照らされる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shujutsui2", visible: true },
        { type: "move", target: "shujutsui2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shujutsui2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shujutsui2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shujutsui2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "手術室の器械台",
          text: "「執刀、開始」\n翌朝、手術室の器械は、全て、揃っていた。ただ、台の上に、あなたの靴が、置かれていた。",
        },
      ],
    })),
  ],
};
