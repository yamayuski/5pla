import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大仏の胎内巡り」の演出データ。
 * interact 連鎖、zone 発火、人影 db-hito / db-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "daibutsu-tainai-i9-i7d5",
  title: "大仏の胎内巡り",
  intro: [
    "大仏の胎内。",
    "読経の遠い声、木のきしみ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "特別拝観の見回り。胎内を、巡る。", duration: 5 },
        { type: "objective", text: "蓮華の灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "renge", label: "蓮華の灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "renge" }, volume: 0.6 },
        { type: "subtitle", text: "写経台の墨が、乾かない。書かれた文字は、あなたの名前。", duration: 5 },
        { type: "objective", text: "写経台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shakyou", label: "写経台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "shakyou" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱から、硬貨の落ちる音。誰も、入れていない。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "壁の掌の跡が、増えている。新しい、濡れた手形。", duration: 5 },
        { type: "objective", text: "掌の壁を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenohira", label: "掌の壁を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "tenohira" }, volume: 0.6 },
        { type: "subtitle", text: "階段の段数が、上った分より、一段、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蓮華の灯が、一つ、あなたの方へ、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "db-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥、金色の袈裟の人影。巨大な、掌を、合わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "db-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "db-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "db-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁の掌が、一斉に、閉じ、金の人影が、あなたを、掌で、押し潰す。「おかえり」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "db-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "db-hito2", visible: false },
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
        { type: "lights", group: "db", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "胎内の入口の扉が、閉まる。蓮華の灯が、手前から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "db-hito2", visible: true },
        { type: "move", target: "db-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "db-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "db-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "db-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大仏の胎内巡り",
          text: "「ようこそ、胎内へ」\n翌朝、大仏の掌に、あなたの数珠。胎内の壁に、新しい手形が、ひとつ。",
        },
      ],
    })),
  ],
};
