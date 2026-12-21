import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「文楽の首の楽屋」の演出データ。
 * interact 連鎖、zone 発火、人影 kubinashi / kubinashi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bunraku-kashira-ycfg",
  title: "文楽の首の楽屋",
  intro: [
    "終演後の楽屋。",
    "人形の、関節の鳴る音。",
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
        { type: "subtitle", text: "終演後の楽屋。人形の首を、箱に戻す。", duration: 5 },
        { type: "objective", text: "桐箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kiribako", label: "桐箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kiribako" }, volume: 0.6 },
        { type: "subtitle", text: "鏡台の鏡に、映る楽屋の人形が、一体、多い。本物の部屋には、いない。", duration: 5 },
        { type: "objective", text: "首の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kashira", label: "首の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kashira" }, volume: 0.6 },
        { type: "subtitle", text: "首の棚の札。一つだけ、「あなた」。まだ、首が、入っていない。", duration: 5 },
        { type: "objective", text: "鏡台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyoudai", label: "鏡台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyoudai" }, volume: 0.6 },
        { type: "subtitle", text: "衣装の袖が、ひとりでに、揺れる。袖の中に、冷たい、木の指。", duration: 5 },
        { type: "objective", text: "衣装掛けを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isho", label: "衣装掛けを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isho" }, volume: 0.6 },
        { type: "subtitle", text: "桐箱の中から、カタカタ、と、顎の、動く音。", duration: 5 },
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
        { type: "subtitle", text: "箱の蓋を、閉めようとする。中の首が、ゆっくり、まばたきをした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kubinashi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "衣装掛けの陰、首のない人形が、一人で立っている。肩から上の、空洞が、こちらを、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kubinashi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kubinashi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kubinashi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の首が、一斉に、ぐるりと、こちらを向く。無数の首なし人形が、手を伸ばして、あなたの首を、狙う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kubinashi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kubinashi2", visible: false },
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
        { type: "lights", group: "bk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "楽屋の戸が、閉まる。電灯が、一つずつ、落ち、首のない人形が、にじり寄る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kubinashi2", visible: true },
        { type: "move", target: "kubinashi2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kubinashi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kubinashi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kubinashi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "文楽の首の楽屋",
          text: "「あなたの首を、ください」\n翌朝、棚の最後の札の下に、新しい首が、置かれていた。あなたに、そっくりだった。",
        },
      ],
    })),
  ],
};
