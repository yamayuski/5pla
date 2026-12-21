import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「熱気球の格納庫」の演出データ。
 * interact 連鎖、zone 発火、人影 kyakuk / kyakuk2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kikyu-seibi-ku-me2c",
  title: "熱気球の格納庫",
  intro: [
    "熱気球の格納庫。",
    "外は、夜明け前の風。",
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
        { type: "subtitle", text: "朝の飛行前。熱気球の格納庫を、点検する。", duration: 5 },
        { type: "objective", text: "籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago", label: "籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "籠の中に、靴が五足。一足だけ、まだ、湿っている。昨日の客は、四人。", duration: 5 },
        { type: "objective", text: "バーナーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "burner", label: "バーナーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "burner" }, volume: 0.6 },
        { type: "subtitle", text: "バーナーの点火記録。毎晩、零時に、一分間、無人で、燃焼。", duration: 5 },
        { type: "objective", text: "搭乗者名簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meibo6", label: "搭乗者名簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo6" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の五人目の欄に、署名。「帰りたい」。日付は、十年前。", duration: 5 },
        { type: "objective", text: "ガスボンベを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bombe", label: "ガスボンベを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "bombe" }, volume: 0.6 },
        { type: "subtitle", text: "ガスボンベの圧力計が、ゼロ。それでも、炎の音が、止まらない。", duration: 5 },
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
        { type: "subtitle", text: "バーナーが、独りでに点火する。炎の音で、格納庫が、満ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyakuk", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "格納庫の奥に、搭乗客。薄い帽子で、顔を隠し、籠の縁を、握ったまま、動かない。足元に、影がない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyakuk", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyakuk", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyakuk2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "しぼんだ気球の布が、突然、膨らむ。布の内側から、無数の手が、あなたを籠に、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyakuk2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyakuk2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "布が、ゆっくり、膨らんでいく。籠が、浮き始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyakuk2", visible: true },
        { type: "move", target: "kyakuk2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyakuk2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakuk2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakuk2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "熱気球の格納庫",
          text: "「定員、一名、追加です」\n翌朝、格納庫の籠に、靴が六足。五足は、乾いていた。一足だけ、まだ、あなたの靴だった。",
        },
      ],
    })),
  ],
};
