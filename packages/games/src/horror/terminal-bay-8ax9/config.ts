import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ターミナルの降車場」の演出データ。
 * 乗り場 bay-1〜3 の interact 連鎖、人影 queue / driver、自動ドア exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "terminal-bay-8ax9",
  title: "ターミナルの降車場",
  intro: [
    "最終バスを逃した深夜のバスターミナル。",
    "電光掲示だけが、光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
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
        { type: "subtitle", text: "最終バスを逃した深夜のターミナル。次の便を待つ。", duration: 5 },
        { type: "objective", text: "乗り場を確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bay-1", label: "一番のりばを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "bay-1" }, volume: 0.5 },
        { type: "subtitle", text: "掲示は「○○駅前」。……いや、さっきは「△△駅前」と読めた。", duration: 5 },
        { type: "objective", text: "次の乗り場を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "bay-2", label: "二番のりばを確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "bay-2" }, volume: 0.6 },
        { type: "subtitle", text: "行き先の地名が、文字化けのように崩れている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "q1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "queue", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "一番のりばに、列。全員、こちらに背を向けて、同じ姿勢で立っている。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "q1-gone",
      when: { type: "lookAway", target: "queue", minAngleDeg: 70 },
      requires: ["q1"],
      actions: [
        { type: "visible", target: "queue", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "列が消えた。靴音だけが、揃って、遠ざかる。", duration: 5 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "bay-3", label: "三番のりばを確かめる", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "bay-3" }, volume: 0.6 },
        { type: "subtitle", text: "三番のりばの行き先は、空欄。その奥に、回送の表示のバスが、停まっている。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "term", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "「回送バスが、参ります」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "term", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "driver", visible: true },
        { type: "move", target: "driver", to: [2, 0, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ターミナルの降車場",
          text: "「お乗りですか」\n翌朝、ターミナルの運行表には、行き先のない便が一本だけ、増えていた。\n乗客数の欄には、あなたの名前が書かれていた。",
        },
      ],
    })),
  ],
};
