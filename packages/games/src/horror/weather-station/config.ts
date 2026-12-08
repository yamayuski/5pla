import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観測日誌」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 weather-log、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["check-weatherlog", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "weather-station",
  title: "観測日誌",
  intro: ["夜の山頂の気象観測所で、観測日誌に気温と風速を書き込む。", "静かな室内に、小さな物音だけが残っている。"],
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
        { type: "subtitle", text: "時計の音。静かな夜の匂い。", duration: 5 },
        { type: "objective", text: "観測日誌に気温と風速を書き込む。" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "外で、風速計がからからと一度だけ回った。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "照明が瞬いた。観測日誌の今日の欄に、書いた覚えのない文字が増えていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "窓の外に、防寒着の人影が立っていた。", duration: 4 },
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
        { type: "subtitle", text: "扉が閉まり、風の唸りだけが続いた。", duration: 5 },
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
        { type: "objective", text: "奥の観測日誌を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。奥の観測日誌から、風の唸りが近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "check-weatherlog",
      when: { type: "interact", target: "weather-log", label: "奥の観測日誌を確かめる", maxDistance: 2.6 },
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
          title: "観測日誌",
          text: "翌朝、交代の職員は日誌の最後に、震える字の一行を見つけた。\\\\n「まだ、そこにいる」とだけ書かれていた。",
        },
      ],
    })),
  ],
};
