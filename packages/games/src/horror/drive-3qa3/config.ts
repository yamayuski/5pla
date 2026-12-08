import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ご注文をどうぞ」の演出データ。
 * レーン灯 group lane、窓口灯 group window、スピーカー看板 order と袋の看板 bag（interact）、人影 driver / clerk。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drive-3qa3",
  title: "ご注文をどうぞ",
  intro: [
    "終電を逃した帰り道、閉店したハンバーガー店のドライブスルーを、歩いて抜ける。",
    "スピーカーが、まだ、点いている。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.014 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電後の帰り道、閉店した店のレーンを近道にした。", duration: 5 },
        { type: "objective", text: "レーンを歩き抜ける" },
      ],
    },
    {
      id: "speak1",
      when: { type: "zone", center: [1.0, 1.5, 6], radius: 3.2 },
      actions: [
        { type: "sound", sound: "static", at: { node: "order" }, volume: 0.7 },
        { type: "subtitle", text: "スピーカー『ご注文を、どうぞ』……店は、閉まっているのに。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "speak2",
      when: { type: "interact", target: "order", label: "返事をする", maxDistance: 3 },
      requires: ["speak1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "order" }, volume: 0.6 },
        { type: "subtitle", text: "『ご注文を、繰り返します。……お一人様。持ち帰りで、よろしいですね』", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "speak-auto",
      when: { type: "time", at: 70 },
      unless: ["speak2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "order" }, volume: 0.6 },
        { type: "subtitle", text: "『ご注文を、どうぞ。……どうぞ。』", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "driver",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "step", at: { node: "driver" }, volume: 0.4 },
        { type: "subtitle", text: "レーンの途中に、前の客が立っている。運転席ではなく、地面に。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "driver-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 65 },
      requires: ["driver"],
      actions: [
        { type: "visible", target: "driver", visible: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "window-on",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "window", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "chime", at: { node: "window" }, volume: 0.7 },
        { type: "subtitle", text: "窓口に灯りがついた。『お待たせしました。……お客さま、そのまま、お進みください』", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "drone", level: 0.25 },
        { type: "objective", text: "お受け取り口まで進む" },
      ],
    },
    {
      id: "bag",
      when: { type: "interact", target: "bag", label: "袋を受け取る", maxDistance: 3 },
      requires: ["window-on"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "sound", sound: "thud", at: { node: "window" }, volume: 0.6 },
        { type: "subtitle", text: "袋は、温かい。中身を見ようとして、窓口の奥を見上げた。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "bag-auto",
      when: { type: "after", trigger: "window-on", delay: 32 },
      unless: ["bag", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "face", target: "clerk" },
        { type: "sound", sound: "whisper", at: { node: "window" }, volume: 0.7 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "窓口の奥に、店員が立っている。袋を差し出したまま、笑っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "clerk", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["bag", "bag-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ご注文をどうぞ",
          text: "防犯カメラには、閉店後のレーンを歩く一人の姿だけが映っていた。\n注文履歴には、「お持ち帰り・一名様」が、毎晩、同じ時刻に記録されている。",
        },
      ],
    })),
  ],
};
