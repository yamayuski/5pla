import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ラジカセの留守録」の演出データ。
 * ラジカセ radio / テープ棚 tapes / 柱時計 clock の interact 連鎖、人影 grandpa / voice、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "radicase-rusuroku-6tnu",
  title: "ラジカセの留守録",
  intro: [
    "亡くなった祖父の六畳間。",
    "ラジカセの赤い録音ランプが、点滅している。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.2, 7] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.011 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "亡くなった祖父の六畳間の遺品整理。ラジカセに、テープが入ったままだ。", duration: 5 },
        { type: "objective", text: "ラジカセを再生する" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "radio", label: "テープを再生する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "ザー。……咳払い。畳を歩く足音。「もしもし」。録音のはず。足音が、いまの部屋でも、鳴った。", duration: 5 },
        { type: "objective", text: "テープ棚を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tapes", label: "テープ棚を見る", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tapes" }, volume: 0.5 },
        { type: "subtitle", text: "背に「留守録　最後」。日付は、明日。再生中のテープとは、別の一本。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "grandpa", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座布団に、祖父の影。ラジカセの方を向いて、じっと、聞いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "grandpa", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "grandpa", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "clock", label: "柱時計を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "clock" }, volume: 0.7 },
        { type: "subtitle", text: "針が止まっている。ボーン。ボーン。録音の中の、時報が、いま、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "v1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "voice", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの前に、影。テープの声と、同じ口の動き。「聞こえてますか」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "v1-gone",
      when: { type: "lookAway", target: "voice", minAngleDeg: 70 },
      requires: ["v1"],
      actions: [
        { type: "visible", target: "voice", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "rokujo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ラジカセが、勝手に、録音を始めた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rokujo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "voice", visible: true },
        { type: "move", target: "voice", to: [-1, 0, 5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "voice", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "voice" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "voice" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ラジカセの留守録",
          text: "「もしもし、聞こえてますか」\n翌朝、ラジカセの録音ボタンは、押されたままだった。テープには、あなたの悲鳴が、最初から、入っていた。",
        },
      ],
    })),
  ],
};
