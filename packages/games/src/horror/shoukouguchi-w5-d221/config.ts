import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「小学校の下駄箱」の演出データ。
 * interact 連鎖、zone 発火、人影 sg-hito / sg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoukouguchi-w5-d221",
  title: "小学校の下駄箱",
  intro: [
    "放課後の校舎。",
    "遠い吹奏楽、床の軋み。",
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
        { type: "subtitle", text: "放課後、校舎の見回り。昇降口を点検する。", duration: 5 },
        { type: "objective", text: "下駄箱の列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "getabako", label: "下駄箱の列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "getabako" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、全て、濡れている。外は、晴れ。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kasa", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の下校時刻が、貼り直される。時刻は、今。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "上履きが、一足、あなたに向けて、揃えられる。", duration: 5 },
        { type: "objective", text: "上履きを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uwabaki", label: "上履きを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "uwabaki" }, volume: 0.6 },
        { type: "subtitle", text: "下駄箱の扉が、一枚ずつ、順に、閉まる。", duration: 5 },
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
        { type: "subtitle", text: "下駄箱の名札が、一つ、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "昇降口の暗がり。ランドセルの小さな人影が、下駄箱の前で、あなたの靴を、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "下駄箱が一斉に開き、小さな人影が、床を滑って、顔の高さまで跳ね上がる。笑っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sg-hito2", visible: false },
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
        { type: "subtitle", text: "昇降口の扉が、内側から、封じられる。下駄箱の影から、小さな足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sg-hito2", visible: true },
        { type: "move", target: "sg-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "小学校の下駄箱",
          text: "「さようなら」\n翌朝の下駄箱。一年生の列に、新しい名札。名前は、あなたの名字。上履きは、大人の、サイズ。",
        },
      ],
    })),
  ],
};
