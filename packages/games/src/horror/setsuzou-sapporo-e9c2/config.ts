import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雪像制作の仮設小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 yuki-zou / yuki-zou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "setsuzou-sapporo-e9c2",
  title: "雪像制作の仮設小屋",
  intro: [
    "雪まつり前夜。",
    "雪像が、きしむ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "雪まつり前夜。小屋で、雪像を、見張る。", duration: 5 },
        { type: "objective", text: "雪像の模型を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mokei", label: "雪像の模型を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mokei" }, volume: 0.6 },
        { type: "subtitle", text: "模型の雪像と、窓の外の本物の、ポーズが、違う。本物の方が、一歩、こちらへ。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stove1", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stove1" }, volume: 0.6 },
        { type: "subtitle", text: "彫刻刀に、赤い、雪の欠片。削ったのは、雪ではない。", duration: 5 },
        { type: "objective", text: "彫刻刀を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chokoku", label: "彫刻刀を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chokoku" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、細る。窓ガラスに、霜で、手形が、浮かぶ。", duration: 5 },
        { type: "objective", text: "日程表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nittei", label: "日程表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nittei" }, volume: 0.6 },
        { type: "subtitle", text: "日程表の「撤去」の文字が、爪で、削り取られている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "外で、どさり、と、雪の塊が、落ちる音。像から、何かが、崩れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuki-zou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、巨大な雪像が、こちらに、顔を向けている。昨日までは、背中を、向けていたはずだ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuki-zou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuki-zou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuki-zou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の壁を、雪像の巨大な腕が、突き破る。崩れた雪の中から、凍った無数の顔が、のぞく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuki-zou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuki-zou2", visible: false },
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
        { type: "lights", group: "ss", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、雪の重みで、塞がれる。窓の外に、雪像が、二体、三体と、増えている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ss", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuki-zou2", visible: true },
        { type: "move", target: "yuki-zou2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuki-zou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-zou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-zou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雪像制作の仮設小屋",
          text: "「とけたくない」\n翌朝、雪像の中から、凍りついた作業員が、見つかった。顔は、雪像と、同じ形に、彫られていた。",
        },
      ],
    })),
  ],
};
