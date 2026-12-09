import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「喫煙所の灰皿」の演出データ。
 * 照明 group lot/booth/ember、灰皿 ash-1〜3、人影 s1〜s3 / back、扉 booth-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kitsuenjo-qero",
  title: "喫煙所の灰皿",
  intro: [
    "終電のあとの駅裏。ブースの灰皿の火が、まだ消えていない。",
    "吸い殻を、一本ずつ消して回るのが、あなたの仕事だ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.015 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "終電のあと。駅裏の喫煙所の灰皿が、まだ赤く燃えている。", duration: 5 },
        { type: "objective", text: "灰皿の火を消して回る（E）" },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "ash-1", label: "吸い殻を消す", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "breath", at: { node: "ash-1" }, volume: 0.3 },
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "ジュッ。……消した。ガラスの内側に、人影が一つ、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "lights", group: "ember", on: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り返ると、いない。灰皿の吸い殻が、また赤い。", duration: 4 },
      ],
    },
    {
      id: "a2",
      when: { type: "interact", target: "ash-2", label: "吸い殻を消す", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ash-2" }, volume: 0.3 },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "二本目。人影が、二つ。……さっきの一人も、戻ってきた。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 130 },
      actions: [
        { type: "lights", group: "booth", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "ブースの照明が点滅する。ガラスに、あなたの背後が映る。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "back",
      when: { type: "after", trigger: "lights", delay: 4 },
      actions: [
        { type: "lights", group: "booth", on: true },
        { type: "visible", target: "back", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ガラスに映った背後に、人影が一つ。……振り返ると、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
        { type: "drone", level: 0.25 },
      ],
    },
    {
      id: "back-gone",
      when: { type: "lookAway", target: "back", minAngleDeg: 70 },
      requires: ["back"],
      actions: [
        { type: "visible", target: "back", visible: false },
      ],
    },
    {
      id: "a3",
      when: { type: "interact", target: "ash-3", label: "吸い殻を消す", maxDistance: 3 },
      requires: ["a2"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "breath", at: { node: "ash-3" }, volume: 0.4 },
        { type: "visible", target: "s3", visible: true },
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "door", door: "booth-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "booth-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "三本目で、ガラスの扉が、勝手に閉まった。人影は、三つ。全員、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "a3-auto",
      when: { type: "time", at: 215 },
      unless: ["a3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "s3", visible: true },
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "door", door: "booth-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "booth-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "s3", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["a3", "a3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "s3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "s3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "喫煙所の灰皿",
          text: "翌朝の清掃で、灰皿の吸い殻は一本もなかった。\nガラスの内側に、指で押したような跡が、内側から外へ向かって、三十本分、並んでいた。",
        },
      ],
    })),
  ],
};
