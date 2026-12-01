import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯籠流し」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 lantern-back、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["check-lantern", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "lantern-river",
  title: "灯籠流し",
  intro: ["お盆の夜、川辺で灯籠流しの手伝いをしている。", "水の音と、ぼんやりと流れる小さな灯り。"],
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
        { type: "subtitle", text: "川のせせらぎ。灯籠の火が水面で揺れている。", duration: 5 },
        { type: "objective", text: "灯籠に火を灯して流す" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "水の中で、ぽちゃんと何かが沈む音がした。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "風が止まった。流したはずの灯籠が、一つ岸に戻っていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "川の向こう岸に、白い人影が立っていた。", duration: 4 },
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
        { type: "subtitle", text: "橋が霧に隠れ、帰り道が白く閉じた。", duration: 5 },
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
        { type: "objective", text: "岸に戻った灯籠を確かめる" },
        { type: "subtitle", text: "灯籠の火が一斉に消えた。水の中から、ざばりと何かが這い上がる音が近づく。", duration: 7 },
      ],
    },
    {
      id: "check-lantern",
      when: { type: "interact", target: "lantern-back", label: "戻った灯籠を拾い上げる", maxDistance: 2.6 },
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
          title: "灯籠流し",
          text: "翌朝、町の人は川辺の灯籠の列に、一つ多い灯籠を見つけた。\n灯籠には、あなたの名前が書かれていた。",
        },
      ],
    })),
  ],
};
