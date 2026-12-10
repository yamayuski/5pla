import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「通夜の控室、芳名帳」の演出データ。
 * 芳名帳 houmei → senko → maku → ei の interact 連鎖、zone 発火の線香演出、人影 hiyoku / ijin、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sogi-kyakushitsu-nwur",
  title: "通夜の控室、芳名帳",
  intro: [
    "線香の匂いの控室。",
    "遠くで、読経のような声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "通夜の控室。朝まで、線香を絶やさない。", duration: 5 },
        { type: "objective", text: "芳名帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "houmei", label: "芳名帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "houmei" }, volume: 0.6 },
        { type: "subtitle", text: "芳名帳の筆跡が、全部、同じ。行を追うごとに、あなたの字に、似てくる。", duration: 5 },
        { type: "objective", text: "線香を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senko", label: "線香を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senko" }, volume: 0.6 },
        { type: "subtitle", text: "線香の煙が、まっすぐ、こちらに、流れてくる。風はないのに。", duration: 5 },
        { type: "objective", text: "幕を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "maku", label: "幕を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "maku" }, volume: 0.6 },
        { type: "subtitle", text: "幕の向こうから、読経。声が、あなたの声。経の最後が、あなたの名前。", duration: 5 },
        { type: "objective", text: "遺影を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ei", label: "遺影を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ei" }, volume: 0.6 },
        { type: "subtitle", text: "遺影の顔が、少しずつ、変わる。見たことのある、毎朝、鏡で見る顔に。", duration: 5 },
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
        { type: "subtitle", text: "線香の火が、一斉に、折れる。読経が、壁の中から、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hiyoku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、喪服の女。うつむいたまま、数珠だけが、こすれ合う音を立てる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hiyoku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hiyoku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ijin", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "遺影の前に、遺影と同じ顔の人影。ゆっくり、焼香の列を、逆に歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ijin", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ijin", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "控室の灯りが、焼香の列の順に、落ちていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ijin", visible: true },
        { type: "move", target: "ijin", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ijin", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ijin" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ijin" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "通夜の控室、芳名帳",
          text: "「喪主挨拶」\n翌朝の式で、遺影はあなたの写真に替わっていた。親族は、誰もそれを、不思議がらなかった。芳名帳の最後は、あなたの字だった。",
        },
      ],
    })),
  ],
};
