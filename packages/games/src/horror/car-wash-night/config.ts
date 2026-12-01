import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洗車機の中」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 wash-machine、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["peek-wash", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "car-wash-night",
  title: "洗車機の中",
  intro: ["深夜、コイン洗車場に愛車を洗いに来た。", "水の滴る音と、青白い蛍光灯だけが響いている。"],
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
        { type: "subtitle", text: "ブラシが空回りする低い音。水が床を流れている。", duration: 5 },
        { type: "objective", text: "洗車機の準備をする" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "洗車機の奥で、ブラシが一度だけ勝手に回った。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "蛍光灯が瞬いた。泡が、人の手の形に垂れていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "泡の向こうに、ずぶ濡れの人影が立っていた。", duration: 4 },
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
        { type: "subtitle", text: "洗車場のシャッターが降り、水の流れる音だけが残った。", duration: 5 },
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
        { type: "objective", text: "洗車機の奥を確かめる" },
        { type: "subtitle", text: "蛍光灯が落ちた。洗車機のブラシが唸りを上げ、奥から何かを叩く音が響く。", duration: 7 },
      ],
    },
    {
      id: "peek-wash",
      when: { type: "interact", target: "wash-machine", label: "洗車機の奥をのぞく", maxDistance: 2.6 },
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
          title: "洗車機の中",
          text: "翌朝、洗車場の管理人は洗車機の中で、泡まみれの車を見つけた。\nどこにも、運転手の姿はなかった。",
        },
      ],
    })),
  ],
};
