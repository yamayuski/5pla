import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「曇った窓」の演出データ。
 * 照明 group living/hall/bed、窓の文字 msg-1〜3、人影 outside（窓の外）/ pale（押入れ）、扉 bed-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kumori-mado-j3xo",
  title: "曇った窓",
  intro: [
    "築四十年の借家で、一人で冬を越す。",
    "暖房を入れると、窓が曇りはじめた。",
  ],
  spawn: { position: [0, 1.6, 2.5], lookAt: [0, 1.5, 0] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "借家の窓が、びっしりと曇っている。外は、零下。", duration: 5 },
        { type: "objective", text: "部屋を見て回る" },
      ],
    },
    {
      id: "msg1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "visible", target: "msg-1", visible: true },
        { type: "sound", sound: "whisper", at: { node: "win-1" }, volume: 0.3 },
        { type: "subtitle", text: "窓に、指でなぞった跡。……「あ」。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "msg2",
      when: { type: "zone", center: [0, 1.5, 9], radius: 1.5 },
      requires: ["msg1"],
      actions: [
        { type: "visible", target: "msg-2", visible: true },
        { type: "sound", sound: "drip", at: { node: "win-2" }, volume: 0.4 },
        { type: "subtitle", text: "廊下の窓にも。……「け」。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "look-win",
      when: { type: "look", target: "win-1", maxAngleDeg: 25, maxDistance: 5 },
      requires: ["msg1"],
      actions: [
        { type: "subtitle", text: "文字の跡は、内側からなぞられている。……指の跡は、あなたよりずっと小さい。", duration: 5 },
      ],
    },
    {
      id: "outside",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "outside", visible: true },
        { type: "sound", sound: "knock", at: { node: "win-1" }, volume: 0.7 },
        { type: "subtitle", text: "コン、コン。窓の外に、白い顔。", duration: 4 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "outside-gone",
      when: { type: "lookAway", target: "outside", minAngleDeg: 60 },
      requires: ["outside"],
      actions: [
        { type: "visible", target: "outside", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "heater",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "living", on: false },
        { type: "lights", group: "hall", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.25 },
        { type: "fog", density: 0.06, duration: 4 },
        { type: "subtitle", text: "暖房が、止まった。窓の曇りが、すっと濃くなる。", duration: 5 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "bed",
      when: { type: "zone", center: [0, 1.5, 15], radius: 2.5 },
      requires: ["heater"],
      actions: [
        { type: "visible", target: "msg-3", visible: true },
        { type: "sound", sound: "whisper", at: { node: "win-3" }, volume: 0.6 },
        { type: "door", door: "bed-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "bed-door" }, volume: 0.7 },
        { type: "subtitle", text: "寝室の窓に、三文字目。……「て」。あ、け、て。扉が閉まった。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "押入れを調べる" },
      ],
    },
    {
      id: "auto-bed",
      when: { type: "time", at: 190 },
      unless: ["bed"],
      actions: [
        { type: "visible", target: "msg-3", visible: true },
        { type: "door", door: "bed-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "bed-door" }, volume: 0.7 },
        { type: "lights", group: "bed", on: false },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "押入れを調べる" },
      ],
    },
    {
      id: "closet",
      when: { type: "interact", target: "closet-sign", label: "押入れを開ける", maxDistance: 3 },
      requires: ["bed", "auto-bed"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "pale", visible: true },
        { type: "lights", group: "bed", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "creak", at: { node: "closet-sign" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "襖が、内側から、すっと開いた。", duration: 5 },
      ],
    },
    {
      id: "closet-auto",
      when: { type: "time", at: 250 },
      unless: ["closet", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "pale", visible: true },
        { type: "lights", group: "bed", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "creak", at: { node: "closet-sign" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "押入れの襖が、ひとりでに開く。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pale", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["closet", "closet-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pale" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pale" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "曇った窓",
          text: "大家さんは、「あの部屋は、冬の間、誰も住んでいません」と言った。\n窓の結露には、毎晩、同じ三文字が内側からなぞられている。",
        },
      ],
    })),
  ],
};
