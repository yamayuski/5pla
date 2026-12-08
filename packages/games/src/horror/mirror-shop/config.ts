import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「姿見の奥」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 big-mirror、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["peek-mirror", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mirror-shop",
  title: "姿見の奥",
  intro: ["閉店後の鏡屋で、姿見を磨いている。", "壁にずらりと立てかけられた姿見が、店内を映す。"],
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
        { type: "subtitle", text: "布で拭く音。鏡の列が店内を映している。", duration: 5 },
        { type: "objective", text: "姿見を順に磨く" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥で、鏡の面がかちりと鳴った。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。鏡の中の自分が、一拍遅れて動いた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "鏡の奥に、自分と同じ服の人影が立っていた。", duration: 4 },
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
        { type: "subtitle", text: "店の戸が閉まり、鏡の列がみな奥を向いた。", duration: 5 },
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
        { type: "objective", text: "奥の大きな姿見を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。奥の大きな姿見が淡く光り、背後で足音が近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "peek-mirror",
      when: { type: "interact", target: "big-mirror", label: "大きな姿見をのぞく", maxDistance: 2.6 },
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
          title: "姿見の奥",
          text: "翌朝、店主は大きな姿見の内側に、手形を見つけた。\\n鏡の面には、あなたの顔が薄く焼きついていた。",
        },
      ],
    })),
  ],
};
