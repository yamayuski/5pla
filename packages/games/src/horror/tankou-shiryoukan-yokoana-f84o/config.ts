import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「炭鉱資料館の坑道」の演出データ。
 * interact 連鎖、zone 発火、人影 tanko-hito / tanko-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tankou-shiryoukan-yokoana-f84o",
  title: "炭鉱資料館の坑道",
  intro: [
    "炭鉱資料館。",
    "つるはしの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "閉館後の炭鉱資料館。展示を、点検する。", duration: 5 },
        { type: "objective", text: "ヘルメットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "herumetto", label: "ヘルメットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "herumetto" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメットのライトが、点いている。電池は、入っていない。", duration: 5 },
        { type: "objective", text: "ランプを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "lamp", label: "ランプを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "lamp" }, volume: 0.6 },
        { type: "subtitle", text: "ランプの火が、一つだけ、ある。展示は、すべて、電球のはず。", duration: 5 },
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
        { type: "sound", sound: "thud", at: { node: "daisha" }, volume: 0.6 },
        { type: "subtitle", text: "台車の中の石炭が、増えている。石炭の下から、靴の先。", duration: 5 },
        { type: "objective", text: "安全灯札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "anzen", label: "安全灯札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "anzen" }, volume: 0.6 },
        { type: "subtitle", text: "安全灯札の、入坑中の札。一枚だけ、裏返っていない。あなたの名前。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "坑道の奥で、かつん、と、つるはしの、音。展示に、音は、ないはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tanko-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "坑道の奥、煤だらけの人影。ヘルメットのランプが、消えかけて、揺れている。展示のはずが、呼吸している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tanko-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tanko-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tanko-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "坑道が、揺れる。落盤。真っ黒な人影が、煤まみれの顔を、あなたの目の前に、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tanko-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tanko-hito2", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "坑道の入口の、鉄格子が、降りる。奥から、つるはしの音が、近づく。かつ、かつ、かつ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tanko-hito2", visible: true },
        { type: "move", target: "tanko-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tanko-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tanko-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tanko-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "炭鉱資料館の坑道",
          text: "「ぼうず、でぐち、は、ねえぞ」\n翌朝、資料館の疑似坑道に、展示が、一体、増えていた。説明板の氏名は、あなた。",
        },
      ],
    })),
  ],
};
