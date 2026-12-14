import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漫画喫茶の個室ブース」の演出データ。
 * interact 連鎖、zone 発火、人影 manga-hito / manga-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "manga-kissa-booth-8cze-jnr7",
  title: "漫画喫茶の個室ブース",
  intro: [
    "深夜の漫画喫茶。",
    "ページをめくる音。",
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
        { type: "subtitle", text: "深夜の漫画喫茶。ブースで、待つ。", duration: 5 },
        { type: "objective", text: "ブースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "booth", label: "ブースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "隣のブースを覗く。空。座面が、まだ、温かい。", duration: 5 },
        { type: "objective", text: "ドリンクバーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "drink", label: "ドリンクバーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "drink" }, volume: 0.6 },
        { type: "subtitle", text: "ドリンクバーのボタンが、すべて、同じ飲み物に、変わっている。「あなたの」と書かれた札。", duration: 5 },
        { type: "objective", text: "会計用紙を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaikei", label: "会計用紙を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kaikei" }, volume: 0.6 },
        { type: "subtitle", text: "会計用紙の入店時刻が、三日前。退店の欄に、まだ、何も。", duration: 5 },
        { type: "objective", text: "本棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hondana", label: "本棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hondana" }, volume: 0.6 },
        { type: "subtitle", text: "本棚の新刊に、あなたが、いま、ここで、本を読む姿の、挿絵。", duration: 5 },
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
        { type: "subtitle", text: "隣の個室から、ページを、めくる音。ゆっくり、同じ速さで、何ページも。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "manga-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥、ブースの仕切りの上から、人の頭が、半分、のぞいている。目が、ずっと、こちらを、追う。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "manga-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "manga-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "manga-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ブースの扉が、全部、同時に、開く。無数の手が、通路に、あふれる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "manga-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "manga-hito2", visible: false },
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
        { type: "lights", group: "mk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店内の照明が、落ちる。入口の自動ドアが、ロックされる。仕切りの上に、無数の頭が、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "manga-hito2", visible: true },
        { type: "move", target: "manga-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "manga-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "manga-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "manga-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漫画喫茶の個室ブース",
          text: "「延長、なさいますか」\n翌朝、清掃が入ったブースの机には、読みかけの漫画と、あなたの靴と、三日分の、ドリンクカップだけが残っていた。",
        },
      ],
    })),
  ],
};
