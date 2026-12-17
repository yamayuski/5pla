import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郵便局の区分機」の演出データ。
 * interact 連鎖、zone 発火、人影 yb-hito / yb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mokkan-yuubin-n3-7v7p",
  title: "郵便局の区分機",
  intro: [
    "夜の郵便局。",
    "区分機の駆動音、紙の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "深夜の郵便局で、宛先不明の郵便を仕分ける。", duration: 5 },
        { type: "objective", text: "区分機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kubun", label: "区分機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kubun" }, volume: 0.6 },
        { type: "subtitle", text: "消印機が、勝手に、一回、押される。", duration: 5 },
        { type: "objective", text: "郵便かごを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kago2", label: "郵便かごを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "郵便かごの封筒が、一枚、立ち上がる。", duration: 5 },
        { type: "objective", text: "宛先不明棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fumei", label: "宛先不明棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fumei" }, volume: 0.6 },
        { type: "subtitle", text: "宛先不明棚から、あなたへの、手紙の束。", duration: 5 },
        { type: "objective", text: "消印機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keshi", label: "消印機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "keshi" }, volume: 0.6 },
        { type: "subtitle", text: "区分機の音が、人の呼吸と、重なる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "宛名が、書き換わる。あなたの住所に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "区分室の奥、宛先不明の棚の前で、手紙を、一通ずつ読む人影。封筒の束が、床に落ちる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "区分機から封筒が溢れ、棚の前の人影が、封筒の雪崩の中を、突進してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yb-hito2", visible: false },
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
        { type: "subtitle", text: "搬出口の扉が封筒で埋まり、区分機が、停止しない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yb-hito2", visible: true },
        { type: "move", target: "yb-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郵便局の区分機",
          text: "「配達先、確認」\n翌朝、あなたの自宅の郵便受けに、あなたの名前だけの、束になった、封筒。差出人は、全て、あなた。",
        },
      ],
    })),
  ],
};
