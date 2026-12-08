import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ボールの音」の演出データ。
 * 体育館灯 group gym、倉庫灯 group store、ボール看板 ballsign1〜4（interact）、倉庫の扉 store-door、人影 shooter / inside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taiikukan-ct8k",
  title: "ボールの音",
  intro: [
    "放課後の体育館。片付け当番で、ボールを倉庫に戻す。",
    "ほかの部活は、もう、帰った。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.008 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "放課後、片付け当番。体育館には、誰もいない。", duration: 5 },
        { type: "objective", text: "ボールを拾って、用具倉庫にしまう" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "ballsign1", label: "ボールを拾う", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "一つ目。……ボールの跳ねる音が、まだ、聞こえる。拾ったのは、一つだけなのに。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "ballsign2", label: "ボールを拾う", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "二つ目。音が、背後から二つ、重なって跳ねる。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "shooter-on",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "shooter", visible: true },
        { type: "sound", sound: "thud", at: { node: "shooter" }, volume: 0.6 },
        { type: "subtitle", text: "隅のゴールの下に、誰かが立って、シュートを打っている。……ボールを、持っていない。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "shooter-gone",
      when: { type: "lookAway", target: "shooter", minAngleDeg: 65 },
      requires: ["shooter-on"],
      actions: [
        { type: "visible", target: "shooter", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.8 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "ballsign3", label: "ボールを拾う", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "thud", at: "behind", volume: 0.6 },
        { type: "lights", group: "gym", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "三つ目。体育館の電気が、すべて落ちた。音だけが、四方八方から、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 120 },
      unless: ["b3"],
      actions: [
        { type: "lights", group: "gym", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "thud", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "照明が一斉に落ちた。ボールの音だけが、四方から近づいてくる。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "b4",
      when: { type: "interact", target: "ballsign4", label: "ボールを拾う", maxDistance: 3 },
      requires: ["b3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "四つ目。……音が、ぴたりと、止んだ。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "用具倉庫にしまいに行く" },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      unless: ["b4"],
      actions: [
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "出入口の扉が、閉まった。倉庫だけが、細く、開いている。", duration: 5 },
        { type: "door", door: "store-door", state: "unlock" },
        { type: "door", door: "store-door", state: "open" },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "用具倉庫にしまいに行く" },
      ],
    },
    {
      id: "store",
      when: { type: "zone", center: [4.5, 1.5, 20.5], radius: 3.0 },
      requiresAny: ["b4", "lock"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "store", on: true },
        { type: "visible", target: "inside", visible: true },
        { type: "sound", sound: "thud", at: { node: "store-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "倉庫の中に、赤いユニフォームの人。ボールを、ついている。……足元には、一つも、ボールがない。", duration: 5 },
        { type: "face", target: "inside" },
      ],
    },
    {
      id: "store-auto",
      when: { type: "time", at: 215 },
      unless: ["store", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "store-door", state: "unlock" },
        { type: "door", door: "store-door", state: "open" },
        { type: "lights", group: "store", on: true },
        { type: "visible", target: "inside", visible: true },
        { type: "face", target: "inside" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "倉庫の扉が、勝手に開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "inside", maxAngleDeg: 24, maxDistance: 22 },
      requiresAny: ["store", "store-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ボールの音",
          text: "翌朝、体育館のボールかごには、一つだけ多く、古いボールが入っていた。\n半世紀前の校名が、消えかけた字で、書かれていた。",
        },
      ],
    })),
  ],
};
