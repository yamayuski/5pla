import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「活版工房の組版」の演出データ。
 * 活字ケース case-a/b / 組版台 stone の interact 連鎖、人影 reader / printer、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kappan-kobo-ysws",
  title: "活版工房の組版",
  intro: [
    "閉業した活版印刷工房。",
    "インクの匂いと、金属の冷たさが、残っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉業した活版印刷工房の整理。最後に、見本の組版を一枚だけ、頼まれた。", duration: 5 },
        { type: "objective", text: "活字を拾う" },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "case-a", label: "活字を拾う", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "case-a" }, volume: 0.5 },
        { type: "subtitle", text: "拾った活字を並べる。組み上がった一行は、「あなたは　いま　活字を拾った」。", duration: 5 },
        { type: "objective", text: "続きを拾う" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "case-b", label: "続きを拾う", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "case-b" }, volume: 0.6 },
        { type: "subtitle", text: "並べる前に、組版台の上に、続きが、並んでいる。「あなたは　つぎに　ふりかえる」。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "reader", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際に、人。刷り上がりの紙を、読んでいる。顔を、上げない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "reader", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "reader", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stone", label: "組版台を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stone" }, volume: 0.6 },
        { type: "subtitle", text: "組み上がった文面。「あなたは　うしろを　むく」。今夜は、まだ、そうしていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "printer", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "印刷機の陰に、人影。ローラーが、ひとりでに、回っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "printer", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "printer", visible: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "kobo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "印刷機が、動き出した。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kobo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "printer", visible: true },
        { type: "move", target: "printer", to: [1.5, 0, 7], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "printer", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "printer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "printer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "活版工房の組版",
          text: "「刷り上がりました」\n翌朝、工房に残っていた最後の一枚には、あなたの結末が、活字の凹みで、刷られていた。",
        },
      ],
    })),
  ],
};
