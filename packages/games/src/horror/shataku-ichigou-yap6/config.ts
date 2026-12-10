import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社宅の郵便受け」の演出データ。
 * 郵便受け mailbox → circ → peep → wash の interact 連鎖、zone 発火の消灯、人影 tonari / kanri、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shataku-ichigou-yap6",
  title: "社宅の郵便受け",
  intro: [
    "夜の古い社宅。",
    "テレビの音と、換気扇。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "夜の社宅。回覧板を、順番に回す。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mailbox", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mailbox" }, volume: 0.6 },
        { type: "subtitle", text: "全室の名札が、あなたの名前。住所は、この棟の、全部屋。", duration: 5 },
        { type: "objective", text: "回覧板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "circ", label: "回覧板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "circ" }, volume: 0.6 },
        { type: "subtitle", text: "回覧板の捺印欄。全員の印が、すでに、押してある。最後だけ、空欄。", duration: 5 },
        { type: "objective", text: "ドアを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "peep", label: "ドアを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "peep" }, volume: 0.6 },
        { type: "subtitle", text: "ドアスコープの向こうに、こちらの廊下。後ろ姿の、あなた。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "wash", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "wash" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機の中で、何かが、回り続ける。あなたの、今日の服。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の蛍光灯が、一本ずつ、切れていく。全部の部屋の、テレビの音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tonari", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "玄関ドアの前に、住人。回覧板を受け取ろうと、両手を伸ばしたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tonari", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tonari", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanri", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廊下の奥から、管理人。鍵束の音と一緒に、同じ歩幅で、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanri", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanri", visible: false },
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
        { type: "lights", group: "sh1", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全てのドアの向こうで、鍵の回る音が、揃う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh1", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanri", visible: true },
        { type: "move", target: "kanri", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanri", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanri" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanri" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社宅の郵便受け",
          text: "「回覧板　全戸確認済み」\n翌朝、管理人は最後の欄に、あなたの印を見つけた。一〇四号室の表札には、あなたの名前が、新しく、入っていた。",
        },
      ],
    })),
  ],
};
