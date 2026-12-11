import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「溶鉱炉の夜勤」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyoin5 / sagyoin6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "youkouro-sakugyou-pnid",
  title: "溶鉱炉の夜勤",
  intro: [
    "製鉄所の制御室。",
    "遠くで、炉の低い脈動。",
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
        { type: "subtitle", text: "夜の製鉄所の制御室。温度を、記録する。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ondo3", label: "温度計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "ondo3" }, volume: 0.6 },
        { type: "subtitle", text: "温度計の針が、振り切れたまま、動かない。炉の中から、鉄を叩く音。", duration: 5 },
        { type: "objective", text: "記録簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kiroku3", label: "記録簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kiroku3" }, volume: 0.6 },
        { type: "subtitle", text: "記録簿の昨夜の担当者の欄。あなたの名前。字は、焼け焦げている。", duration: 5 },
        { type: "objective", text: "監視窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado11", label: "監視窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado11" }, volume: 0.6 },
        { type: "subtitle", text: "窓の中の炎の形が、人の背中。こちらを、向きかけている。", duration: 5 },
        { type: "objective", text: "非常ベルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijou", label: "非常ベルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hijou" }, volume: 0.6 },
        { type: "subtitle", text: "非常ベルを押す。鳴らない。ベルの奥から、笑い声。", duration: 5 },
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
        { type: "subtitle", text: "炉の轟音が、突然、止まる。静寂の中、炉の中から、鉄を打つ音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "監視窓の向こうの炎の中に、作業員。耐熱服が、燃えているのに、熱がる様子もなく、手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "監視窓が、内側から、割れる。溶けた腕が、窓枠を、掴む。炎の人影が、制御室に、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin6", visible: false },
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
        { type: "lights", group: "yk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "制御室の温度が、じわじわ上がる。扉の取っ手が、熱い。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin6", visible: true },
        { type: "move", target: "sagyoin6", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "溶鉱炉の夜勤",
          text: "「出銑です」\n翌朝、炉の鉄の中から、人の形の鋳塊が出た。胸には、あなたの社員番号が、刻まれていた。",
        },
      ],
    })),
  ],
};
