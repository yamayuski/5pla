import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遺影の撮影」の演出データ。
 * スタジオ灯 group studio / flash、カメラのシャッター看板 shutter（interact）、椅子の人影 s1〜s3。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shashin-96oy",
  title: "遺影の撮影",
  intro: [
    "閉店後の写真館。店主に頼まれ、撮影用カメラの試し撮りをすることになった。",
    "「写りを確かめるだけでいいから」と言い残し、店主は帰った。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "閉店後のスタジオ。明日の撮影の試し撮りを、頼まれている。", duration: 5 },
        { type: "objective", text: "カメラのシャッターを切って、写りを確かめる" },
      ],
    },
    {
      id: "shot1",
      when: { type: "interact", target: "shutter", label: "シャッターを切る", maxDistance: 3 },
      unless: ["shot2"],
      actions: [
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "s1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "白い閃光。……椅子に、誰かが座っている。撮影前には、いなかった。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "shot2",
      when: { type: "interact", target: "shutter", label: "シャッターを切る", maxDistance: 3 },
      requires: ["shot1"],
      unless: ["shot3"],
      actions: [
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "もう一枚。今度は、椅子の左右に二人。先の人は消えている。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 55 },
      unless: ["shot1"],
      actions: [
        { type: "subtitle", text: "カメラの背面モニターに、写真が一枚、勝手に表示されている。人数を数える。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "auto2",
      when: { type: "time", at: 115 },
      unless: ["shot1"],
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "visible", target: "s1", visible: true },
        { type: "sound", sound: "giggle", at: { node: "s1" }, volume: 0.4 },
        { type: "subtitle", text: "シャッターを切っていないのに、フラッシュが光った。椅子に、また誰か。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "count",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "studio", on: false },
        { type: "lights", group: "flash", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "s1", visible: true },
        { type: "visible", target: "s2", visible: true },
        { type: "visible", target: "s3", visible: true },
        { type: "subtitle", text: "照明が落ち、フラッシュだけが点滅する。三人とも、椅子ではなく、こちらを向いている。", duration: 5 },
        { type: "face", target: "s1" },
        { type: "face", target: "s2" },
        { type: "face", target: "s3" },
        { type: "drone", level: 0.28 },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "カメラのシャッターを切る" },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "shot3",
      when: { type: "interact", target: "shutter", label: "最後の一枚を撮る", maxDistance: 3 },
      requires: ["count"],
      unless: SCARES,
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "閃光。画面に、四人が写った。……部屋にいるのは、三人のはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "move", target: "s1", to: [0, 0.25, 4.4], duration: 1.5 },
        { type: "face", target: "s1" },
      ],
    },
    {
      id: "shot3-auto",
      when: { type: "after", trigger: "count", delay: 35 },
      unless: ["shot3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "move", target: "s1", to: [0, 0.25, 4.4], duration: 1.5 },
        { type: "face", target: "s1" },
        { type: "subtitle", text: "勝手にタイマーが作動した。一人が、カメラのすぐ前まで来ている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "s1", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["shot3", "shot3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "s1" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "s1" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遺影の撮影",
          text: "現像された写真には、六人が写っていた。\n依頼の予約票には、「ご本人様のみ」と書かれていた。",
        },
      ],
    })),
  ],
};
