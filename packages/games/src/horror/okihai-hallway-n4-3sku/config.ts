import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「置き配の足音」の演出データ。
 * interact 連鎖、zone 発火、人影 oh-hito / oh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "okihai-hallway-n4-3sku",
  title: "置き配の足音",
  intro: [
    "夜のマンションの廊下。",
    "遠くで、エレベーターの、うなり。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "帰宅したマンションの廊下。置き配が届いている。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "danbo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "箱の中から、ことり、と音。振ると、中身が、振り返す。", duration: 5 },
        { type: "objective", text: "宅配ボックスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "takuhai", label: "宅配ボックスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "takuhai" }, volume: 0.6 },
        { type: "subtitle", text: "宅配ボックスの扉に、手形。内側から。ランプは「空」を示している。", duration: 5 },
        { type: "objective", text: "表札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hyousatsu", label: "表札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hyousatsu" }, volume: 0.6 },
        { type: "subtitle", text: "表札が、あなたの名前に書き換わっている。ここは、あなたの部屋では、ない。", duration: 5 },
        { type: "objective", text: "消火栓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoukasen", label: "消火栓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shoukasen" }, volume: 0.6 },
        { type: "subtitle", text: "消火栓の赤い扉の隙間から、のぞく目。まばたきが、遅い。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "伝票の宛名は、あなたの名前。送り主の欄は、空白。箱は、少し、温かい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たり、帽子を深くかぶった配達員の人影。段ボールを抱えて、じっと動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "配達員が、猛然と駆けてくる。段ボールの底が抜け、中から、無数の手が、こぼれ落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oh-hito2", visible: false },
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
        { type: "lights", group: "oh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常階段のドアが、荷物の山で、塞がれる。廊下の蛍光灯が、奥から一本ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "oh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oh-hito2", visible: true },
        { type: "move", target: "oh-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "置き配の足音",
          text: "「ご不在でしたので、お持ち帰りします」\n翌朝、廊下には、空の段ボールが、ひとつ。あなたの靴が、きちんと揃えて、箱に入っていた。",
        },
      ],
    })),
  ],
};
