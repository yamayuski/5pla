import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牛舎の夜」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 straw-pile、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["dig-straw", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "cowshed-night",
  title: "牛舎の夜",
  intro: ["留守番を頼まれた農家の牛舎を、夜回りに来た。", "藁の匂いと、牛の寝息。裸電球が一つだけ灯っている。"],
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
        { type: "subtitle", text: "牛の寝息。藁の擦れる音が、あちこちから聞こえる。", duration: 5 },
        { type: "objective", text: "牛の様子を見て回る" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "最奥の仕切りで、藁を踏む重い足音がした。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電球が瞬いた。牛が全頭、同じ方向を向いて黙っていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "仕切りの陰に、長靴の人影が立っていた。", duration: 4 },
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
        { type: "subtitle", text: "牛舎の大戸が閉まり、閂が落ちた。", duration: 5 },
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
        { type: "objective", text: "最奥の仕切りを確かめる" },
        { type: "subtitle", text: "電球が落ちた。最奥の仕切りの藁が盛り上がり、湿った息づかいが近づく。", duration: 7 },
      ],
    },
    {
      id: "dig-straw",
      when: { type: "interact", target: "straw-pile", label: "藁をかき分ける", maxDistance: 2.6 },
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
          title: "牛舎の夜",
          text: "翌朝、農家の主人は牛舎で、数が一頭多いことに気づいた。\n最奥の藁の上には、あなたの帽子だけが残っていた。",
        },
      ],
    })),
  ],
};
