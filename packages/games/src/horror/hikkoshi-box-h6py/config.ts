import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「開けていない箱」の演出データ。
 * 照明 group room、段ボール box-1〜4 / box-x、人影 resident、扉 front。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hikkoshi-box-h6py",
  title: "開けていない箱",
  intro: [
    "引っ越し翌日のワンルーム。段ボールは、あと十個。",
    "まだ、部屋のどこに何があるのか、分からない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 6] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "引っ越し翌日。まだ、床にも段ボールが積まれている。", duration: 5 },
        { type: "objective", text: "段ボールを開けて荷ほどきする（E）" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "box-1", label: "開ける", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-1" }, volume: 0.5 },
        { type: "visible", target: "box-1", visible: false },
        { type: "subtitle", text: "食器。割れていない。", duration: 5 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "box-2", label: "開ける", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-2" }, volume: 0.5 },
        { type: "visible", target: "box-2", visible: false },
        { type: "subtitle", text: "本と、見覚えのない栞。どちらも、買った覚えがない。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "x-show",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "box-x", visible: true },
        { type: "subtitle", text: "リストは十個。……一つ、数が合わない。", duration: 4 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "box-3", label: "開ける", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-3" }, volume: 0.5 },
        { type: "visible", target: "box-3", visible: false },
        { type: "subtitle", text: "衣類。畳み方が、自分のものではない。", duration: 4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "x-move",
      when: { type: "lookAway", target: "box-x", minAngleDeg: 70 },
      requires: ["x-show"],
      actions: [
        { type: "move", target: "box-x", to: [0, 0.28, 5], duration: 1.5 },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後で、箱が床を擦った。さっきより、近い。", duration: 4 },
      ],
    },
    {
      id: "b4",
      when: { type: "interact", target: "box-4", label: "開ける", maxDistance: 3 },
      requires: ["b3"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-4" }, volume: 0.5 },
        { type: "visible", target: "box-4", visible: false },
        { type: "visible", target: "label", visible: true },
        { type: "heartbeat", bpm: 100 },
        { type: "subtitle", text: "空っぽ。……底に「ワレモノ注意　差出人：あなた」の紙が貼られている。", duration: 5 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.25 },
        { type: "subtitle", text: "ブレーカーが落ちた。窓の外の街灯だけが、部屋に差す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "lights-on",
      when: { type: "after", trigger: "lights", delay: 4 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "door", door: "front", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "front" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "玄関の鍵が閉まった。外からではなく、内側から。", duration: 5 },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "クローゼットを調べる" },
      ],
    },
    {
      id: "last-box",
      when: { type: "interact", target: "box-x", label: "最後の箱を開ける", maxDistance: 3 },
      requires: ["lights-on"],
      actions: [
        { type: "visible", target: "box-x", visible: false },
        { type: "sound", sound: "rattle", at: { node: "box-x" }, volume: 0.8 },
        { type: "subtitle", text: "箱の中は、空だ。……そして、近くで、クローゼットの戸が軋む音がした。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
      ],
    },
    {
      id: "closet",
      when: { type: "interact", target: "closet", label: "クローゼットを開ける", maxDistance: 3 },
      requires: ["lights-on"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "resident", visible: true },
        { type: "sound", sound: "creak", at: { node: "closet" }, volume: 0.9 },
        { type: "lights", group: "room", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "戸の隙間から、長い髪が、ゆっくり垂れてきた。", duration: 5 },
      ],
    },
    {
      id: "closet-auto",
      when: { type: "after", trigger: "lights-on", delay: 38 },
      unless: ["closet", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "resident", visible: true },
        { type: "sound", sound: "creak", at: { node: "closet" }, volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "クローゼットの戸が、内側からゆっくり開く。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "resident", maxAngleDeg: 25, maxDistance: 10 },
      requiresAny: ["closet", "closet-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "resident" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "開けていない箱",
          text: "管理会社は、前の住人はいないと言った。\n荷物リストには、十一個目の箱が、あなたの字で書き足されていた。",
        },
      ],
    })),
  ],
};
