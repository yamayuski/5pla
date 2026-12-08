import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「預かりのタグ」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 conveyor、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["stop-conveyor", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dry-cleaner",
  title: "預かりのタグ",
  intro: ["閉店後のクリーニング店で、預かり品を整理している。", "ずらりと吊るされた、ビニール袋の衣類。"],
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
        { type: "subtitle", text: "ビニールの擦れる音。蒸気の抜ける音が続く。", duration: 5 },
        { type: "objective", text: "預かり票と衣類を照合する" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥のコンベアが、がたん、と一つ動いた。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。吊るした服が、全部こちらを向いて揺れていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "吊るされた服の列の奥に、立ったままの人影が混ざっていた。", duration: 4 },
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
        { type: "subtitle", text: "店の戸が閉まり、コンベアの音だけが回り続けた。", duration: 5 },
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
        { type: "objective", text: "奥のコンベアを確かめる" },
        { type: "subtitle", text: "電灯が落ちた。コンベアが唸りを上げ、ビニールの擦れる音が近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "stop-conveyor",
      when: { type: "interact", target: "conveyor", label: "奥のコンベアを止める", maxDistance: 2.6 },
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
          title: "預かりのタグ",
          text: "翌朝、店員は預かり票の束に、持ち主不明の一枚を見つけた。\n品名の欄には、あなたの今夜の服が書かれていた。",
        },
      ],
    })),
  ],
};
