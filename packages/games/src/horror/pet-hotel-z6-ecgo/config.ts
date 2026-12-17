import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ペットホテルの夜勤」の演出データ。
 * interact 連鎖、zone 発火、人影 ph-hito / ph-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pet-hotel-z6-ecgo",
  title: "ペットホテルの夜勤",
  intro: [
    "夜の施設。",
    "犬の寝息、時計の針。",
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
        { type: "subtitle", text: "夜勤で、預かり犬の見回りをする。", duration: 5 },
        { type: "objective", text: "ケージ列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "ケージ列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの犬が、一匹ずつ、あなたに、顔を向ける。目が、光る。", duration: 5 },
        { type: "objective", text: "餌棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "esa", label: "餌棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "餌棚の餌が、誰も触れていないのに、皿に、こぼれる。", duration: 5 },
        { type: "objective", text: "監視モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monita", label: "監視モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monita" }, volume: 0.6 },
        { type: "subtitle", text: "監視モニターの映像。ケージ側に、あなたの後ろ姿。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台の消毒液の匂い。濡れた足跡が、そこで終わる。", duration: 5 },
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
        { type: "subtitle", text: "犬たちが、鳴かない。全員、同じ壁を、見つめている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ph-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の廊下。四つん這いの人影が、犬たちと、同じ方向を向いて、ゆっくり、首だけ、こちらへ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ph-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ph-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ph-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "犬が一斉に吠え、人影が四つん這いのまま、天井を這って覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ph-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ph-hito2", visible: false },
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
        { type: "lights", group: "ph", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "裏口の鍵が、中から、回される。犬たちの視線が、あなたの背後で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ph", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ph-hito2", visible: true },
        { type: "move", target: "ph-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ph-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ph-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ph-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ペットホテルの夜勤",
          text: "「ワン」\n翌朝、オーナーが、ケージの一つに、あなたの名札を見つける。他の犬たちは、全員、そのケージの前で、伏せている。",
        },
      ],
    })),
  ],
};
