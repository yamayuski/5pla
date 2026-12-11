import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山寺の宿坊の読経」の演出データ。
 * 布団 futon3 → andon3 → fusuma3 → ihai3 の interact 連鎖、zone 発火の読経、人影 souryo / souryo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rurinji-sanro-xifo",
  title: "山寺の宿坊の読経",
  intro: [
    "山寺の宿坊。",
    "遠くで、梟の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.03, 0.025], density: 0.04 },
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
        { type: "subtitle", text: "山寺の宿坊に、一晩泊まる。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon3", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "futon3" }, volume: 0.6 },
        { type: "subtitle", text: "布団の枕元に、数珠。玉の数が、百八から、一つ、足りない。", duration: 5 },
        { type: "objective", text: "行燈を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "andon3", label: "行燈を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "andon3" }, volume: 0.6 },
        { type: "subtitle", text: "行燈の影に、座る人影。影は、一つ増え、また一つ増える。読経の声が、重なる。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fusuma3", label: "襖を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fusuma3" }, volume: 0.6 },
        { type: "subtitle", text: "襖の向こうの気配。経の合間に、あなたの戒名が、読み上げられた。", duration: 5 },
        { type: "objective", text: "位牌棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ihai3", label: "位牌棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ihai3" }, volume: 0.6 },
        { type: "subtitle", text: "位牌の一つに、真新しい文字。戒名の下の没年が、今日の日付。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "読経が、宿坊全体を、包む。鐘の音が、一つ、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "souryo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "襖の隙間から、背を向けた僧が、一人。経を読む声は、僧の口からではなく、襖の奥から。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "souryo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "souryo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "souryo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "襖が、すっと、開く。無数の僧が、並んで経を唱え、中央の空席が、あなたの座る場所だ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "souryo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "souryo2", visible: false },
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
        { type: "lights", group: "rs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "襖の向こうの読経が、ぴたりと、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "souryo2", visible: true },
        { type: "move", target: "souryo2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "souryo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "souryo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "souryo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山寺の宿坊の読経",
          text: "「南無阿弥陀仏」\n翌朝、本堂の位牌棚に、真新しい位牌が一つ、増えていた。戒名の筆跡は、前の晩の、あなたのものだった。",
        },
      ],
    })),
  ],
};
