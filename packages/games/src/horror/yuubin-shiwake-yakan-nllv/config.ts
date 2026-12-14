import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便局の夜間仕分け」の演出データ。
 * interact 連鎖、zone 発火、人影 yubin-hito / yubin-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yuubin-shiwake-yakan-nllv",
  title: "郵便局の夜間仕分け",
  intro: [
    "夜の郵便局。",
    "仕分けの紙の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間の仕分け室。郵便を、さばく。", duration: 5 },
        { type: "objective", text: "仕分け棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tana", label: "仕分け棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "棚の宛先の欄が、すべて、この局の住所。受取人の欄は、今夜の当直、あなた。", duration: 5 },
        { type: "objective", text: "ポスト投函口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "toukan", label: "ポスト投函口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "toukan" }, volume: 0.6 },
        { type: "subtitle", text: "投函口に、白い封筒。差出人は、あなた。消印は、明日。", duration: 5 },
        { type: "objective", text: "消印機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keshiin", label: "消印機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keshiin" }, volume: 0.6 },
        { type: "subtitle", text: "消印機が、勝手に、押される。日付は、すべて、今夜。押された紙は、人の肌。", duration: 5 },
        { type: "objective", text: "配達かごを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kago", label: "配達かごを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "配達かごの中の手紙が、ひとつ残らず、開封されている。中身は、すべて、同じ一行。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "投函口から、からん、と、郵便物の落ちる音。外に、ポストは、ないはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yubin-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仕分け棚の列の奥、制服の人影。一通ずつ、手紙を、宛先とは別の、あなたの方に、投げる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yubin-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yubin-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yubin-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "投函口から、無数の手紙が、噴き出す。人影が、手紙の山から、顔を出す。顔面が、宛名で、びっしり。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yubin-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yubin-hito2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "仕分け室の扉に、郵便物が、雪崩のように、積もる。ベルトコンベアが、全て、あなたの足元へ、向かう。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yubin-hito2", visible: true },
        { type: "move", target: "yubin-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yubin-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yubin-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yubin-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便局の夜間仕分け",
          text: "「お届け、ものです」\n翌朝、局の郵便受けの中に、あなた宛の、大きな、重い、封筒が、一通。差出人の欄は、空白。",
        },
      ],
    })),
  ],
};
