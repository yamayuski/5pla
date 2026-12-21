import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「林道の検問小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 rj-hito / rj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rinji-d-osqq",
  title: "林道の検問小屋",
  intro: [
    "夜の林道の入口。",
    "虫の声、遠い風。",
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
        { type: "subtitle", text: "夜の山中。林道の入口で、検問小屋に、立ち寄る。", duration: 5 },
        { type: "objective", text: "通行記録簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bo", label: "通行記録簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bo" }, volume: 0.6 },
        { type: "subtitle", text: "遮断機が、勝手に、上がる。", duration: 5 },
        { type: "objective", text: "遮断機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shadanki", label: "遮断機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "shadanki" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、「通行許可」の声。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tana", label: "棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tana" }, volume: 0.6 },
        { type: "subtitle", text: "棚の懐中電灯が、一つずつ、点く。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "musen", label: "無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "山の奥から、車のクラクションが、一度。", duration: 5 },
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
        { type: "subtitle", text: "記録簿の備考欄に、「戻らず」の文字。あなたの車のナンバーの横に。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "林道の闇の中。反射ベストの人影が、遮断機の向こうで、誘導灯を、ゆっくり、あなたへ、振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "誘導灯が、顔の前で、爆ぜ、ベストの人影が、道の暗がりから、あなたを、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rj-hito2", visible: false },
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
        { type: "lights", group: "rj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遮断機が、あなたの背後で、降りる。道が、霧で、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rj-hito2", visible: true },
        { type: "move", target: "rj-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "林道の検問小屋",
          text: "「お気をつけて、通行を」\n翌朝、林道の入口に、あなたの車。記録簿に、新しい行は、ない。",
        },
      ],
    })),
  ],
};
