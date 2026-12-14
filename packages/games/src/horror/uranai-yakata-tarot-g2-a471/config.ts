import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路地裏の占い師」の演出データ。
 * interact 連鎖、zone 発火、人影 ur-hito / ur-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "uranai-yakata-tarot-g2-a471",
  title: "路地裏の占い師",
  intro: [
    "夜の商店街の占い屋台。",
    "遠い、雑踏の音。",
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
        { type: "subtitle", text: "夜の商店街。遊び半分で、占いを頼む。", duration: 5 },
        { type: "objective", text: "タロットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tarot", label: "タロットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tarot" }, volume: 0.6 },
        { type: "subtitle", text: "三枚目も、塔。絵の中の落ちる人物の顔が、あなた。", duration: 5 },
        { type: "objective", text: "水晶玉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suisho", label: "水晶玉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "suisho" }, volume: 0.6 },
        { type: "subtitle", text: "水晶玉に、この屋台を外から見ている、人影。屋台の外には、誰もいない。", duration: 5 },
        { type: "objective", text: "ろうそくを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rosoku", label: "ろうそくを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "rosoku" }, volume: 0.6 },
        { type: "subtitle", text: "ろうそくの炎が、ひとつ、また、ひとつ、小さな悲鳴を上げて、消える。", duration: 5 },
        { type: "objective", text: "椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu", label: "椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "isu" }, volume: 0.6 },
        { type: "subtitle", text: "占い師の椅子が、空。座面に、書き置き。「後ろを、見ないで」", duration: 5 },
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
        { type: "subtitle", text: "カードをめくる。「塔」。もう一度。「塔」。同じカードが、続く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ur-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋台の奥の椅子に、ベールの占い師。顔は、見えない。手だけが、ゆっくり、カードを切っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ur-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ur-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ur-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベールが落ちる。顔は、のっぺらぼう。「あなたは、もう、塔から、落ちましたよ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ur-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ur-hito2", visible: false },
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
        { type: "lights", group: "ur", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "屋台の幕が、外から、ばさりと、降りる。ろうそくが、一本だけ、残る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ur", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ur-hito2", visible: true },
        { type: "move", target: "ur-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ur-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ur-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ur-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路地裏の占い師",
          text: "「大凶。逃げ場なし。お代は、結構です」\n翌朝、屋台のあった場所に、塔のカードが、一枚。絵の中の落ちる人物は、あなたの、服装をしていた。",
        },
      ],
    })),
  ],
};
