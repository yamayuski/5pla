import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビバークの二人目」の演出データ。
 * interact 連鎖、zone 発火、人影 bv-hito / bv-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bibak-yukiyama-b2-yqny",
  title: "ビバークの二人目",
  intro: [
    "吹雪の雪洞。",
    "風の、吠える音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "吹雪の夜。稜線で、雪洞を掘り、ビバークする。", duration: 5 },
        { type: "objective", text: "バーナーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "burner", label: "バーナーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "burner" }, volume: 0.6 },
        { type: "subtitle", text: "寝袋が、ふたつ。ひとつは、すでに、凍っている。名札は、あなたの名前。", duration: 5 },
        { type: "objective", text: "寝袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nebukuro", label: "寝袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nebukuro" }, volume: 0.6 },
        { type: "subtitle", text: "ザックの中の、水筒の水が、凍っている。中に、髪の毛が、浮いている。", duration: 5 },
        { type: "objective", text: "ザックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zakku", label: "ザックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zakku" }, volume: 0.6 },
        { type: "subtitle", text: "雪壁に、手形。ビバークの穴の、奥に、続いている。", duration: 5 },
        { type: "objective", text: "奥の穴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ana", label: "奥の穴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ana" }, volume: 0.6 },
        { type: "subtitle", text: "奥の穴から、咳。「さむい、ね」。返事を、すると、声が、近くなる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "バーナーの炎が、不意に、揺れる。雪洞の奥から、風が、吹く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bv-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雪洞の奥、寝袋の中の人影。顔を、こちらに向けて、凍った目を、開けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bv-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bv-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bv-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "雪壁から、氷に覆われた腕が、突き破る。顔が、雪の中から、ぬっと、浮かび上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bv-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bv-hito2", visible: false },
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
        { type: "lights", group: "bv", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "入口が、雪で、埋まっていく。バーナーの炎が、消え、闇の中、寝袋が、動く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bv", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bv-hito2", visible: true },
        { type: "move", target: "bv-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bv-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bv-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bv-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビバークの二人目",
          text: "「あたたかい。あなたの、ぬくもり」\n翌朝、救助隊が掘り出したのは、寝袋がふたつ。ひとつには、あなたの、凍った、笑顔。",
        },
      ],
    })),
  ],
};
