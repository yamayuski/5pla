import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「民泊の暗証番号」の演出データ。
 * 鍵ボックス lockbox / 布団 futon / 押入れ closet の interact 連鎖、人影 guest / shadow、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "minpaku-key-1s51",
  title: "民泊の暗証番号",
  intro: [
    "出張先の民泊の一室。",
    "玄関の鍵ボックスだけが、冷たい。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "出張先の民泊。玄関の鍵ボックスに、メールで届いた四桁の暗証番号を入れる。", duration: 5 },
        { type: "objective", text: "鍵ボックスを開ける" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "lockbox", label: "暗証番号を入れる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "lockbox" }, volume: 0.5 },
        { type: "subtitle", text: "カチャ。……開いた。中の鍵は、すでに、誰かの体温で温かい。", duration: 5 },
        { type: "objective", text: "布団を確かめる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "futon", label: "布団を確かめる", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "futon" }, volume: 0.5 },
        { type: "subtitle", text: "布団が、人の形に、へこんでいる。まだ、温かい。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の傍に、先客。うつむいて、荷物を、整えている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "closet", label: "押入れを確かめる", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "closet" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの中から、布団を畳む音。名簿の表示は「2 名」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "shadow", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの前に、立つ影。襖は、閉まったまま。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "shadow", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "shadow", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "minpaku", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、内側から、掛かった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "minpaku", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shadow", visible: true },
        { type: "move", target: "shadow", to: [1.2, 0, 5.5], duration: 6 },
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
          title: "民泊の暗証番号",
          text: "「おかえりなさい」\n翌朝のチェックアウト記録には、宿泊者が一名、残っていると、表示されていた。",
        },
      ],
    })),
  ],
};
