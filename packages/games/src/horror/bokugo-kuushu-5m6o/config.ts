import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防空壕の点呼」の演出データ。
 * 点呼表 roll → hatch → shelf2 → well の interact 連鎖、zone 発火の消灯、人影 shoko / tai、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bokugo-kuushu-5m6o",
  title: "防空壕の点呼",
  intro: [
    "夏でも冷たい防空壕。",
    "滴る水の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.04 },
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
        { type: "subtitle", text: "防空壕の見学ツアー。ガイドの点呼まで、一人で待つ。", duration: 5 },
        { type: "objective", text: "点呼表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "roll", label: "点呼表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "roll" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数が、あなたの数え直すたび、一人ずつ、増える。", duration: 5 },
        { type: "objective", text: "扉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hatch", label: "扉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "木の扉の向こうから、点呼の声。「いち、に、さん」。数え方が、昔の言葉。", duration: 5 },
        { type: "objective", text: "棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shelf2", label: "棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shelf2" }, volume: 0.6 },
        { type: "subtitle", text: "棚の防空頭巾が、全部、内側から、湿っている。かぶった跡が、あなたの頭の大きさ。", duration: 5 },
        { type: "objective", text: "井戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "well", label: "井戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "well" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の底から、点呼の返事。「はい」。最後の声は、あなたの声。", duration: 5 },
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
        { type: "subtitle", text: "坑道のランプが、奥から、順に、消える。点呼の声が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shoko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "坑道の壁際に、防空頭巾の人影。整列したまま、あなたの方に、顔だけが、向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shoko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shoko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tai", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の闇から、列が、ゆっくり、近づく。先頭は、足音だけ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tai", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tai", visible: false },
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
        { type: "lights", group: "gou", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "空襲警報のサイレンが、遠くで、鳴り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gou", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tai", visible: true },
        { type: "move", target: "tai", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tai", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tai" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tai" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防空壕の点呼",
          text: "「点呼　異常なし」\n翌日のツアー名簿は、参加者一名増で、締められた。坑道の奥に、あなたの靴が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
