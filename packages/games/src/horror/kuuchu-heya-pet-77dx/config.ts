import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ペットショップの夜間当番」の演出データ。
 * interact 連鎖、zone 発火、人影 shiikuin / shiikuin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kuuchu-heya-pet-77dx",
  title: "ペットショップの夜間当番",
  intro: [
    "閉店後の飼育室。",
    "遠くで、小さな鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "閉店後のペット施設。夜間の給餌をする。", duration: 5 },
        { type: "objective", text: "ケージの列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "ケージの列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "餌の袋に、あなたの名前。「飼育員用」。中身は、犬の餌と、同じ。", duration: 5 },
        { type: "objective", text: "給餌台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyuji", label: "給餌台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyuji" }, volume: 0.6 },
        { type: "subtitle", text: "ケージを数える。二十。鳴き声は、二十一。一つは、天井の、すぐ近くから。", duration: 5 },
        { type: "objective", text: "飼育日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shiiku", label: "飼育日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiiku" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の飼育員の欄。全て、違う名前。全員、翌日から、出勤していない。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suisou", label: "水槽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suisou" }, volume: 0.6 },
        { type: "subtitle", text: "水槽のガラスに、人の顔が、押し付けられている。魚の代わりに。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "飼育室の鳴き声が、一斉に、止む。静けさの中、爪の音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shiikuin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ケージの前に、飼育員。何も入っていない箱を、抱いて、あやしている。顔は、毛に覆われている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shiikuin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shiikuin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shiikuin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージの扉が、一斉に開く。毛むくじゃらの、人の顔をした何かが、無数に、這い出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shiikuin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shiikuin2", visible: false },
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
        { type: "lights", group: "pt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ケージの扉が、一つずつ、静かに、開く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shiikuin2", visible: true },
        { type: "move", target: "shiikuin2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shiikuin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiikuin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiikuin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ペットショップの夜間当番",
          text: "「ごはん、まだ？」\n翌日、施設に新しい展示。「新種」として、ケージに、一つ、増えた。ケージの名札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
