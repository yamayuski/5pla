import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「タクシーの深夜勤務」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku11 / kyaku12、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tatami-kuruma-gzvb",
  title: "タクシーの深夜勤務",
  intro: [
    "深夜のタクシー営業所の洗車場。",
    "遠くで、洗車機の水音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "深夜の営業所。タクシーの中を、掃除する。", duration: 5 },
        { type: "objective", text: "タクシーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taxi", label: "タクシーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "taxi" }, volume: 0.6 },
        { type: "subtitle", text: "乗務日報の今夜の売上。「〇円」。乗客数の欄に、「七」。", duration: 5 },
        { type: "objective", text: "乗務日報を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nippo2", label: "乗務日報を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nippo2" }, volume: 0.6 },
        { type: "subtitle", text: "忘れ物ボックスに、片方だけの、靴。サイズは、あなたの足と、同じ。", duration: 5 },
        { type: "objective", text: "忘れ物ボックスを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "wasure", label: "忘れ物ボックスを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "wasure" }, volume: 0.6 },
        { type: "subtitle", text: "洗車機の水が、赤く濁る。流れた先の排水口に、爪。", duration: 5 },
        { type: "objective", text: "洗車機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "senshaki", label: "洗車機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senshaki" }, volume: 0.6 },
        { type: "subtitle", text: "タクシーの後部座席が、温かい。つい今まで、誰かが、いた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗車機が、勝手に、動き出す。水音の中に、メーターの、チッという音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku11", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "タクシーの後部座席に、乗客。窓越しに、顔を、ガラスに近づけたまま、ずっと、行き先を、告げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku11", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku11", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku12", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "タクシーの全てのドアが、一斉に開く。中から、無数の乗客が、同時に、降りてくる。全員、行き先は、あなたの家。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku12", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku12", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "タクシーのドアが、一つ、開く。ゆっくり、乗客が、降り立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku12", visible: true },
        { type: "move", target: "kyaku12", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku12", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku12" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku12" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "タクシーの深夜勤務",
          text: "「お客さん、着きましたよ」\n翌朝、タクシーの後部座席に、乗客の忘れ物があった。あなたの、財布と、行き先を書いた、メモだった。",
        },
      ],
    })),
  ],
};
