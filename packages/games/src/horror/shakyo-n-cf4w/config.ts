import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写経堂の筆」の演出データ。
 * interact 連鎖、zone 発火、人影 sk-hito / sk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shakyo-n-cf4w",
  title: "写経堂の筆",
  intro: [
    "夜の寺の写経堂。",
    "筆の音、遠い鐘。",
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
        { type: "subtitle", text: "夜の写経。筆に、墨を含ませる。", duration: 5 },
        { type: "objective", text: "写経机を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsukue", label: "写経机を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "硯の墨が、じわりと、波打つ。", duration: 5 },
        { type: "objective", text: "硯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suzuri", label: "硯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suzuri" }, volume: 0.6 },
        { type: "subtitle", text: "巻物が、ひとりでに、巻き戻る。", duration: 5 },
        { type: "objective", text: "経文の巻物を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyomon", label: "経文の巻物を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyomon" }, volume: 0.6 },
        { type: "subtitle", text: "位牌が、一つ、倒れる。", duration: 5 },
        { type: "objective", text: "位牌棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ihai", label: "位牌棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "ihai" }, volume: 0.6 },
        { type: "subtitle", text: "お堂の鐘が、一つ、遠くで、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "書き終えた覚えのない行。『この者、今夜、堂を出ず』", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "位牌棚の前。僧衣の人影が、背を向け、あなたと同じ速さで、筆を、動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影が、筆を置き、墨で、真っ黒な顔を、ゆっくり、こちらへ向ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sk-hito2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外への出口の戸が、墨で、塗り潰されたように、消える。蝋燭が、一本ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "move", target: "sk-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写経堂の筆",
          text: "「写し終えました」\n翌朝、写経堂に、新しい巻物。最後の行は、あなたの名前と、戒名。",
        },
      ],
    })),
  ],
};
