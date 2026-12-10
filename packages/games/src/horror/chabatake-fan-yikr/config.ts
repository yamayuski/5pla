import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「茶畑の防霜ファン」の演出データ。
 * 制御盤 seigyo2 → ondo → nagagutsu → mado4 の interact 連鎖、zone 発火の霧、人影 tsumiko / kirimono、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chabatake-fan-yikr",
  title: "茶畑の防霜ファン",
  intro: [
    "遅霜の夜の茶畑。",
    "遠くで、ファンの、羽根の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.045 },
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
        { type: "subtitle", text: "遅霜の夜。茶畑の制御小屋で、ファンを、確認する。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seigyo2", label: "制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seigyo2" }, volume: 0.6 },
        { type: "subtitle", text: "ファンは、全て、停止。表示は、「運転中」。窓の外で、羽根が、回っている。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "温度計は、マイナス三度。窓ガラスの内側に、うっすら、霜で、手形。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴が、濡れて、温かい。履いた覚えのない足跡が、小屋の中に、続いている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado4", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado4" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の畝に、茶摘みの人影が、全員、こちらを、向いて、立っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ファンの音が、重なり、近づく。霧が、小屋の隙間から、流れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsumiko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の茶畑の畝に、茶摘みの人影。笠をかぶり、夜なのに、ひとり、茶葉を、摘んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsumiko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsumiko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kirimono", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ファンの回転の音の中から、霧をまとった人影。笠の下に、顔の代わりに、茶葉が、貼りついている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kirimono", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kirimono", visible: false },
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
        { type: "lights", group: "cf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畝を踏む足音が、小屋の壁の外を、ぐるりと、回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kirimono", visible: true },
        { type: "move", target: "kirimono", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kirimono", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kirimono" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kirimono" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "茶畑の防霜ファン",
          text: "「遅霜の被害はありませんでした」\n翌朝、茶畑の新芽は、無傷だった。ファンの下の畝に、笠だけが、一つ、残っていた。あなたの、サイズだった。",
        },
      ],
    })),
  ],
};
