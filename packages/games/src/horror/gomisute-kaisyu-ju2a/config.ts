import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「集合住宅のごみ置き場」の演出データ。
 * interact 連鎖、zone 発火、人影 jumin / jumin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomisute-kaisyu-ju2a",
  title: "集合住宅のごみ置き場",
  intro: [
    "集合住宅のごみ置き場。",
    "遠くで、廊下の蛍光灯の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "深夜の集合住宅。ごみ置き場を、点検する。", duration: 5 },
        { type: "objective", text: "ごみ袋の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fukuro2", label: "ごみ袋の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro2" }, volume: 0.6 },
        { type: "subtitle", text: "袋の中の、あなたの家の、領収書。捨てた覚えのない、一年分。", duration: 5 },
        { type: "objective", text: "金網扉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanaami", label: "金網扉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kanaami" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの全部屋の、ポストから、白い手が、こちらを、手招く。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "postbox", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "postbox" }, volume: 0.6 },
        { type: "subtitle", text: "管理日誌に、「全住戸　入居者　一名」。署名は、あなた。", duration: 5 },
        { type: "objective", text: "管理日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kanri", label: "管理日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanri" }, volume: 0.6 },
        { type: "subtitle", text: "金網の向こうで、ごみ袋が、立ち上がる。動くたび、がさがさと、人の骨の、音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "集合住宅の廊下の灯りが、順番に、一階から、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jumin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "金網の向こうに、住人。袋を一つ、胸に抱いて、中身を、一つずつ、口に運んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jumin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jumin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jumin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ごみ袋の山が、全て、一斉に破れる。中から、住人たちが、這い出して、全員、あなたの部屋番号を、呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jumin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jumin2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段を、下りてくる足音が、一階ずつ、ゆっくり、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jumin2", visible: true },
        { type: "move", target: "jumin2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jumin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jumin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jumin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "集合住宅のごみ置き場",
          text: "「おはようございます」\n翌朝、集合住宅の入居者名簿は、あなたの名前だけになっていた。ごみ置き場には、新しい袋が、一つ、出されていた。",
        },
      ],
    })),
  ],
};
