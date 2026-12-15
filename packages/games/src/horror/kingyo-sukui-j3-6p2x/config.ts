import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「金魚すくいの水槽」の演出データ。
 * interact 連鎖、zone 発火、人影 ks-hito / ks-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kingyo-sukui-j3-6p2x",
  title: "金魚すくいの水槽",
  intro: [
    "祭りの跡の通り。",
    "遠くで、水の、はねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.5] },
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
        { type: "subtitle", text: "祭りの後、閉まりかけの露店で、最後の一回を頼む。", duration: 5 },
        { type: "objective", text: "金魚の水槽を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suisou", label: "金魚の水槽を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suisou" }, volume: 0.6 },
        { type: "subtitle", text: "ポイの紙が、濡れていないのに、破れる。", duration: 5 },
        { type: "objective", text: "ポイの束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "poi", label: "ポイの束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "poi" }, volume: 0.6 },
        { type: "subtitle", text: "提灯が、ひとつずつ、赤く、点く。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "ヨーヨー桶の水風船が、一斉に、浮かぶ。中に、小さな顔。", duration: 5 },
        { type: "objective", text: "ヨーヨー桶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yoyo", label: "ヨーヨー桶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "yoyo" }, volume: 0.6 },
        { type: "subtitle", text: "水槽が、さっきより、深い。底が、見えない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水槽の金魚の目が、ポイを持つ、あなたの手を、追う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ks-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "露店の奥、浴衣の人影。袋に入った、大きな金魚を、掲げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ks-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ks-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ks-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "浴衣の人影が突進する。袋の水と金魚が、ぶちまけられ、人影の口が、金魚の形に、開く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ks-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ks-hito2", visible: false },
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
        { type: "lights", group: "ks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "露店通りの提灯が消え、出口の鳥居が、水の底のように、遠のく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ks-hito2", visible: true },
        { type: "move", target: "ks-hito2", to: [0.0, 0.0, 6.75], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ks-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ks-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ks-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "金魚すくいの水槽",
          text: "「お客さん、大物、釣れましたよ」\n翌朝、金魚すくいの水槽。大きな金魚が一匹。あなたの浴衣の柄を、背に、背負っている。",
        },
      ],
    })),
  ],
};
