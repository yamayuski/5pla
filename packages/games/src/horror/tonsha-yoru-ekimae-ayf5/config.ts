import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「豚舎の夜の見回り」の演出データ。
 * interact 連鎖、zone 発火、人影 hitoyou / hitoyou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonsha-yoru-ekimae-ayf5",
  title: "豚舎の夜の見回り",
  intro: [
    "夜の養豚場。",
    "換気扇の、重い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の養豚場。豚舎を、見回る。", duration: 5 },
        { type: "objective", text: "豚房を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tonbou", label: "豚房を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tonbou" }, volume: 0.6 },
        { type: "subtitle", text: "豚が、全頭、通路の奥の壁を、見つめている。壁の向こうは、野原のはず。", duration: 5 },
        { type: "objective", text: "飼料槽を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shiryousou", label: "飼料槽を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shiryousou" }, volume: 0.6 },
        { type: "subtitle", text: "飼料槽の餌が、半分に、なっている。食べた跡が、人の、歯形。", duration: 5 },
        { type: "objective", text: "換気扇を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanki", label: "換気扇を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanki" }, volume: 0.6 },
        { type: "subtitle", text: "換気扇が、止まる。止まった羽根の間から、指が、一本、出ている。", duration: 5 },
        { type: "objective", text: "消毒槽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoudoku", label: "消毒槽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shoudoku" }, volume: 0.6 },
        { type: "subtitle", text: "消毒槽の水面に、あなたの顔が、映る。瞬きの間、豚の顔に、見えた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "豚が、一斉に、鳴き止む。耳に、痛いほどの、静寂。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hitoyou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "豚房の奥に、四つん這いの人影。豚の鳴き声を、真似て、鳴く。顔が、ゆっくり、上がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hitoyou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hitoyou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hitoyou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "豚房の柵が、全て、開く。無数の四つん這いの人影が、床を、這って、あなたに、殺到する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hitoyou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hitoyou2", visible: false },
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
        { type: "lights", group: "tn2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "豚舎の灯りが、奥から、一列ずつ、消える。出口の扉に、豚房の柵が、動いて、寄ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tn2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hitoyou2", visible: true },
        { type: "move", target: "hitoyou2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hitoyou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitoyou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitoyou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "豚舎の夜の見回り",
          text: "「ぶう、ぶう」\n翌朝、豚舎の豚は、一頭、増えていた。あなたの長靴を、履いていた。",
        },
      ],
    })),
  ],
};
