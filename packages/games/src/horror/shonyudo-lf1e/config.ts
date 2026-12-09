import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鍾乳洞の順路」の演出データ。
 * 洞内のゾーン z1/z2 で後方照明が落ちる、看板 warn・石筍 stalag の interact、人影 crawler / guide、鉄格子 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shonyudo-lf1e",
  title: "鍾乳洞の順路",
  intro: [
    "閉館後の観光鍾乳洞。",
    "順路の矢印だけが、青く光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.03 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "閉館後の点検。ライトアップ付きの順路を、出口まで歩いて確かめる。", duration: 5 },
        { type: "objective", text: "順路を進む" },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.5 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "lights", group: "cave-a", on: false },
        { type: "subtitle", text: "背後の照明が、一区画、落ちた。点検員は、ほかにいないはず。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "warn", label: "看板を確かめる", maxDistance: 3 },
      requires: ["z1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "warn" }, volume: 0.5 },
        { type: "subtitle", text: "「落石注意」。さっきも、これと同じ看板の前を通った。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "crawler", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "岩陰に、四つん這いの何かが、いる。ライトを避けるように。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "crawler", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "crawler", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z2",
      when: { type: "zone", center: [0, 0, 12], radius: 2.5 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
        { type: "lights", group: "cave-b", on: false },
        { type: "subtitle", text: "また、後ろから灯りが消えた。出口まで 280m、の矢印。数字が、減らない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stalag", label: "石筍に触れる", maxDistance: 3 },
      requires: ["z2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stalag" }, volume: 0.6 },
        { type: "subtitle", text: "濡れている。……温かい。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.8 },
        { type: "lights", group: "cave-c", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "入口の鉄格子が、閉まる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cave-a", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guide", visible: true },
        { type: "move", target: "guide", to: [0, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guide", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guide" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guide" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鍾乳洞の順路",
          text: "「お客様、閉館のお時間です」\n翌朝、順路の入場記録に、出口の通過がない人数が、一人ぶん増えていた。",
        },
      ],
    })),
  ],
};
