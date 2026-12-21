import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゲストハウスの相部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 gh-hito / gh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "guesthouse-soubeya-u5-yvb2",
  title: "ゲストハウスの相部屋",
  intro: [
    "夜のゲストハウス。",
    "寝息の、重なる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "旅先のゲストハウス。六人部屋に、入る。", duration: 5 },
        { type: "objective", text: "二段ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bed", label: "二段ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の最後の行。今夜の、あなたの名前。筆跡が、昨日の日付で、書いてある。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "locker", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "locker" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの扉が、半開き。中に、整頓された、着替え。あなたの服と、同じ。", duration: 5 },
        { type: "objective", text: "宿泊名簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meibo", label: "宿泊名簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "蛍光灯が、一本、点滅。照らされるたび、ベッドの上の、毛布の、形が、変わる。", duration: 5 },
        { type: "objective", text: "蛍光灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tou", label: "蛍光灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tou" }, volume: 0.6 },
        { type: "subtitle", text: "カーテンの向こうの寝息が、揃う。あなたの呼吸に、合わせて。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "名簿に、五名。部屋に、六人分の寝息。ひとつは、あなたの。もうひとつ、誰の、寝息？", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "一番奥のベッドの、カーテンの影。座った人影。視線の先は、あなたの寝床。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "すべてのベッドの、カーテンが、同時に開く。六つの顔が、同じ表情で、あなたを、見つめる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gh-hito2", visible: false },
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
        { type: "lights", group: "gh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の扉に、ロックの音。六つの寝息が、同時に、止まる。静寂が、耳を、圧迫する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gh-hito2", visible: true },
        { type: "move", target: "gh-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゲストハウスの相部屋",
          text: "「おはよう。ここが、あなたの、ベッド」\n翌朝、宿泊名簿は、六名。あなたの名前が、二度、並んでいた。ベッドの毛布は、まだ、膨らんでいる。",
        },
      ],
    })),
  ],
};
