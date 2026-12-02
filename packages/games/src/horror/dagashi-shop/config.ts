import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「当たりくじ」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 kuji-box、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["draw-kuji", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dagashi-shop",
  title: "当たりくじ",
  intro: ["夕暮れ過ぎの駄菓子屋で、店番を頼まれている。", "瓶のラムネと、棚いっぱいの駄菓子。"],
  spawn: { position: [0, 1.6, 2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.85, 0.88, 0.95] },
  flashlight: { enabled: false, intensity: 0.7, angleDeg: 42, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "蝉の声が遠のく。棚の駄菓子が薄く光る。", duration: 5 },
        { type: "objective", text: "駄菓子の数を数える" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥の棚で、ラムネの瓶が一本倒れた。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電球が瞬いた。くじ引きの箱が、さっきより手前に来ていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "棚の陰に、小さな子どもの人影が立っていた。", duration: 4 },
      ],
    },
    {
      id: "glimpse-gone",
      when: { type: "after", trigger: "glimpse", delay: 1.2 },
      actions: [{ type: "visible", target: "behind", visible: false }],
    },
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "entry-door", state: "slam" },
        { type: "door", door: "entry-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "subtitle", text: "店のシャッターが降り、外の音が消えた。", duration: 5 },
      ],
    },
    {
      id: "blackout",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "flicker", duration: 1.5 },
        { type: "lights", group: "front", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 104 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "objective", text: "くじ引きの箱を確かめる" },
        { type: "subtitle", text: "電球が落ちた。くじ引きの箱の中から、紙をかき混ぜる音が響く。", duration: 7 },
      ],
    },
    {
      id: "draw-kuji",
      when: { type: "interact", target: "kuji-box", label: "くじ引きの箱に手を入れる", maxDistance: 2.6 },
      requires: ["blackout"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "当たりくじ",
          text: "翌朝、店主はくじ引きの箱の底に、あなたの名前のくじを見つけた。\n紙には、大きく「当たり」と書かれていた。",
        },
      ],
    })),
  ],
};
