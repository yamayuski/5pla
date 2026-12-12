import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「運転代行の帰り道」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku-kage / kyaku-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "daiko-untenshu-xib1",
  title: "運転代行の帰り道",
  intro: [
    "深夜の駐車場。",
    "車の中で、何かが、きしむ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "深夜の駐車場。客の車の、運転を、代わる。", duration: 5 },
        { type: "objective", text: "客の車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sha", label: "客の車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sha" }, volume: 0.6 },
        { type: "subtitle", text: "ミラーに映る客の顔が、さっきと、違う。目が、少し、あなたに、似ている。", duration: 5 },
        { type: "objective", text: "代行伝票を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dendai", label: "代行伝票を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dendai" }, volume: 0.6 },
        { type: "subtitle", text: "代行伝票の行き先が、あなたの、自宅の住所に、書き換わっている。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen2", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen2" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、配車係の声。「そのお客様、三時間前に、亡くなっています」", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jihan3", label: "自販機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "jihan3" }, volume: 0.6 },
        { type: "subtitle", text: "車内の暖房が、勝手に、止まる。窓が、内側から、曇り、手形が、浮かぶ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "後部座席の客が、寝返りを、打つ。寝息の、リズムが、あなたの呼吸と、揃っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車の後部座席に、うなだれた客の影。前髪の間から、目だけが、バックミラーを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車のドアが、四枚とも、一斉に開く。後部座席から、酔客の顔をした、無数の頭が、あふれ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku-kage2", visible: false },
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
        { type: "lights", group: "du", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車のドアロックが、一斉に、落ちる。ミラーの中、後部座席に、客の、立ち上がる影。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "du", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku-kage2", visible: true },
        { type: "move", target: "kyaku-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "運転代行の帰り道",
          text: "「ここで、おろして」\n翌朝、代行会社の記録に、あなたの名前で、運転した、記録が、残っていた。走行距離は、ゼロ。",
        },
      ],
    })),
  ],
};
