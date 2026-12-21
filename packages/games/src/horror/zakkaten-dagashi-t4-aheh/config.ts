import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駄菓子屋の奥のくじ」の演出データ。
 * interact 連鎖、zone 発火、人影 dg-hito / dg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zakkaten-dagashi-t4-aheh",
  title: "駄菓子屋の奥のくじ",
  intro: [
    "夕暮れ後の古い店。",
    "遠い蝉の記憶、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "閉店後の駄菓子屋を、片付ける。", duration: 5 },
        { type: "objective", text: "くじ箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kuji", label: "くじ箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kuji" }, volume: 0.6 },
        { type: "subtitle", text: "菓子棚の駄菓子が、全部、包み紙だけに、なっている。", duration: 5 },
        { type: "objective", text: "菓子棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kashi", label: "菓子棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kashi" }, volume: 0.6 },
        { type: "subtitle", text: "ラムネの瓶の中で、ビー玉が、一人でに、鳴る。", duration: 5 },
        { type: "objective", text: "ラムネ冷蔵庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ramune", label: "ラムネ冷蔵庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ramune" }, volume: 0.6 },
        { type: "subtitle", text: "帳場の台帳。あなたの名前に、棒線が、増えていく。", duration: 5 },
        { type: "objective", text: "帳場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chouba", label: "帳場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "chouba" }, volume: 0.6 },
        { type: "subtitle", text: "奥の間から、子どもの笑い声。数は、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "くじの紙に、「当たり」。名前の欄は、あなた。何枚引いても。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "帳場の奥、昔ながらの割烹着の人影。くじの紙を、ゆっくり、一枚ずつ、めくっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "くじの紙が吹雪のように舞い、割烹着の人影が、帳場を飛び越えて、あなたの前に。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dg-hito2", visible: false },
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
        { type: "lights", group: "dg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店の灯りが、一列、消え、裏口の戸に、外から、つっかえ棒がかかる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dg-hito2", visible: true },
        { type: "move", target: "dg-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駄菓子屋の奥のくじ",
          text: "「また、きてね」\n翌朝、通学路の子どもたちが、閉まったままの駄菓子屋の前で、「あの人、当たったんだよ」と、囁き合う。",
        },
      ],
    })),
  ],
};
