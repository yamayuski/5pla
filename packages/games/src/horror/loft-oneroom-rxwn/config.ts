import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ロフト付きワンルームの梯子」の演出データ。
 * 梯子 ladder / クローゼット closet / 浴室 bath の interact 連鎖、人影 dangle / visitor、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "loft-oneroom-rxwn",
  title: "ロフト付きワンルームの梯子",
  intro: [
    "夜の内見、ロフト付きワンルーム。",
    "梯子の影が、床に、長く、伸びている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.01 },
  ambient: { intensity: 0.24, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の内見。ロフト付きワンルーム。不動産屋は、先に帰った。梯子と収納を、自分で確かめる。", duration: 5 },
        { type: "objective", text: "梯子を確かめる" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "ladder", label: "梯子を上り下りする", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ladder" }, volume: 0.6 },
        { type: "subtitle", text: "ロフトの床板が、軋んだ。上から、足音。部屋は、何も変わっていないのに、家具が、ほんの少し、ずれている。", duration: 5 },
        { type: "objective", text: "クローゼットを見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "closet", label: "クローゼットを開ける", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "closet" }, volume: 0.5 },
        { type: "subtitle", text: "空のハンガーが、一斉に、こちらへ傾いている。そのうち一本は、まだ揺れている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "dangle", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "ロフトの縁から、白い足が、ぶら下がっている。ぶらぶらと。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "dangle", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "dangle", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bath", label: "ユニットバスを確かめる", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bath" }, volume: 0.6 },
        { type: "subtitle", text: "浴室の鏡に、手形。内側から。さっきまで、誰かが、浸かっていたような湿気。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "v1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "visitor", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "玄関に、スーツの人。「鍵、閉めますね」。名刺には、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "v1-gone",
      when: { type: "lookAway", target: "visitor", minAngleDeg: 70 },
      requires: ["v1"],
      actions: [
        { type: "visible", target: "visitor", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "studio", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ロフトの梯子が、ひとりでに、倒れた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "studio", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dangle", visible: true },
        { type: "move", target: "dangle", to: [0, 0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dangle", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dangle" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dangle" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ロフト付きワンルームの梯子",
          text: "「ご契約、ありがとうございます」\n翌朝、不動産屋の契約書には、あなたの署名と、「入居済」の印が、押されていた。",
        },
      ],
    })),
  ],
};
