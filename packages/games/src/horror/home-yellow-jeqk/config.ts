import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「黄色い線の内側」の演出データ。
 * 照明 group ph、人影 p1〜p3 をホーム端から線へ移動、改札 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "home-yellow-jeqk",
  title: "黄色い線の内側",
  intro: [
    "終電を降りると、ホームには自分しかいない。",
    "改札のほうへ歩こう。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 12] },
  fog: { color: [0.05, 0.06, 0.08], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電を降りたはずが、改札の扉は閉まっている。", duration: 5 },
        { type: "objective", text: "改札を確かめる" },
      ],
    },
    {
      id: "ann1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "「黄色い線の内側へお下がりください」", duration: 4 },
        { type: "visible", target: "p1", visible: true },
        { type: "heartbeat", bpm: 75 },
      ],
    },
    {
      id: "p1-step",
      when: { type: "lookAway", target: "p1", minAngleDeg: 70 },
      requires: ["ann1"],
      actions: [
        { type: "move", target: "p1", to: [1.6, 0, 6], duration: 0.5 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "ann2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "「内側へお下がりください」電光掲示は“回送”のまま動かない。", duration: 4 },
        { type: "visible", target: "p2", visible: true },
        { type: "move", target: "p1", to: [0.6, 0, 6], duration: 0.5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "ann3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "visible", target: "p3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "「内側へ」人影が、線の上に立っている。三人とも、こちらを向かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 180 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "ph", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "遠くから、ブレーキのない電車の音が近づく。", duration: 5 },
        { type: "objective", text: "ホームの端から離れる" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ph", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "move", target: "p3", to: [0.2, 0, 17], duration: 1.2 },
      ],
    },
    {
      id: "arrive",
      when: { type: "after", trigger: "lock", delay: 25 },
      actions: [
        { type: "face", target: "p3" },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "p3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "黄色い線の内側",
          text: "「まもなく、回送電車が通過します」\n始発のホームで、駅員が三足の靴を見つけた。\n線路側に、きちんと揃えられていた。",
        },
      ],
    })),
  ],
};
