import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給食室の配膳台」の演出データ。
 * トレイ tray-1、鍋 pot、冷蔵庫 fridge の interact 連鎖、人影 cook / kid、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyushoku-tray-xhb3",
  title: "給食室の配膳台",
  intro: [
    "廃校の給食室。人気のない夜の厨房。",
    "今日の分のカレーが、鍋で煮えている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "廃校の給食室。なぜか、今日の分のカレーが煮えている。", duration: 5 },
        { type: "objective", text: "トレイを並べる" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tray-1", label: "トレイを並べる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tray-1" }, volume: 0.5 },
        { type: "subtitle", text: "三十一枚のはず。一枚、足りない。", duration: 5 },
        { type: "objective", text: "鍋を確かめる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "pot",
      when: { type: "interact", target: "pot", label: "鍋の蓋を開ける", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "pot" }, volume: 0.6 },
        { type: "subtitle", text: "カレーの中で、何かが浮き沈みしている。蓋を戻した。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "kid",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配膳台の端に、子どもが並んでいる。給食当番の白衣は、着ていない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "kid-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["kid"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "subtitle", text: "トレイが、また一枚、消えた。", duration: 5 },
      ],
    },
    {
      id: "fridge",
      when: { type: "interact", target: "fridge", label: "冷蔵庫を開ける", maxDistance: 3 },
      requires: ["pot"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "fridge" }, volume: 0.6 },
        { type: "subtitle", text: "牛乳が三十一本。一本だけ、あなたの名前が書いてある。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "kitchen", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "「いただきます」大勢の声が、一斉に。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kitchen", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cook", visible: true },
        { type: "move", target: "cook", to: [2, 0, 6.5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cook", maxAngleDeg: 14, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給食室の配膳台",
          text: "「おかわりは、ありません」\n翌朝、給食室の鍋は空だった。\n配膳台には、トレイが三十一枚、きちんと揃えて並んでいた。",
        },
      ],
    })),
  ],
};
