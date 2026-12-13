import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「縁日の射的屋の撤収」の演出データ。
 * interact 連鎖、zone 発火、人影 shateki-hito / shateki-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "engichi-shateki-hikiage-7wpx",
  title: "縁日の射的屋の撤収",
  intro: [
    "縁日の後の屋台。",
    "遠くの、お囃子。",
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
        { type: "subtitle", text: "縁日の夜の後片づけ。屋台を、畳む。", duration: 5 },
        { type: "objective", text: "景品棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "keihin", label: "景品棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "keihin" }, volume: 0.6 },
        { type: "subtitle", text: "景品の人形が、一列、こちらを向いている。並べた覚えのない、あなたに、そっくりな一体。", duration: 5 },
        { type: "objective", text: "コルク銃を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cork", label: "コルク銃を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cork" }, volume: 0.6 },
        { type: "subtitle", text: "コルク銃の筒の中に、細い、白い指。押し込まれた、弾の、代わり。", duration: 5 },
        { type: "objective", text: "弾箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tama", label: "弾箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tama" }, volume: 0.6 },
        { type: "subtitle", text: "弾箱の中身が、五発から、ゼロへ。的の一つに、新しい、穴。", duration: 5 },
        { type: "objective", text: "的を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mato", label: "的を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mato" }, volume: 0.6 },
        { type: "subtitle", text: "的の赤い円の中心に、あなたの、後ろ姿の、写真。", duration: 5 },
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
        { type: "subtitle", text: "屋台の裏で、ぱん、と、コルクの音。祭りは、とうに、終わった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shateki-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "提灯の消えた通りの奥、お面の子供が、立っている。銃を構えた格好で、こちらを、狙っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shateki-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shateki-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shateki-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "発砲音。提灯が、一斉に、点く。お面の子供の群れが、全員、あなたの額に、銃口を、向けている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shateki-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shateki-hito2", visible: false },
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
        { type: "lights", group: "eg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "屋台の幕が、一斉に、降りる。外から、無数の、お面の子供の、足音。コルクの音が、四方から。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shateki-hito2", visible: true },
        { type: "move", target: "shateki-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shateki-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shateki-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shateki-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "縁日の射的屋の撤収",
          text: "「あたり、おめでとう」\n翌朝、射的屋の景品棚に、あなたにそっくりな人形が、一体、増えていた。値札は、「非売品」。",
        },
      ],
    })),
  ],
};
