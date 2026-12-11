import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古墳の発掘現場」の演出データ。
 * interact 連鎖、zone 発火、人影 ibito / ibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakkutsu-genba-dfzd",
  title: "古墳の発掘現場",
  intro: [
    "夜の発掘現場。",
    "遠くで、土の崩れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "発掘現場の夜。テントの中で、警備にあたる。", duration: 5 },
        { type: "objective", text: "トレンチを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "trench", label: "トレンチを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "trench" }, volume: 0.6 },
        { type: "subtitle", text: "トレンチの骨が、全て、同じ向き。あなたの立つ方角を、向いている。", duration: 5 },
        { type: "objective", text: "遺物台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ibutsu", label: "遺物台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "ibutsu" }, volume: 0.6 },
        { type: "subtitle", text: "遺物台の勾玉が、微かに、温かい。持つと、鼓動のように、脈打つ。", duration: 5 },
        { type: "objective", text: "測量杭を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kui", label: "測量杭を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kui" }, volume: 0.6 },
        { type: "subtitle", text: "測量杭の位置が、ずれている。杭が、自分で、あなたの方へ、近づいている。", duration: 5 },
        { type: "objective", text: "調査日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi2", label: "調査日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi2" }, volume: 0.6 },
        { type: "subtitle", text: "調査日誌の最後の行。「出土人骨　一体増加　性別　不明　年齢　あなたと、同じ」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "土の中から、ごつ、と鈍い音。スコップの音では、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トレンチの縁に、泥だらけの人影。まだ土に半分埋まったまま、あなたの方へ、頭だけを、回している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "発掘された全ての頭蓋が、一斉に、あなたを向く。土の中から、無数の腕が、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ibito2", visible: false },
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
        { type: "lights", group: "hk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テントの入口に、土が、崩れ落ちる。出口が、土に、埋まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ibito2", visible: true },
        { type: "move", target: "ibito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古墳の発掘現場",
          text: "「やっと、出られた」\n翌朝、トレンチの底から、新しい人骨が、一体、出土した。あなたの歯の治療痕が、あった。",
        },
      ],
    })),
  ],
};
