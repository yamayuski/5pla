import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「双六のあがり」の演出データ。
 * interact 連鎖、zone 発火、人影 sugo-shiro / sugo-shiro2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sugoroku-agari-2ux4",
  title: "双六のあがり",
  intro: [
    "正月の二階座敷。",
    "サイコロの、乾いた音。",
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
        { type: "subtitle", text: "正月の二階座敷。一人で、絵双六を、遊ぶ。", duration: 5 },
        { type: "objective", text: "絵双六の盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sugoroku", label: "絵双六の盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sugoroku" }, volume: 0.6 },
        { type: "subtitle", text: "駒の顔が、盤上で、振り向く。あなたと、同じ顔をしている。", duration: 5 },
        { type: "objective", text: "サイコロを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saikoro", label: "サイコロを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saikoro" }, volume: 0.6 },
        { type: "subtitle", text: "盤のマスの指示。「ひとつ、戻る。後ろに、いる人と、入れ替わる」。", duration: 5 },
        { type: "objective", text: "駒を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koma", label: "駒を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "koma" }, volume: 0.6 },
        { type: "subtitle", text: "こたつの布団が、膨らんでいる。中から、サイコロを、転がす音。", duration: 5 },
        { type: "objective", text: "こたつを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kotatsu", label: "こたつを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kotatsu" }, volume: 0.6 },
        { type: "subtitle", text: "サイコロの目が、全て、一の目。黒い点が、じっと、見ている。", duration: 5 },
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
        { type: "subtitle", text: "サイコロを振った。盤の上の駒が、勝手に、一マス、先へ、進んだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sugo-shiro", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座敷の隅、こたつに、うつ伏せの、白い人影。サイコロを、握った手だけが、こちらに、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sugo-shiro", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sugo-shiro", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sugo-shiro2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "盤の黒いマスが、床いっぱいに、広がる。黒い穴から、白い腕が、無数に、現れ、あなたを、引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sugo-shiro2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sugo-shiro2", visible: false },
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
        { type: "subtitle", text: "座敷の障子が、全て、閉まる。盤の黒いマスが、じわじわ、畳に、広がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sugo-shiro2", visible: true },
        { type: "move", target: "sugo-shiro2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sugo-shiro2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sugo-shiro2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sugo-shiro2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "双六のあがり",
          text: "「あがり」\n翌朝、盤の上には、駒が、一つ。あなたの形をした駒が、黒いマスに、立っていた。",
        },
      ],
    })),
  ],
};
