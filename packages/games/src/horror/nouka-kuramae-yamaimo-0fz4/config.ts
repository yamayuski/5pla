import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「農機具小屋の夜明かし」の演出データ。
 * interact 連鎖、zone 発火、人影 nouka-hito / nouka-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nouka-kuramae-yamaimo-0fz4",
  title: "農機具小屋の夜明かし",
  intro: [
    "夜の農機具小屋。",
    "稲を刈る音。",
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
        { type: "subtitle", text: "収穫期の夜。農機具を、しまう。", duration: 5 },
        { type: "objective", text: "稲刈り機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "combine", label: "稲刈り機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "combine" }, volume: 0.6 },
        { type: "subtitle", text: "稲刈り機の座席に、泥だらけの、尻の跡。運転台に、足跡が、二つ、ついている。", duration: 5 },
        { type: "objective", text: "鎌を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kama", label: "鎌を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "鎌の刃に、赤い糸くず。さっきまで、あなたの、袖を、つかんでいた。", duration: 5 },
        { type: "objective", text: "籾袋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "momi", label: "籾袋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "momi" }, volume: 0.6 },
        { type: "subtitle", text: "籾袋の口から、籾ではなく、爪が、ざらざら、こぼれる。", duration: 5 },
        { type: "objective", text: "泥の長靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nagagutsu", label: "泥の長靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "泥の長靴が、一足、動いている。中に、足が入っている、ように、重い。", duration: 5 },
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
        { type: "subtitle", text: "田んぼの方から、しゃり、しゃり、と、稲を刈る音。稲刈りは、昼に、終わっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nouka-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "田んぼの闇の向こう、笠をかぶった人影。鎌を、振り上げたまま、静止。稲穂が、足元から、のびる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nouka-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nouka-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nouka-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "稲刈り機が、爆音で、動き出す。笠の人影が、田んぼから、一気に、小屋に、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nouka-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nouka-hito2", visible: false },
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
        { type: "lights", group: "nk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "農機具小屋の戸が、泥で、固まる。刈り取る音が、小屋の外壁を、囲む。窓の外に、無数の笠。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nouka-hito2", visible: true },
        { type: "move", target: "nouka-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nouka-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nouka-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nouka-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "農機具小屋の夜明かし",
          text: "「かりいれ、かりいれ」\n翌朝、田んぼの端に、稲束と、一緒に、あなたの長靴が、一組、きれいに、干されていた。",
        },
      ],
    })),
  ],
};
