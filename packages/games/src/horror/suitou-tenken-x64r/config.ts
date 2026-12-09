import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給水塔の点検」の演出データ。
 * 水位計 gauge → valve → hatch → logboard の interact 連鎖、zone 発火の振動、人影 worker / water、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suitou-tenken-x64r",
  title: "給水塔の点検",
  intro: [
    "町外れの給水塔。",
    "水の滴る音が、反響する。",
  ],
  spawn: { position: [0, 1.6, 0.6], lookAt: [0, 1.3, 7] },
  fog: { color: [0.02, 0.04, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "町外れの給水塔。年に一度の点検で、内部に、入る。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gauge", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gauge" }, volume: 0.6 },
        { type: "subtitle", text: "水位計は、満水。なのに、足元に、一滴も、水がない。壁の染みだけが、胸の高さ。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "valve", label: "バルブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "valve" }, volume: 0.6 },
        { type: "subtitle", text: "バルブは、閉まっている。ハンドルの下に、爪の跡。内側から、回そうとした、跡。", duration: 5 },
        { type: "objective", text: "点検口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hatch", label: "点検口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "点検口の蓋の下から、水の音。ごぼ、と、息のような、泡が、上がる。", duration: 5 },
        { type: "objective", text: "記録板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "logboard", label: "記録板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "logboard" }, volume: 0.6 },
        { type: "subtitle", text: "記録板の、最終行。「点検員　入塔、退塔なし」。日付は、五十年前から、毎年、同じ名。", duration: 5 },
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
        { type: "subtitle", text: "塔全体が、低く、鳴る。壁の染みが、足元から、上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "塔の奥に、作業着の人影。ずぶ濡れで、バルブに、手をかけたまま。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "water", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "点検口から、水に濡れた腕が、這い出る。腕は、塔の壁を、伝って、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "water", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "water", visible: false },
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
        { type: "lights", group: "tower", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "灯りが、水の中のように、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tower", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "water", visible: true },
        { type: "move", target: "water", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "water", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "water" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "water" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給水塔の点検",
          text: "「点検完了」\n翌朝、町の水道から、塩気のある水が出た。蛇口の底に、長い髪が、一本、絡まっていた。給水塔の記録板には、あなたの名が、書き加えられていた。",
        },
      ],
    })),
  ],
};
