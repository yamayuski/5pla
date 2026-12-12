import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「機織り工場の夜の織機」の演出データ。
 * interact 連鎖、zone 発火、人影 hataori-h / hataori-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hataori-kojo-ito-kin1",
  title: "機織り工場の夜の織機",
  intro: [
    "夜の織物工場。",
    "織機の、規則的な音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の織物工場。止めた織機を、掃除する。", duration: 5 },
        { type: "objective", text: "織機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shokki", label: "織機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shokki" }, volume: 0.6 },
        { type: "subtitle", text: "織機が、動いている。電源は、切れている。反物に、顔のような、模様が、織られていく。", duration: 5 },
        { type: "objective", text: "糸巻きを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "itomaki", label: "糸巻きを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "itomaki" }, volume: 0.6 },
        { type: "subtitle", text: "糸巻きの糸が、全て、黒い。髪の毛を、よって、作った、糸。", duration: 5 },
        { type: "objective", text: "反物を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tanmono", label: "反物を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tanmono" }, volume: 0.6 },
        { type: "subtitle", text: "反物の模様が、はっきりする。あなたの顔。織り上がる、目の位置が、動く。", duration: 5 },
        { type: "objective", text: "検反台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kentan", label: "検反台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kentan" }, volume: 0.6 },
        { type: "subtitle", text: "検反台に、「不良品」の印。押されているのは、あなたの顔の織物。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "織機が、ことん、と、一度、鳴る。止めたはずの、杼が、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hataori-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "織機の陰に、手織りの女の人影。杼を握り、足で、機を、踏み続ける。織っているのは、人の髪。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hataori-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hataori-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hataori-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての織機が、一斉に、動き出す。無数の糸が、人影から、伸び、あなたを、反物のように、織り込もうとする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hataori-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hataori-h2", visible: false },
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
        { type: "lights", group: "ht", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "織機の糸が、出口の前に、びっしり、張られていく。蜘蛛の巣のように。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ht", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hataori-h2", visible: true },
        { type: "move", target: "hataori-h2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hataori-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hataori-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hataori-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "機織り工場の夜の織機",
          text: "「織り上がり」\n翌朝、工場の反物が、一反、増えていた。模様は、あなたの寝顔だった。織り耳に、あなたの名前が、織り込まれていた。",
        },
      ],
    })),
  ],
};
