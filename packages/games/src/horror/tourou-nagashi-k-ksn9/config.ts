import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯籠流しの河原」の演出データ。
 * interact 連鎖、zone 発火、人影 sendou / ohaguro、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tourou-nagashi-k-ksn9",
  title: "灯籠流しの河原",
  intro: [
    "盆の夜の河原。",
    "遠くで、盆踊りの太鼓。",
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
        { type: "subtitle", text: "盆の河原。灯籠流しの当番に、立つ。", duration: 5 },
        { type: "objective", text: "灯籠の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tourou", label: "灯籠の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "灯籠に書かれた名前。全て、生きている人の名前。提出者は、同じ筆跡。", duration: 5 },
        { type: "objective", text: "受付机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uketsuke", label: "受付机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の最後に、あなたの名前と、流す日。日付は、今夜。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "meibo5", label: "名簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "meibo5" }, volume: 0.6 },
        { type: "subtitle", text: "受付机の引き出しに、手の跡のついた、濡れた札。", duration: 5 },
        { type: "objective", text: "川面を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kawa", label: "川面を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kawa" }, volume: 0.6 },
        { type: "subtitle", text: "川面に、灯籠の光に照らされて、無数の顔が、見上げている。", duration: 5 },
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
        { type: "subtitle", text: "川の流れが、止まる。灯籠が、全て、岸の方へ、向きを変える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sendou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "川の浅瀬に、笠の人影。灯籠を、水に流しながら、一つずつ、名前を読み上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sendou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sendou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ohaguro", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "川面の灯籠が、一斉に、人の顔の形に、燃え上がる。水の中から、濡れた腕が、無数に、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ohaguro", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ohaguro", visible: false },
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
        { type: "lights", group: "tr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水音が、背後から、岸に上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ohaguro", visible: true },
        { type: "move", target: "ohaguro", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ohaguro", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ohaguro" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ohaguro" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯籠流しの河原",
          text: "「お名前を、流します」\n翌朝、河原の灯籠の中に、一つだけ、あなたの名前の灯籠が、岸に打ち上げられていた。火は、まだ、消えていなかった。",
        },
      ],
    })),
  ],
};
