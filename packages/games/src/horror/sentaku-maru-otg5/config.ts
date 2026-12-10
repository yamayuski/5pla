import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コインランドリーの洗い物」の演出データ。
 * 洗濯機 wash → dryer2 → fold → notice の interact 連鎖、zone 発火の熱風、人影 customer / dryerman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentaku-maru-otg5",
  title: "コインランドリーの洗い物",
  intro: [
    "夜のコインランドリー。",
    "蛍光灯と、ドラムの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.06, 0.07], density: 0.02 },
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
        { type: "subtitle", text: "夜のコインランドリー。乾燥機が、終わるのを、待つ。", duration: 5 },
        { type: "objective", text: "洗濯機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "wash", label: "洗濯機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "wash" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯機のドラムに、知らない服が、一枚。サイズ、あなた。", duration: 5 },
        { type: "objective", text: "乾燥機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dryer2", label: "乾燥機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dryer2" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥機の窓の中、人影が、回っている。止めても、回転が、止まらない。", duration: 5 },
        { type: "objective", text: "畳み台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fold", label: "畳み台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fold" }, volume: 0.6 },
        { type: "subtitle", text: "畳み台に、畳まれた服の山。最後の一枚の襟の名札は、あなたの、子供の頃の名前。", duration: 5 },
        { type: "objective", text: "貼り紙を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "notice", label: "貼り紙を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "notice" }, volume: 0.6 },
        { type: "subtitle", text: "貼り紙。「洗濯物の置き忘れは、お預かりしません」。その下に、手書きで、「人も」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "店中の乾燥機が、一斉に、回り始める。熱風。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "customer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畳み台の向こうに、客。濡れた洗濯物を、畳み続けている。全部、あなたの服。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "customer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "customer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dryerman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "乾燥機の窓から、這い出る影。回転の止まったドラムが、まだ、回っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dryerman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dryerman", visible: false },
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
        { type: "lights", group: "ldr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドラムの回転音が、店内に、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ldr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dryerman", visible: true },
        { type: "move", target: "dryerman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dryerman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dryerman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dryerman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コインランドリーの洗い物",
          text: "「ご利用ありがとうございました」\n翌朝、店の洗濯物カゴに、あなたの服が、乾いて、畳まれていた。中身は、ずっと、ここに、いた。",
        },
      ],
    })),
  ],
};
