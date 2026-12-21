import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便配達の最終ルート」の演出データ。
 * 区分棚 kubun → yuubin → haitatsu → kinko4 の interact 連鎖、zone 発火の郵便の舞い、人影 haitatsu-nin / haitatsu-nin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yuubin-haitatsu-ea30",
  title: "郵便配達の最終ルート",
  intro: [
    "郵便局の区分室。",
    "遠くで、ポストの投函口が、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "郵便局の区分室。明日分の郵便を、整理する。", duration: 5 },
        { type: "objective", text: "区分棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kubun", label: "区分棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kubun" }, volume: 0.6 },
        { type: "subtitle", text: "区分棚の最下段。宛先がこの局の、封筒が、全て、あなた宛て。消印は、未来。", duration: 5 },
        { type: "objective", text: "郵便物を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yuubin", label: "郵便物を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yuubin" }, volume: 0.6 },
        { type: "subtitle", text: "封筒の差出人。あなた。中身は、あなたの、これから、書く日記の、写し。", duration: 5 },
        { type: "objective", text: "バイクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "haitatsu", label: "バイクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "haitatsu" }, volume: 0.6 },
        { type: "subtitle", text: "配達バイクのエンジンが、勝手にかかる。荷台の郵便が、全て、不在票に変わる。", duration: 5 },
        { type: "objective", text: "金庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kinko4", label: "金庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kinko4" }, volume: 0.6 },
        { type: "subtitle", text: "金庫の切手が、全て、あなたの顔。消印は「配達完了」。", duration: 5 },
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
        { type: "subtitle", text: "区分室の全ての郵便物が、棚から、宙に、舞う。ポストの投函口が、一斉に、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haitatsu-nin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の駐輪場に、配達員の、人影。バイクに跨ったまま、あなたの名前の封筒を、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haitatsu-nin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haitatsu-nin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haitatsu-nin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "区分棚の奥から、手紙を山ほど抱えた、配達員。全ての封筒に、あなたの住所と、赤い、「不在」の印。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haitatsu-nin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haitatsu-nin2", visible: false },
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
        { type: "lights", group: "yh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚の間を、封筒を抱えた足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haitatsu-nin2", visible: true },
        { type: "move", target: "haitatsu-nin2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haitatsu-nin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-nin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haitatsu-nin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便配達の最終ルート",
          text: "「本人様、不在のため、持ち帰ります」\n翌朝、あなたの家のポストに、不在票が一枚、入っていた。持ち帰りの理由は「本人、行方不明」だった。",
        },
      ],
    })),
  ],
};
