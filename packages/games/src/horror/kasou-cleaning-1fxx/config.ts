import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「火葬場の待合室」の演出データ。
 * interact 連鎖、zone 発火、人影 goizoku / goizoku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasou-cleaning-1fxx",
  title: "火葬場の待合室",
  intro: [
    "火葬場の待合室。",
    "遠くで、炉の燃焼音。",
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
        { type: "subtitle", text: "火葬場の待合室。ご遺族に、お茶を出す。", duration: 5 },
        { type: "objective", text: "給湯器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyuutou", label: "給湯器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyuutou" }, volume: 0.6 },
        { type: "subtitle", text: "お茶の数は、二組分。それなのに、三つの湯呑みが、減っている。", duration: 5 },
        { type: "objective", text: "座席の列を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seki", label: "座席の列を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "seki" }, volume: 0.6 },
        { type: "subtitle", text: "座席の三組目。座面の窪みが、まだ、温かい。名札はない。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の表示。「本日の火葬　三件」。三件目の名前が、更新される。あなたの名字。", duration: 5 },
        { type: "objective", text: "位牌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ihai", label: "位牌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ihai" }, volume: 0.6 },
        { type: "subtitle", text: "位牌の戒名が、一文字ずつ、あなたの名前に、書き換わっていく。", duration: 5 },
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
        { type: "subtitle", text: "待合室の壁の奥から、炉の、低い燃焼音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "goizoku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "喪服の人影が、座席に、三組目として、座っている。茶碗を持つ手が、ない。あるべき腕の先が、煙のよう。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "goizoku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "goizoku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "goizoku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "待合室の全ての座席の喪服が、同時に、立ち上がる。顔のない顔が、一斉に、あなたの方を向き、位牌を、差し出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "goizoku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "goizoku2", visible: false },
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
        { type: "lights", group: "ka", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "炉の音が、止まる。待合室の扉の向こうで、足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ka", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "goizoku2", visible: true },
        { type: "move", target: "goizoku2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "goizoku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "goizoku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "goizoku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "火葬場の待合室",
          text: "「お待たせいたしました」\n翌日、火葬場の記録に、本日三件目の火葬。故人の欄は、あなたの名前。遺族の席は、三組分、空いていた。",
        },
      ],
    })),
  ],
};
