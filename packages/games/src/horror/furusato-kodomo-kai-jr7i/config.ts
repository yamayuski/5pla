import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「子ども会の肝試し準備」の演出データ。
 * 名簿 meibo6 → kagodentou → omen → stamp の interact 連鎖、zone 発火の笑い声、人影 kodomo / kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "furusato-kodomo-kai-jr7i",
  title: "子ども会の肝試し準備",
  intro: [
    "夏祭りの夜の公民館。",
    "遠くで、盆踊りの太鼓。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "夏祭りの子ども会。肝試しの脅かし役を、務める。", duration: 5 },
        { type: "objective", text: "参加者名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo6", label: "参加者名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo6" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数は、十二人。出発したのは、十三組。最後の一組の名前は、あなた。", duration: 5 },
        { type: "objective", text: "懐中電灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagodentou", label: "懐中電灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kagodentou" }, volume: 0.6 },
        { type: "subtitle", text: "懐中電灯の籠。一本だけ、点いている。持ち主の札に、あなたの子どもの頃の、名前。", duration: 5 },
        { type: "objective", text: "お面を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "omen", label: "お面を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "omen" }, volume: 0.6 },
        { type: "subtitle", text: "お面の裏に、子どもの字。「みつけて」。木の匂いと、土の匂い。", duration: 5 },
        { type: "objective", text: "スタンプ台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stamp", label: "スタンプ台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stamp" }, volume: 0.6 },
        { type: "subtitle", text: "ゴールのスタンプ。押された跡が、紙の上に、あなたの、手形の形で、赤く、濡れる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くで、子どもたちの笑い声。全員が、同時に、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "倉庫の窓の外、墓道の入口に、浴衣の子ども。懐中電灯を持たず、あなたを、手招きしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "積まれた箱の陰から、お面をつけた子どもたちが、一斉に、顔を出す。お面を外すと、顔が、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo2", visible: false },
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
        { type: "lights", group: "fk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "墓道の方から、数えきれない、小さな足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo2", visible: true },
        { type: "move", target: "kodomo2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "子ども会の肝試し準備",
          text: "「みぃつけた」\n翌朝、肝試しのスタンプカードには、あなたの手形が押されていた。カードの端に「ゴール、おめでとう」と書いてあった。",
        },
      ],
    })),
  ],
};
