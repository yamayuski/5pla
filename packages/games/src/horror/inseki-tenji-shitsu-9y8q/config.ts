import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「隕石展示室の収蔵庫」の演出データ。
 * interact 連鎖、zone 発火、人影 uchuujin / uchuujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "inseki-tenji-shitsu-9y8q",
  title: "隕石展示室の収蔵庫",
  intro: [
    "閉館後の科学館。",
    "石の、低い鳴動。",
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
        { type: "subtitle", text: "閉館後の科学館。隕石の展示室を、見回る。", duration: 5 },
        { type: "objective", text: "展示ケースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "case", label: "展示ケースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "case" }, volume: 0.6 },
        { type: "subtitle", text: "隕石の重量が、増えている。一晩で、一グラム、ずつ。今夜は、人一人分。", duration: 5 },
        { type: "objective", text: "重量計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "juryou", label: "重量計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "juryou" }, volume: 0.6 },
        { type: "subtitle", text: "重量計の針が、おかしい。載せていないのに、体重と、同じ値を示す。", duration: 5 },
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
        { type: "sound", sound: "rattle", at: { node: "panel" }, volume: 0.6 },
        { type: "subtitle", text: "解説パネルの文字が、変わる。「この石は　帰還を　待っている」。", duration: 5 },
        { type: "objective", text: "磁石を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jishaku", label: "磁石を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jishaku" }, volume: 0.6 },
        { type: "subtitle", text: "磁石が、勝手に、隕石の方へ、引かれる。隕石が、あなたを、向いた。", duration: 5 },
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
        { type: "subtitle", text: "ケースの中で、こつ、と、石が、動く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "uchuujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示室の奥に、宇宙服のような、人影。ヘルメットの中は、真っ暗。隕石の、ケースに、手を当てている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "uchuujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "uchuujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "uchuujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "展示ケースが、全て、砕ける。隕石が、浮き上がり、人影が、ヘルメットを、外す。中は、宇宙の闇だった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "uchuujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "uchuujin2", visible: false },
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
        { type: "lights", group: "in", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "展示室の灯りが、青く、変わる。隕石から、低周波の振動が、出口を、揺らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "in", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "uchuujin2", visible: true },
        { type: "move", target: "uchuujin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "uchuujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uchuujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uchuujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "隕石展示室の収蔵庫",
          text: "「ただいま」\n翌朝、隕石が、一つ、減っていた。ケースの底に、あなたの名札が、焼けたように、くっついていた。",
        },
      ],
    })),
  ],
};
