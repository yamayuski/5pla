import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「追い焚き」の演出データ。
 * 浴室灯 group room、給湯パネル panel / panel2 / panel3（切り替え・interact）、鏡 mirror、浴室の戸 bathdoor、人影 bather / standing。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "oidaki-m2cy",
  title: "追い焚き",
  intro: [
    "残業帰りの深夜。風呂を沸かしておいた浴室から、湯気がもれている。",
    "給湯パネルは、ずっと同じ温度のはず。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.5, 5] },
  fog: { color: [0.05, 0.06, 0.06], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "残業帰り。風呂を、沸かしておいたはず。", duration: 5 },
        { type: "objective", text: "浴室の湯加減を確かめる" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "panel", label: "追い焚きを止める", maxDistance: 3 },
      unless: ["p2"],
      actions: [
        { type: "visible", target: "panel", visible: false },
        { type: "visible", target: "panel2", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "40℃、追い焚き中。……押した覚えがないのに、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 45 },
      unless: ["p1"],
      actions: [
        { type: "visible", target: "panel", visible: false },
        { type: "visible", target: "panel2", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "給湯パネルの表示が、勝手に「追い焚き中」に変わった。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "steam",
      when: { type: "time", at: 80 },
      actions: [
        { type: "fog", density: 0.07, duration: 6 },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "湯気が、浴室から、脱衣所に溢れてくる。……熱すぎる。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "bather",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bather", visible: true },
        { type: "sound", sound: "breath", at: { node: "bather" }, volume: 0.4 },
        { type: "subtitle", text: "湯舟の中に、頭が、浮いている。湯気で、顔は見えない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "bather-away",
      when: { type: "lookAway", target: "bather", minAngleDeg: 65 },
      requires: ["bather"],
      actions: [
        { type: "visible", target: "bather", visible: false },
        { type: "visible", target: "standing", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "panel2", label: "追い焚きを止める", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "panel2", visible: false },
        { type: "visible", target: "panel3", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "subtitle", text: "表示が、36.5℃。……人の体温。止まらない。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 155 },
      actions: [
        { type: "door", door: "bathdoor", state: "close" },
        { type: "door", door: "bathdoor", state: "lock" },
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "panel2", visible: false },
        { type: "visible", target: "panel3", visible: true },
        { type: "subtitle", text: "脱衣所の戸が、閉まった。湯気で、灯りが、にじむ。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "鏡を、確かめる" },
      ],
    },
    {
      id: "mirror",
      when: { type: "look", target: "mirror", maxAngleDeg: 25, maxDistance: 5 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "bather", visible: true },
        { type: "visible", target: "standing", visible: false },
        { type: "face", target: "bather" },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "曇った鏡に、手のひらの形が、内側から、浮かび上がる。振り向くと、湯舟の中から、顔が上がってくる。", duration: 5 },
      ],
    },
    {
      id: "mirror-auto",
      when: { type: "after", trigger: "lock", delay: 32 },
      unless: ["mirror", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "bather", visible: true },
        { type: "visible", target: "standing", visible: false },
        { type: "face", target: "bather" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "湯舟の中の頭が、ゆっくり、こちらを向いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bather", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["mirror", "mirror-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bather" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bather" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "追い焚き",
          text: "翌朝、浴槽の湯は、四十度のまま、満たされていた。\n管理会社は、この部屋のガス栓は、三年前から、閉まっていると言う。",
        },
      ],
    })),
  ],
};
