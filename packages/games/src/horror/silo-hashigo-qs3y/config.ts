import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サイロの梯子」の演出データ。
 * 梯子 ladder と熊手 pitchfork の interact、人影 farmer / below、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "silo-hashigo-qs3y",
  title: "サイロの梯子",
  intro: [
    "牧場の古いサイロ。内壁に梯子が続いている。",
    "頂上の点検口まで、段数を数えて上がる。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "牧場の古いサイロ。頂上の点検口まで、内側の梯子で上がるよう言われた。", duration: 5 },
        { type: "objective", text: "梯子を調べる" },
      ],
    },
    {
      id: "lad",
      when: { type: "interact", target: "ladder", label: "梯子を上る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ladder" }, volume: 0.6 },
        { type: "subtitle", text: "一、二、三、……十八。そこで、梯子の上から、足音が降りてきた。", duration: 5 },
        { type: "objective", text: "上の人影を確かめる" },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "farmer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "梯子の上に、長靴の人影。逆さまに、降りてくる。", duration: 4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "farmer", minAngleDeg: 70 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "farmer", visible: false },
        { type: "sound", sound: "rattle", at: { node: "ladder" }, volume: 0.8 },
        { type: "subtitle", text: "梯子が、軋んだ。……いま、何段目だ？", duration: 5 },
      ],
    },
    {
      id: "pf",
      when: { type: "interact", target: "pitchfork", label: "熊手を手に取る", maxDistance: 3 },
      requires: ["lad"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "pitchfork" }, volume: 0.5 },
        { type: "subtitle", text: "熊手の柄に、爪でひっかいた数字。「四十二」を、何度も、何度も。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "below",
      when: { type: "time", at: 130 },
      actions: [
        { type: "visible", target: "below", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "足元の暗がりに、もう一人。梯子ではなく、あなたを見上げている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "below-gone",
      when: { type: "lookAway", target: "below", minAngleDeg: 70 },
      requires: ["below"],
      actions: [
        { type: "visible", target: "below", visible: false },
        { type: "sound", sound: "breath", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "silo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "梯子の段が、一段ずつ、上から抜け落ちてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "silo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "farmer", visible: true },
        { type: "move", target: "farmer", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "farmer", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "farmer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サイロの梯子",
          text: "「四十三段目、みーつけた」\n翌朝、サイロの梯子の段数を数えると、四十三段あった。\n最上段の一つだけ、人の手の形に、すり減っていた。",
        },
      ],
    })),
  ],
};
