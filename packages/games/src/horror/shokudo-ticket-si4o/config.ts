import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社員食堂の食券機」の演出データ。
 * 食券機 vending / 配膳口 hatch の interact 連鎖、人影 cook / diner、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokudo-ticket-si4o",
  title: "社員食堂の食券機",
  intro: [
    "残業明けの社員食堂。",
    "食券機だけが、薄く光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.01 },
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
        { type: "subtitle", text: "残業明けの社員食堂。電気だけが点いている。食券機に、灯りがある。", duration: 5 },
        { type: "objective", text: "食券機を調べる" },
      ],
    },
    {
      id: "v1",
      when: { type: "interact", target: "vending", label: "食券を買う", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "vending" }, volume: 0.6 },
        { type: "subtitle", text: "ボタンは全部「売切」。ただ、一つだけ、光っている。「？？？定食」。", duration: 5 },
        { type: "objective", text: "配膳口を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "v2",
      when: { type: "interact", target: "vending", label: "「？？？定食」を押す", maxDistance: 3 },
      requires: ["v1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "vending" }, volume: 0.8 },
        { type: "subtitle", text: "カタン。食券が出た。番号は、あなたの社員番号と同じ。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hatch", label: "食券を出す", maxDistance: 3 },
      requires: ["v2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "配膳口の奥は、暗い。トレイが、押し出されてきた。湯気だけが乗っている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "cook", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配膳口の奥に、調理白衣。ずっと、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "cook", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "cook", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "diner", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "長テーブルの端で、誰かが、食べている。音は、聞こえない。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "diner", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "diner", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "canteen", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "「お残しは、できません」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "canteen", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cook", visible: true },
        { type: "move", target: "cook", to: [0, 0, 9], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cook", maxAngleDeg: 20, maxDistance: 14 },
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
          title: "社員食堂の食券機",
          text: "「召し上がれ」\n翌朝、食券機の売上記録に、一件だけ「？？？定食」があった。\n購入者の欄は、あなたの社員番号だった。",
        },
      ],
    })),
  ],
};
