import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「団地の階段」の演出データ。
 * 階段灯 group stair、最上階の赤灯 group top、階数表示 floor1〜4、郵便受け mailbox（interact）、人影 neighbor / below。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "danchi-wxuh",
  title: "団地の階段",
  intro: [
    "エレベーターのない団地。",
    "五階の自宅まで、階段で上がる。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.4, 8] },
  fog: { color: [0.04, 0.05, 0.04], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "subtitle", text: "エレベーターのない団地。五階の自宅まで、階段で上がる。", duration: 5 },
        { type: "objective", text: "五階まで上がる" },
      ],
    },
    {
      id: "f1",
      when: { type: "look", target: "floor1", maxAngleDeg: 35, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "2階、と書いてある。……上がってきたのは、まだ、一階ぶんのはず。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "f3",
      when: { type: "look", target: "floor3", maxAngleDeg: 35, maxDistance: 8 },
      requires: ["f1"],
      actions: [
        { type: "subtitle", text: "4階。さっきから、数字が、一つずつ、早い。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "steps",
      when: { type: "time", at: 75 },
      unless: ["mail"],
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "下から、足音が、ついてくる。止まると、止まる。", duration: 5 },
      ],
    },
    {
      id: "mail",
      when: { type: "interact", target: "mailbox", label: "郵便受けを開ける", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.5 },
        { type: "subtitle", text: "郵便受けには、あなた宛ての、手書きの紙。「おかえりなさい。もう、上にいます」", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "stair", on: false },
        { type: "lights", group: "top", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "neighbor", visible: true },
        { type: "visible", target: "below", visible: true },
        { type: "subtitle", text: "階段の灯りが落ち、最上階だけが赤く点いた。上にも下にも、人が立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "自宅の扉へ" },
      ],
    },
    {
      id: "door",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "neighbor" },
        { type: "face", target: "below" },
        { type: "sound", sound: "knock", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "503の扉が、内側から、ノックされた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "neighbor", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neighbor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neighbor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "団地の階段",
          text: "翌朝、管理人は言った。「503は、三年前から空室です」。\n郵便受けには、あなた宛ての手紙が、毎日、溜まっていた。",
        },
      ],
    })),
  ],
};
