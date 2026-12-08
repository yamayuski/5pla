import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「窯の火」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 kiln-door、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["peek-kiln", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pottery-studio",
  title: "窯の火",
  intro: ["夜の陶芸教室で、作品を棚に並べている。", "ろくろと粘土の匂い、窯の余熱。"],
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
        { type: "subtitle", text: "窯の余熱。粘土の湿った匂いが続く。", duration: 5 },
        { type: "objective", text: "乾いた器を棚へ運ぶ" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥で、ろくろがきい、と一回転した。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。並べた器が、全部こちらを向いていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "ろくろの陰に、泥だらけの人影が座っていた。", duration: 4 },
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
        { type: "subtitle", text: "教室の戸が閉まり、窯の扉が小さく鳴った。", duration: 5 },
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
        { type: "objective", text: "奥の窯を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。窯の中から、粘土を叩く湿った音が近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "peek-kiln",
      when: { type: "interact", target: "kiln-door", label: "窯の中をのぞく", maxDistance: 2.6 },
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
          title: "窯の火",
          text: "翌朝、先生は窯の中に、まだ形の整わない器を見つけた。\n底には、あなたの指の跡がくっきり残っていた。",
        },
      ],
    })),
  ],
};
