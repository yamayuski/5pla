import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガラス工房の吹き竿」の演出データ。
 * interact 連鎖、zone 発火、人影 gy-hito / gy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "garasu-ya-s1-17wz",
  title: "ガラス工房の吹き竿",
  intro: [
    "夜のガラス工房。",
    "炉の唸り、ガラスの軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の見回り。炉の様子を、確かめる。", duration: 5 },
        { type: "objective", text: "溶解炉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ro", label: "溶解炉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ro" }, volume: 0.6 },
        { type: "subtitle", text: "吹き竿が、台の上で、ひとりでに、回る。", duration: 5 },
        { type: "objective", text: "吹き竿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sao", label: "吹き竿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "徐冷棚のガラスが、一つ、ピシ、と、割れる。", duration: 5 },
        { type: "objective", text: "徐冷棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jorei", label: "徐冷棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jorei" }, volume: 0.6 },
        { type: "subtitle", text: "作品棚のグラスが、全て、同じ向きに、倒れる。", duration: 5 },
        { type: "objective", text: "作品棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sakuhin", label: "作品棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "炉の奥で、息を吹き込む、ふうぅ、という音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "炉は、冷たい。なのに、炉口の奥で、橙色が、脈打つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "工房の奥、耐熱手袋の人影。炉の前で、吹き竿を、口に、当てたまま、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "炉が、轟音と共に、点火し、人影が、赤熱の玉を、吹き竿ごと、あなたの顔へ、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gy-hito2", visible: false },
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
        { type: "lights", group: "gy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の扉の、ガラス窓が、白く曇る。工房の灯りが、炉の側から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gy-hito2", visible: true },
        { type: "move", target: "gy-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガラス工房の吹き竿",
          text: "「もう少し、吹いて」\n翌朝、棚に、新しいガラスの人形が、一体。目の位置に、あなたの、瞳と、同じ色の、ガラス玉。",
        },
      ],
    })),
  ],
};
