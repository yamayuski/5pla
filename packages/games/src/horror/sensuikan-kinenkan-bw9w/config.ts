import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「記念艦の潜水艦内」の演出データ。
 * interact 連鎖、zone 発火、人影 suihei / suihei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sensuikan-kinenkan-bw9w",
  title: "記念艦の潜水艦内",
  intro: [
    "夜の記念艦。",
    "艦体の、軋む音。",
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
        { type: "subtitle", text: "夜の記念艦。潜水艦の艦内を、点検する。", duration: 5 },
        { type: "objective", text: "深度計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shindo", label: "深度計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shindo" }, volume: 0.6 },
        { type: "subtitle", text: "深度計の針が、動く。針が、ゆっくり、沈んでいく。五十、百、二百。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "valve", label: "バルブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "valve" }, volume: 0.6 },
        { type: "subtitle", text: "バルブが、勝手に、回る。水の流れる音が、壁の裏から、迫る。", duration: 5 },
        { type: "objective", text: "魚雷発射管を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gyorai", label: "魚雷発射管を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gyorai" }, volume: 0.6 },
        { type: "subtitle", text: "魚雷発射管の蓋が、内側から、叩かれる。中に、誰かが、いる。", duration: 5 },
        { type: "objective", text: "艦長日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kanchou", label: "艦長日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanchou" }, volume: 0.6 },
        { type: "subtitle", text: "艦長日誌の最後の頁。「全員、艦内。浮上、できず」。筆跡が、あなたの字。", duration: 5 },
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
        { type: "subtitle", text: "艦体が、ぎい、と、軋む。係留されているはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "suihei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、水兵の人影。びしょ濡れで、水を吐き、壁に、手を当てて、一歩ずつ、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "suihei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "suihei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "suihei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "艦内に、警報が、鳴り響く。壁から、海水が、噴き出し、水兵の人影が、水の中から、無数に、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "suihei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "suihei2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "艦内の隔壁が、順に、閉まる。通路が、狭まり、出口への道が、長くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "suihei2", visible: true },
        { type: "move", target: "suihei2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "suihei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suihei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suihei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "記念艦の潜水艦内",
          text: "「深度、限界」\n翌朝、記念艦の艦内見学記録に、あなたの名前が、残っていた。深度計の針は、最も深い位置で、止まっていた。",
        },
      ],
    })),
  ],
};
