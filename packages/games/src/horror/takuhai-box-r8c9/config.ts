import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「宅配ボックスの暗証番号」の演出データ。
 * 宅配ボックス box-1〜3 の interact 連鎖、人影 resident / courier、自動ドア exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takuhai-box-r8c9",
  title: "宅配ボックスの暗証番号",
  intro: [
    "帰宅したマンションのロビー。夜の十二時を過ぎている。",
    "宅配ボックスに荷物が届いているらしい。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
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
        { type: "subtitle", text: "帰宅したマンションのロビー。通知アプリに「宅配ボックスに荷物が三つ」。", duration: 5 },
        { type: "objective", text: "宅配ボックスを開ける" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "box-1", label: "荷物を取り出す", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "box-1" }, volume: 0.6 },
        { type: "subtitle", text: "宛名はあなたの名前。差出人の欄は、あなたの部屋番号の一つ上の階。", duration: 5 },
        { type: "objective", text: "次の荷物を確かめる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "floor",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "subtitle", text: "エレベーターが降りてくる。階数表示は、存在しない階を通過した。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "box-2", label: "荷物を取り出す", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "box-2" }, volume: 0.6 },
        { type: "subtitle", text: "箱が妙に軽い。中から、小さく何かを引っかく音。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "resident",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "resident", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "エレベーターの前に、住人らしき人影。ずっとこちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "res-gone",
      when: { type: "lookAway", target: "resident", minAngleDeg: 70 },
      requires: ["resident"],
      actions: [
        { type: "visible", target: "resident", visible: false },
        { type: "sound", sound: "chime", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "box-3", label: "荷物を取り出す", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "box-3" }, volume: 0.6 },
        { type: "subtitle", text: "三つ目の箱は、空だった。取り出し口の奥に、手のひらの跡が内側からついている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "lobby", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "「お荷物は、お届けに上がりました」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lobby", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "courier", visible: true },
        { type: "move", target: "courier", to: [0, 0, 5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "courier", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "courier" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "courier" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "宅配ボックスの暗証番号",
          text: "「受け取りサイン、お願いします」\n翌朝、宅配ボックスの履歴には、あなたが三つの荷物を受け取った記録だけが残っていた。\n四つ目の荷物は、記録にない。",
        },
      ],
    })),
  ],
};
