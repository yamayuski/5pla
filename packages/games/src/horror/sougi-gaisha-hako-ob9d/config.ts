import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「葬儀社の棺の展示室」の演出データ。
 * interact 連鎖、zone 発火、人影 ichiin / ichiin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sougi-gaisha-hako-ob9d",
  title: "葬儀社の棺の展示室",
  intro: [
    "夜の葬儀社の展示室。",
    "遠くで、時計の、秒針。",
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
        { type: "subtitle", text: "夜の葬儀社。棺の搬出を、確認する。", duration: 5 },
        { type: "objective", text: "棺を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hitsugi", label: "棺を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hitsugi" }, volume: 0.6 },
        { type: "subtitle", text: "搬出表の最後の一行。「明朝、一名様」。故人の欄は、あなたの名前。", duration: 5 },
        { type: "objective", text: "搬出表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hanshutsu", label: "搬出表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hanshutsu" }, volume: 0.6 },
        { type: "subtitle", text: "棺の一つだけ、蓋が、内側から、爪で引っ掻かれている。", duration: 5 },
        { type: "objective", text: "花輪を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hanawa", label: "花輪を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hanawa" }, volume: 0.6 },
        { type: "subtitle", text: "花輪の名札の送り主が、全て、あなたの名前。弔辞は、同じ文面。", duration: 5 },
        { type: "objective", text: "事務机を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jimu", label: "事務机を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jimu" }, volume: 0.6 },
        { type: "subtitle", text: "事務机の見積書。棺の寸法は、あなたの身長に、ぴったり。", duration: 5 },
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
        { type: "subtitle", text: "展示室の空調が、止まる。棺の木が、軋む音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ichiin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棺の列の端に、黒いスーツの人影。棺を、一つずつ、撫でるように、確かめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ichiin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ichiin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ichiin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての棺の蓋が、一斉に、開く。中から、あなたの寸法の、黒い手が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ichiin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ichiin2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "七つの棺の蓋が、順に、軋む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ichiin2", visible: true },
        { type: "move", target: "ichiin2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ichiin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichiin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichiin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "葬儀社の棺の展示室",
          text: "「ご用意、できております」\n翌朝、棺の展示室の最後の一つが、使用済みの札を付けられていた。納品先は、あなたの住所だった。",
        },
      ],
    })),
  ],
};
