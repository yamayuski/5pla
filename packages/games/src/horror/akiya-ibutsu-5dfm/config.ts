import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「空き家の遺品整理」の演出データ。
 * 段ボール danbo → butsudan → tansu → hashira の interact 連鎖、zone 発火の襖演出、人影 obaa / kodomo、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "akiya-ibutsu-5dfm",
  title: "空き家の遺品整理",
  intro: [
    "古い和室の空き家。",
    "遠くの時計の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "売却前の空き家。遺品を、段ボールに詰める。", duration: 5 },
        { type: "objective", text: "段ボールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "danbo", label: "段ボールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "danbo" }, volume: 0.6 },
        { type: "subtitle", text: "詰めた箱の底が、抜けている。中身は、全部、元の棚に、戻っていた。", duration: 5 },
        { type: "objective", text: "仏壇を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "butsudan", label: "仏壇を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "butsudan" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の位牌が、一つ、増えている。戒名は、読めない。名字だけ、あなたと同じ。", duration: 5 },
        { type: "objective", text: "茶箪笥を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tansu", label: "茶箪笥を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tansu" }, volume: 0.6 },
        { type: "subtitle", text: "茶箪笥の引き出しに、家族写真。全員、視線が、写真の外の、あなたの位置。", duration: 5 },
        { type: "objective", text: "柱時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hashira", label: "柱時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "hashira" }, volume: 0.6 },
        { type: "subtitle", text: "柱時計が、止まっている。針が、ぴたりと、あなたの生まれた時刻を、指す。", duration: 5 },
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
        { type: "subtitle", text: "家中の襖が、一枚ずつ、閉まっていく。畳の下で、何かが、ついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、割烹着の老女。段ボールの前に、背を丸めて座り、中身を、元に戻している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "柱時計の下から、昔の写真の子供が、畳を這う音だけ立てて、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo", visible: false },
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
        { type: "lights", group: "ak", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "仏壇の鈴が、勝手に、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ak", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo", visible: true },
        { type: "move", target: "kodomo", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "空き家の遺品整理",
          text: "「内覧のお客様」\n翌月、買い手が内覧に来ると、仏壇に、新しい位牌があった。戒名は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
