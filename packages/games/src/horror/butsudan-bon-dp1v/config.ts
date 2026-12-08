import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お盆の仏間」の演出データ。
 * 線香 incense / 仏壇 altar の interact、遺影 photo-3 の look、人影 granny / stand、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "butsudan-bon-dp1v",
  title: "お盆の仏間",
  intro: [
    "お盆に泊まった親戚の田舎の家。仏間は暗い。",
    "夜九時、お供えをあげる当番だ。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.012 },
  ambient: { intensity: 0.15, color: [1, 0.85, 0.65] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "お盆に泊まった親戚の家。夜九時、仏壇にお供えをあげる当番。", duration: 5 },
        { type: "objective", text: "線香を立てる" },
      ],
    },
    {
      id: "inc",
      when: { type: "interact", target: "incense", label: "線香を立てる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "incense" }, volume: 0.5 },
        { type: "subtitle", text: "火をつけた線香の煙が、まっすぐ、こちらに流れてくる。", duration: 5 },
        { type: "objective", text: "遺影に手を合わせる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "p1",
      when: { type: "look", target: "photo-3", maxAngleDeg: 25, maxDistance: 7 },
      requires: ["inc"],
      actions: [
        { type: "subtitle", text: "遺影は三枚のはず。壁には、四枚ある。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "granny", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座布団に、小さなおばあさん。こちらに背を向けて、数珠をつまぐっている。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "granny", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "granny", visible: false },
        { type: "sound", sound: "knock", at: { node: "altar" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の中から、小さく、鐘の音。", duration: 5 },
      ],
    },
    {
      id: "altar",
      when: { type: "interact", target: "altar", label: "仏壇の扉を閉める", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "altar" }, volume: 0.7 },
        { type: "subtitle", text: "扉の裏側に、爪でひっかいたような跡。「でして」と読める。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "room", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "線香の火が、一斉に消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "stand", visible: true },
        { type: "move", target: "stand", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stand", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お盆の仏間",
          text: "「おかえり」\n翌朝、仏間の四枚目の遺影は、あなたの顔になっていた。\n親戚は誰も、驚かなかった。",
        },
      ],
    })),
  ],
};
