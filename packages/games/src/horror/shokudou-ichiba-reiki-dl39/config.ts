import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市場の氷室」の演出データ。
 * interact 連鎖、zone 発火、人影 ichiba / ichiba2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokudou-ichiba-reiki-dl39",
  title: "市場の氷室",
  intro: [
    "夜の市場。",
    "遠くで、氷の割れる音。",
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
        { type: "subtitle", text: "夜の市場。氷室の在庫を、確認する。", duration: 5 },
        { type: "objective", text: "氷の塊を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koori", label: "氷の塊を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "koori" }, volume: 0.6 },
        { type: "subtitle", text: "氷の中の手。指が、少しずつ、握り込まれる。氷は、溶けていない。", duration: 5 },
        { type: "objective", text: "秤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakari2", label: "秤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hakari2" }, volume: 0.6 },
        { type: "subtitle", text: "秤の針が、勝手に、動く。載っているのは、見えない、何か。", duration: 5 },
        { type: "objective", text: "木箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kibako", label: "木箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kibako" }, volume: 0.6 },
        { type: "subtitle", text: "木箱の氷が、溶けている。水溜まりに、足跡が、続く。", duration: 5 },
        { type: "objective", text: "氷室の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "himuro", label: "氷室の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "himuro" }, volume: 0.6 },
        { type: "subtitle", text: "氷室の戸が、内側から、叩かれる。三回。", duration: 5 },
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
        { type: "subtitle", text: "氷が、ぴし、と、ひびの音を、立てた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ichiba", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "氷室の戸の前に、白い息の、人影。氷を、抱いたまま、凍った睫毛で、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ichiba", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ichiba", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ichiba2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "氷の塊が、全て、砕ける。中に閉じ込められた無数の顔が、一斉に、叫び、人影が、飛びかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ichiba2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ichiba2", visible: false },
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
        { type: "lights", group: "hm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "氷室の戸が、開く。冷気が、足元を、這い、出口の扉が、霜で、塞がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ichiba2", visible: true },
        { type: "move", target: "ichiba2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ichiba2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichiba2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichiba2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市場の氷室",
          text: "「つめたい」\n翌朝、市場の氷の塊の中に、あなたのコートの袖が、凍り付いていた。",
        },
      ],
    })),
  ],
};
