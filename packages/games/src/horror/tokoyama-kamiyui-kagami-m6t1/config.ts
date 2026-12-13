import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「床屋の三面鏡」の演出データ。
 * interact 連鎖、zone 発火、人影 toko-hito / toko-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tokoyama-kamiyui-kagami-m6t1",
  title: "床屋の三面鏡",
  intro: [
    "閉店後の床屋。",
    "遠くの換気扇。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "閉店後の床屋。鏡を、拭く。", duration: 5 },
        { type: "objective", text: "三面鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "三面鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "理容椅子が、ゆっくり、あなたの方を、向く。座面が、まだ、温かい。", duration: 5 },
        { type: "objective", text: "理容椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "isu", label: "理容椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "isu" }, volume: 0.6 },
        { type: "subtitle", text: "洗面台の蛇口から、髪の毛が、一本ずつ、流れてくる。長い。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senmen", label: "洗面台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "senmen" }, volume: 0.6 },
        { type: "subtitle", text: "剃刀の位置が、移っている。あなたの背中の側へ。", duration: 5 },
        { type: "objective", text: "剃刀を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kamisori", label: "剃刀を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kamisori" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中の自分が、口を、動かしている。「そのまま」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の中の、左の自分が、先に、振り向いた。右の自分は、動かなかった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "toko-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "理容椅子に、客の人影。白い布を、首まで、かけられて、座っている。鏡には、映っていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "toko-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "toko-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "toko-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "三面鏡の三枚が、同時に、割れる。割れた鏡の全てに、背後の人影が、剃刀を持って、映る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "toko-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "toko-hito2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店のシャッターが、降りる。鏡の中の自分が、先に、出口へ、走る。あなたの足は、動かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "toko-hito2", visible: true },
        { type: "move", target: "toko-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "toko-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "toko-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "toko-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "床屋の三面鏡",
          text: "「おきゃくさん、ひげ、そりますよ」\n翌朝、床屋の三面鏡の三枚には、あなたの顔が、三つ。どれも、瞬きを、していなかった。",
        },
      ],
    })),
  ],
};
