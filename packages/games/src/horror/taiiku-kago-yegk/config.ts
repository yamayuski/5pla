import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ボール籠の数え歌」の演出データ。
 * ボール籠 cage の interact、ball-1 の move/拾う、人影 coach、引き戸 slide-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taiiku-kago-yegk",
  title: "ボール籠の数え歌",
  intro: [
    "体育倉庫の片づけ当番。部員は皆、先に帰った。",
    "ボールを数えて、籠に戻す。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.014 },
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
        { type: "subtitle", text: "体育倉庫の片づけ当番。ボールは九個。数えて戻す。", duration: 5 },
        { type: "objective", text: "ボール籠を確認する" },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "cage", label: "ボールを数える", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "一、二、三、……八つ。一つ足りない。", duration: 5 },
        { type: "objective", text: "足りないボールを探す" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "song1",
      when: { type: "time", at: 55 },
      requires: ["count"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "どこからか数え歌。「いーち、にーい」", duration: 5 },
        { type: "move", target: "ball-1", to: [0, 0.15, 5], duration: 6 },
      ],
    },
    {
      id: "ball1",
      when: { type: "interact", target: "ball-1", label: "ボールを拾う", maxDistance: 3 },
      requires: ["song1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ball-1" }, volume: 0.5 },
        { type: "visible", target: "ball-1", visible: false },
        { type: "subtitle", text: "ボールは氷のように冷たかった。籠に戻すと、また一つ減っている。", duration: 5 },
        { type: "heartbeat", bpm: 85 },
      ],
    },
    {
      id: "song2",
      when: { type: "time", at: 105 },
      requires: ["count"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "「さーん、しーい」声が、跳び箱の中から。", duration: 5 },
        { type: "visible", target: "coach", visible: true },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "coach-gone",
      when: { type: "lookAway", target: "coach", minAngleDeg: 70 },
      requires: ["song2"],
      actions: [
        { type: "visible", target: "coach", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "door", door: "slide-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "slide-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "store", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "「きゅーう」……歌が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "store", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "coach", visible: true },
        { type: "move", target: "coach", to: [0, 0, 4.5], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "coach", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "coach" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "coach" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ボール籠の数え歌",
          text: "「十個目、みーつけた」\n翌朝、体育倉庫のボール籠には九個のボールと、一足の上履きが入っていた。\n上履きの名前は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
