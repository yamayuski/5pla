import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「通学路の見守り旗」の演出データ。
 * interact 連鎖、zone 発火、人影 st-hito / st-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuudan-tokou-w9-yqbu",
  title: "通学路の見守り旗",
  intro: [
    "朝の住宅街。",
    "遠いカラス、車の通る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "朝の見守り当番。通学路を、歩く。", duration: 5 },
        { type: "objective", text: "見守り旗を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hata", label: "見守り旗を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "カーブミラーに、あなたの後ろの、人影が、映る。", duration: 5 },
        { type: "objective", text: "カーブミラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mirror", label: "カーブミラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "横断歩道の線が、一本ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "横断歩道を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oudan", label: "横断歩道を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oudan" }, volume: 0.6 },
        { type: "subtitle", text: "ポストの投函口から、黄色い布が、のぞく。", duration: 5 },
        { type: "objective", text: "ポストを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post", label: "ポストを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "旗の人影が、また、一歩、寄っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "旗の向き。さっきまで、道路を向いていた旗が、あなたを、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "st-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通学路の先、黄色い帽子の人影。旗を、まっすぐ、あなたに、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "st-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "st-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "st-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "旗が振り下ろされ、人影が、目の前に、一瞬で、現れる。「止まれ」と、顔が、真っ白に。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "st-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "st-hito2", visible: false },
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
        { type: "lights", group: "st", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "学校の門が、閉まる。通学路の両側の家の窓が、全て、閉じる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "st-hito2", visible: true },
        { type: "move", target: "st-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "st-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "st-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "st-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "通学路の見守り旗",
          text: "「ちゃんと、渡って」\n翌朝、通学路に、旗が、一本、増えている。黄色い帽子の位置に、あなたの、帽子が、かぶせられている。",
        },
      ],
    })),
  ],
};
