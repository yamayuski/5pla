import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「資料館の拓本室」の演出データ。
 * 拓本 takuhon → shuzo → panel → mushi の interact 連鎖、zone 発火の消灯、人影 gakugei / bohi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rekishi-shiryoukan-0dqp",
  title: "資料館の拓本室",
  intro: [
    "夜の資料館。",
    "古い紙と墨の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "町の資料館。拓本室で、墓碑の拓本を、整理する。", duration: 5 },
        { type: "objective", text: "拓本を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "takuhon", label: "拓本を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "takuhon" }, volume: 0.6 },
        { type: "subtitle", text: "墓碑の拓本。没年が、今年。戒名に、あなたの名前の、一字。", duration: 5 },
        { type: "objective", text: "収蔵棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shuzo", label: "収蔵棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shuzo" }, volume: 0.6 },
        { type: "subtitle", text: "収蔵棚の拓本の束が、全て、同じ墓碑。拓の日付が、毎晩、新しくなる。", duration: 5 },
        { type: "objective", text: "解説パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel", label: "解説パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "panel" }, volume: 0.6 },
        { type: "subtitle", text: "解説パネルの文章が、あなたの、昨夜の行動の、記録。最後に、「そして、この後」。", duration: 5 },
        { type: "objective", text: "虫干し台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mushi", label: "虫干し台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mushi" }, volume: 0.6 },
        { type: "subtitle", text: "虫干し台に、広げた拓本の紙が、人の形に、ふくらむ。紙の下で、息を、している。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "紙の擦れる音が、四方から。蛍光灯が、棚の列ごとに、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakugei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "収蔵棚の前に、学芸員の影。拓本を広げたまま、顔を、拓本に、近づけて、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakugei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakugei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bohi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "収蔵棚の奥から、墓碑の拓本を、全身に巻いた人影が、紙を鳴らして、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bohi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bohi", visible: false },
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
        { type: "lights", group: "rs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "墨のにおいと、足音が、背後に、寄る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bohi", visible: true },
        { type: "move", target: "bohi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bohi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bohi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bohi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "資料館の拓本室",
          text: "「新収蔵資料」\n翌年の特別展に、あなたの墓碑の拓本が、出品された。説明パネルには、「発見者の名」と、あなたの名前が、記されていた。",
        },
      ],
    })),
  ],
};
