import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「トランクルームの十七番」の演出データ。
 * interact 連鎖、zone 発火、人影 tr-hito / tr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "trunk-room-z5-0ch1",
  title: "トランクルームの十七番",
  intro: [
    "深夜の倉庫。",
    "空調の唸り、遠くの金属音。",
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
        { type: "subtitle", text: "荷物を取りに、トランクルームへ来た。", duration: 5 },
        { type: "objective", text: "十七番の扉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "juunana", label: "十七番の扉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "juunana" }, volume: 0.6 },
        { type: "subtitle", text: "十七番の中から、あなたの名前が書かれた段ボールが、出てくる。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "danbo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールが、内側から、そっと、叩かれる。", duration: 5 },
        { type: "objective", text: "台車を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daisha", label: "台車を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daisha" }, volume: 0.6 },
        { type: "subtitle", text: "台車が、誰もいないのに、通路を、走る。", duration: 5 },
        { type: "objective", text: "管理盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kanri", label: "管理盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kanri" }, volume: 0.6 },
        { type: "subtitle", text: "管理盤の入退室記録。あなたの退室時刻だけ、空欄。", duration: 5 },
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
        { type: "subtitle", text: "扉の中の荷物。見覚えのない、子供用の靴。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の突き当たり、扉の前に、膝を抱えて座る人影。荷物の中から、出てきたように。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての扉が一斉に開き、座っていた人影が、這いずって迫る。「これ、ぼくの」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tr-hito2", visible: false },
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
        { type: "lights", group: "tr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出入口の電子錠が、赤に変わる。通路の扉が、手前から、一枚ずつ、軋んで、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tr-hito2", visible: true },
        { type: "move", target: "tr-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "トランクルームの十七番",
          text: "「ご契約、ありがとうございます」\n翌月、管理会社が、十七番を開ける。中には、あなたの鞄と、体育座りの跡。契約は、自動更新された。",
        },
      ],
    })),
  ],
};
