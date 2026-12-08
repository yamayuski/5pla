import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水門管理室」の演出データ。
 * 管理室灯 group ctl、警報灯 group alarm、水位表示 lv0〜lv3（切り替え）、操作盤 gatectl（interact）、人影 outside / inside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suimon-y6ft",
  title: "水門管理室",
  intro: [
    "台風が近づく夜。河口の水門管理室で、水位を見張る当番になった。",
    "無線は、先ほどから、雑音だけだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "台風接近。無人の水門管理室で、水位を見張る当番。", duration: 5 },
        { type: "objective", text: "水位計を見張る" },
      ],
    },
    {
      id: "lv1",
      when: { type: "time", at: 45 },
      actions: [
        { type: "visible", target: "lv0", visible: false },
        { type: "visible", target: "lv1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "水位 1.40m。下がっている。窓の外の水音は、さっきより、大きい。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "log",
      when: { type: "look", target: "log", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "巡視記録：前任者、最終記録『水が、窓まで』。日付は、昨日。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "lv2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "lv1", visible: false },
        { type: "visible", target: "lv2", visible: true },
        { type: "lights", group: "alarm", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "subtitle", text: "水位 0.30m。異常低下。警報。……窓の外で、何かが、水の中から、這い上がる音。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "inside",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "inside", visible: true },
        { type: "subtitle", text: "制御盤の脇に、誰かが立っている。濡れた髪で、背を向けて。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "inside-gone",
      when: { type: "lookAway", target: "inside", minAngleDeg: 65 },
      requires: ["inside"],
      actions: [
        { type: "visible", target: "inside", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.7 },
      ],
    },
    {
      id: "gate",
      when: { type: "interact", target: "gatectl", label: "水門を開ける", maxDistance: 3 },
      requires: ["lv2"],
      unless: ["lv3"],
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.7 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "subtitle", text: "水門が、動いた。窓の外の水音が、一気に、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "lv3",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "lv2", visible: false },
        { type: "visible", target: "lv3", visible: true },
        { type: "lights", group: "ctl", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "水位計が、応答しなくなった。照明が落ち、窓の外が、真っ黒に、満ちている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "窓の外を、確かめる" },
      ],
    },
    {
      id: "outside",
      when: { type: "time", at: 195 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "outside", visible: true },
        { type: "face", target: "outside" },
        { type: "sound", sound: "drip", at: { node: "outside" }, volume: 0.9 },
        { type: "sound", sound: "whisper", at: { node: "outside" }, volume: 0.6 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "窓の外の足場に、びしょ濡れの作業着の人が、立っている。こちらを、じっと、見ている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "outside", maxAngleDeg: 22, maxDistance: 12 },
      requiresAny: ["outside"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水門管理室",
          text: "翌朝、管理室の机には、乾いた作業着が、きちんと畳んで置かれていた。\n水門の記録には、昨夜、誰も操作していないのに、「開放」の記録が、残っていた。",
        },
      ],
    })),
  ],
};
