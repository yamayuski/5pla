import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「図書館の閉架書庫」の演出データ。
 * interact 連鎖、zone 発火、人影 tosho-hito / tosho-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tosho-heikan-shoko-a3og",
  title: "図書館の閉架書庫",
  intro: [
    "閉館後の閉架書庫。",
    "本の紙の匂い。",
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
        { type: "subtitle", text: "閉館後の閉架書庫。探している本を、探す。", duration: 5 },
        { type: "objective", text: "書架を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shoka", label: "書架を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "書架の一冊が、飛び出している。取ると、表紙に、あなたの顔写真。中身は、あなたの、日記。", duration: 5 },
        { type: "objective", text: "検索端末を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tanmatsu", label: "検索端末を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "検索端末に、検索履歴。昨日も、一昨日も、同じ語。「出口」。", duration: 5 },
        { type: "objective", text: "返却ボックスを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "henkyaku", label: "返却ボックスを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却ボックスの中は、あなたが借りた、覚えのない本ばかり。延滞日数、三千日。", duration: 5 },
        { type: "objective", text: "貸出カードを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "card", label: "貸出カードを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "card" }, volume: 0.6 },
        { type: "subtitle", text: "貸出カードの利用者欄に、あなたの番号。最終貸出は、まだ、返却されていない、人。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、本を、棚に、戻す音。閉館後の書庫に、他の職員は、いない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tosho-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書架の間、司書風の人影。背表紙を、指で、なぞりながら、あなたの方へ、少しずつ、ずれてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tosho-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tosho-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tosho-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書架の本が、すべて、通路に雪崩れる。人影が、真上から、あなたを、見下ろす。目が、背表紙の文字で、埋まっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tosho-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tosho-hito2", visible: false },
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
        { type: "lights", group: "th", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書庫の電灯が、一列ずつ、順番に、消える。入口の鉄扉が、自動施錠される。書架が、通路を、せばめる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "th", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tosho-hito2", visible: true },
        { type: "move", target: "tosho-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tosho-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tosho-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tosho-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "図書館の閉架書庫",
          text: "「返却期限は、本日です」\n翌朝、閉架書庫の貸出台帳に、新しい蔵書が、一冊、追加されていた。背表紙に、あなたの名前。",
        },
      ],
    })),
  ],
};
