import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人精米所の白い米」の演出データ。
 * 玄米袋 bags / コイン coin / 精米機 mill の interact 連鎖、zone 発火の無人稼働、人影 farmer / shadow、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seimai-coin-tqnx",
  title: "無人精米所の白い米",
  intro: [
    "田園の無人精米所。",
    "蛍光灯の唸りと、虫の音だけが、聞こえる。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.06, 0.07, 0.06], density: 0.012 },
  ambient: { intensity: 0.24, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "田園の無人精米所。農繁期、夜に、玄米を持ち込んだ。蛍光灯が、虫の音に、混じって、唸っている。", duration: 5 },
        { type: "objective", text: "袋を確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bags", label: "玄米の袋を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bags" }, volume: 0.5 },
        { type: "subtitle", text: "袋の中の玄米が、ひと粒ずつ、こちらを、向いている。気のせいだ。", duration: 5 },
        { type: "objective", text: "コインを入れる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "coin", label: "コインを入れる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "coin" }, volume: 0.6 },
        { type: "sound", sound: "rumble", at: { node: "mill" }, volume: 0.8 },
        { type: "subtitle", text: "機械が、唸る。三十キロの、はずが、重さが、あと、六グラム。人の、指、一本ぶん。", duration: 5 },
        { type: "objective", text: "排出口を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "mill", label: "排出口を見る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mill" }, volume: 0.6 },
        { type: "subtitle", text: "白い米の中に、爪。排出口から、ぱら、ぱら、と、白い、小さな粒が、落ちつづける。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "farmer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外に、麦わら帽子の人影。ずっと、精米機の、方を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "farmer", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "farmer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "精米機の、後ろで、また、機械が、動いた。コインは、入れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "shadow", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "精米機の裏に、黒い、人影。排出口に、指を、差し込んで、米を、受け取っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "shadow", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "shadow", visible: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "seimai", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "精米機が、全部、一斉に、止まった。静寂。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "seimai", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shadow", visible: true },
        { type: "move", target: "shadow", to: [0, 0, 4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shadow", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shadow" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shadow" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人精米所の白い米",
          text: "「持ち帰ってください」\n翌朝、精米所の排出口には、白い米が、山盛りに残っていた。袋には、あなたの指の跡があった。",
        },
      ],
    })),
  ],
};
