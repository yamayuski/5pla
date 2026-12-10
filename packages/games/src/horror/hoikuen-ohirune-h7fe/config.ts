import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保育園の園児ベッド」の演出データ。
 * 布団 futon → toybox → note → crayon の interact 連鎖、zone 発火の消灯、人影 kid / sensei、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-ohirune-h7fe",
  title: "保育園の園児ベッド",
  intro: [
    "夜の保育園。",
    "遠くで、水道の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.02 },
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
        { type: "subtitle", text: "夜の保育室。消毒当番で、布団を数える。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団が、八枚。数え直すと、七枚。ひとつだけ、まだ、温かい。", duration: 5 },
        { type: "objective", text: "おもちゃ箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "toybox", label: "おもちゃ箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "toybox" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ箱の中から、かくれんぼの数え歌。「もういいかい」。小さな声が、重なる。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "note", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "note" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳の今日の欄。「お迎え、まだです」。名前は、あなた。", duration: 5 },
        { type: "objective", text: "壁の絵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "crayon", label: "壁の絵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "crayon" }, volume: 0.6 },
        { type: "subtitle", text: "壁の絵。家族の絵の中で、あなたの位置だけ、黒く、塗り潰されている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "保育室の灯りが、お昼寝の暗さに、落ちていく。寝息が、満ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の端に、小さな園児。起き上がったまま、顔だけを、あなたに、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sensei", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁の絵の中から、背の高い先生。四つん這いで、布団を、一枚ずつ、めくりながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sensei", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sensei", visible: false },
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
        { type: "lights", group: "hoi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下で、小さな足音が、走り回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hoi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei", visible: true },
        { type: "move", target: "sensei", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保育園の園児ベッド",
          text: "「おむかえ　ありがとうございました」\n翌朝、七つの布団の隣に、八つ目の小さな布団が敷かれていた。連絡帳の最後の行は、「もう、かえらなくていいよ」だった。",
        },
      ],
    })),
  ],
};
