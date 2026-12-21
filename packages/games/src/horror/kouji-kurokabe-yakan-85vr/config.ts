import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間通行止めの道路工事」の演出データ。
 * interact 連鎖、zone 発火、人影 untenC / untenC2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-kurokabe-yakan-85vr",
  title: "夜間通行止めの道路工事",
  intro: [
    "夜間の道路工事現場。",
    "遠くで、重機の、停止音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜間の道路工事。交通誘導を、する。", duration: 5 },
        { type: "objective", text: "誘導灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yuudou", label: "誘導灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yuudou" }, volume: 0.6 },
        { type: "subtitle", text: "車が、停止する。運転席に、誰もいない。窓に、手形が、内側から、びっしり。", duration: 5 },
        { type: "objective", text: "三角コーンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cone", label: "三角コーンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cone" }, volume: 0.6 },
        { type: "subtitle", text: "三角コーンが、一つ、増えている。道路の中央に、一列。あなたへ、向かって。", duration: 5 },
        { type: "objective", text: "工事の看板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanban", label: "工事の看板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kanban" }, volume: 0.6 },
        { type: "subtitle", text: "工事の看板の文字が、変わる。「この先　行き止まり　あなた」。", duration: 5 },
        { type: "objective", text: "仮設信号を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shingou", label: "仮設信号を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shingou" }, volume: 0.6 },
        { type: "subtitle", text: "仮設信号が、赤のまま、動かない。赤の中に、顔が、浮かぶ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通過した車の風圧。運転席は、空だった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenC", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "道路の先に、運転席の人影。ヘッドライトも、点けずに、あなたの方向へ、じっと、止まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenC", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenC", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenC2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての車のヘッドライトが、一斉に点く。眩しい光の中、無人の車が、一斉に、加速する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenC2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenC2", visible: false },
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
        { type: "lights", group: "kj2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "両側から、無人の車が、近づく。道が、挟まれていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenC2", visible: true },
        { type: "move", target: "untenC2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenC2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenC2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenC2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間通行止めの道路工事",
          text: "「通行止めです」\n翌朝、工事現場の誘導灯が、道路の真ん中に、置かれていた。その下に、あなたの安全ベストが、畳まれていた。",
        },
      ],
    })),
  ],
};
