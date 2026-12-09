import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「手荷物検査」の演出データ。
 * 照明 group area、モニター monitor、トレー tray-1〜3、人影 passenger / officer。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoan-kensa-n6mu",
  title: "手荷物検査",
  intro: [
    "始発前の空港。保安検査場で、荷物のチェックを任された。",
    "X線モニターに映る影を、一つずつ確認する。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "始発前の保安検査場。モニター係は、あなた一人だ。", duration: 5 },
        { type: "objective", text: "X線モニターを見ながら、荷物を確認する" },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "monitor", label: "モニターを見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "トレー1：財布、鍵、見覚えのある定期入れ。……自分のものだ。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tray-1", label: "荷物を確認する", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray-1" }, volume: 0.5 },
        { type: "subtitle", text: "本物の定期入れ。持ち主の名前は、あなただ。誰が持ってきた？", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "m2",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "buzz", at: { node: "monitor" }, volume: 0.4 },
        { type: "subtitle", text: "ブザー。モニターに、細長い影。次のトレーが近づく。", duration: 4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tray-2", label: "荷物を確認する", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray-2" }, volume: 0.5 },
        { type: "subtitle", text: "今朝着るはずだった上着、まだ買っていないはずの、あなたのサイズの靴。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "passenger", visible: true },
        { type: "subtitle", text: "ゲートの向こうに、旅行客が立っている。……始発前に、誰も通せないはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "p-gone",
      when: { type: "lookAway", target: "passenger", minAngleDeg: 65 },
      requires: ["p"],
      actions: [
        { type: "visible", target: "passenger", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "light",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "area", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。モニターだけが、青く光っている。トレーの影が、人の形に見える。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "light-on",
      when: { type: "after", trigger: "light", delay: 4 },
      actions: [
        { type: "lights", group: "area", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "officer", visible: true },
        { type: "subtitle", text: "検査員が、ベルトの出口に立っている。制服の名札は、あなたと同じ名前。", duration: 5 },
        { type: "heartbeat", bpm: 124 },
        { type: "objective", text: "最後のトレーを確認する" },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tray-3", label: "最後のトレーを調べる", maxDistance: 3 },
      requires: ["light-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tray-3" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "モニターに映った、トレーの中身は、うずくまった人の形をしていた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "light-on", delay: 34 },
      unless: ["t3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "monitor" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ブザーが止まらない。モニターの影が、起き上がる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "officer", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["t3", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "officer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "officer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "手荷物検査",
          text: "保安検査場の監視記録には、その時間帯、受付のない人物の通過が一件、記録されていた。\n人物の欄には、あなたの名前。通過方向は、出国ではなく、入国。",
        },
      ],
    })),
  ],
};
