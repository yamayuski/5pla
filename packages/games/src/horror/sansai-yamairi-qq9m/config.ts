import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山菜採りの迷い道」の演出データ。
 * interact 連鎖、zone 発火、人影 kiri-hito / kiri-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sansai-yamairi-qq9m",
  title: "山菜採りの迷い道",
  intro: [
    "霧の山小屋。",
    "霧の中で、鈴の音。",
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
        { type: "subtitle", text: "早春の山。霧の中、小屋で、休む。", duration: 5 },
        { type: "objective", text: "山菜籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "山菜籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "籠の中の山菜が、髪の毛に、変わっている。根元に、小さな、頭皮の欠片。", duration: 5 },
        { type: "objective", text: "地図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chizu2", label: "地図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chizu2" }, volume: 0.6 },
        { type: "subtitle", text: "地図の赤い印が、小屋の位置から、動かない。出口の印は、どこにも、ない。", duration: 5 },
        { type: "objective", text: "ナタを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nata", label: "ナタを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nata" }, volume: 0.6 },
        { type: "subtitle", text: "ナタの刃に、乾いた、血と、見慣れた、手袋の、繊維。", duration: 5 },
        { type: "objective", text: "囲炉裏を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "irori2", label: "囲炉裏を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "irori2" }, volume: 0.6 },
        { type: "subtitle", text: "囲炉裏の灰に、足跡。小屋の中を、ぐるぐると、周回している。", duration: 5 },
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
        { type: "subtitle", text: "籠の中の、ぜんまいが、くるり、と、巻いた。巻き方が、指の、形をしている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kiri-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の霧の中、籠を背負った人影が、道の真ん中に、立っている。呼んでも、返事はなく、同じ位置から、近づかない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kiri-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kiri-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kiri-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "霧が、一気に、晴れる。小屋を、囲む、無数の籠を、背負った人影が、一斉に、振り返る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kiri-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kiri-hito2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸を開けると、外は、再び、同じ小屋の、中。霧が、戸口から、流れ込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kiri-hito2", visible: true },
        { type: "move", target: "kiri-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kiri-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kiri-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kiri-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山菜採りの迷い道",
          text: "「またきたの」\n翌朝、山の入口の駐車場に、あなたの車が、残っていた。籠の中は、髪の毛で、いっぱいだった。",
        },
      ],
    })),
  ],
};
